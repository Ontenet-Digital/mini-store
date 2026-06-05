# Stripe Integration — Payment Flow & Webhooks

## Overview

This project uses **Stripe Checkout Sessions** (hosted by Stripe) rather than Stripe Elements. This approach:
- Requires no PCI compliance handling on our side
- Looks polished and professional out-of-the-box
- Is the approach Stripe themselves recommend for most products
- Is equally impressive to show clients — it proves knowledge of the *right* tool

---

## Payment Flow Diagram

```
User (Browser)                  Next.js Frontend           Laravel API              Stripe
─────────────────               ────────────────           ────────────             ──────
1. Clicks "Checkout"
                                2. POST /checkout/session
                                   { items: [...] }
                                                            3. Validate items
                                                            4. Create Order (pending)
                                                            5. POST → Stripe API
                                                               createCheckoutSession()
                                                                                     6. Returns Session object
                                                            7. Return { checkout_url }
                                8. redirect(checkout_url)
                                                                                     9. User fills card details
                                                                                    10. Payment processed
                                                                                    11. Stripe → POST /webhook/stripe
                                                            12. Verify signature
                                                            13. Update Order → paid
                                                            14. Create order_items
                                                            15. Return 200 OK
                                                                                    16. Stripe redirects user →
                                                                                        /success?session_id=cs_...
16. /success page loads
17. GET /checkout/session/{id}
                                                            18. Return order details
19. Show confirmation UI
```

---

## Laravel Implementation

### Package

```bash
composer require stripe/stripe-php
```

### Configuration (`config/services.php`)

```php
'stripe' => [
    'key'     => env('STRIPE_KEY'),
    'secret'  => env('STRIPE_SECRET'),
    'webhook' => env('STRIPE_WEBHOOK_SECRET'),
],
```

---

### `StripeCheckoutService`

```php
// app/Services/StripeCheckoutService.php

class StripeCheckoutService
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    public function createCheckoutSession(array $cartItems, ?string $email): Session
    {
        $products = Product::whereIn('id', array_column($cartItems, 'product_id'))
                           ->where('is_active', true)
                           ->get()
                           ->keyBy('id');

        $lineItems = [];
        foreach ($cartItems as $item) {
            $product = $products[$item['product_id']];
            $lineItems[] = [
                'price_data' => [
                    'currency'     => 'usd',
                    'unit_amount'  => (int)($product->price * 100), // Stripe uses cents
                    'product_data' => [
                        'name'   => $product->name,
                        'images' => [$product->image_url],
                    ],
                ],
                'quantity' => $item['quantity'],
            ];
        }

        return Session::create([
            'payment_method_types' => ['card'],
            'line_items'           => $lineItems,
            'mode'                 => 'payment',
            'customer_email'       => $email,
            'success_url'          => config('app.frontend_url') . '/success?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url'           => config('app.frontend_url') . '/cart',
            'metadata'             => [
                'cart_items' => json_encode($cartItems),
            ],
        ]);
    }
}
```

**Key note:** `unit_amount` must be in **cents** (integer). $49.99 → `4999`.

---

### `StripeWebhookService`

```php
// app/Services/StripeWebhookService.php

class StripeWebhookService
{
    public function handle(Request $request): JsonResponse
    {
        $payload   = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $secret    = config('services.stripe.webhook');

        try {
            $event = Webhook::constructEvent($payload, $sigHeader, $secret);
        } catch (SignatureVerificationException $e) {
            return response()->json(['error' => 'Invalid signature'], 400);
        }

        // Log every event
        WebhookLog::create([
            'stripe_event_id' => $event->id,
            'event_type'      => $event->type,
            'payload'         => $event->toArray(),
        ]);

        match ($event->type) {
            'checkout.session.completed'   => $this->handleSessionCompleted($event->data->object),
            'checkout.session.expired'     => $this->handleSessionExpired($event->data->object),
            'payment_intent.payment_failed'=> $this->handlePaymentFailed($event->data->object),
            'charge.refunded'              => $this->handleRefund($event->data->object),
            default                        => null,
        };

        return response()->json(['received' => true]);
    }

    private function handleSessionCompleted(Session $session): void
    {
        $order = Order::where('stripe_session_id', $session->id)->first();
        if (!$order) return;

        DB::transaction(function () use ($order, $session) {
            $order->update([
                'status'                  => 'paid',
                'stripe_payment_intent_id'=> $session->payment_intent,
                'customer_name'           => $session->customer_details?->name,
                'stripe_status'           => 'complete',
            ]);

            $cartItems = json_decode($session->metadata->cart_items, true);
            $products  = Product::whereIn('id', array_column($cartItems, 'product_id'))->get()->keyBy('id');

            foreach ($cartItems as $item) {
                $product = $products[$item['product_id']] ?? null;
                if (!$product) continue;

                OrderItem::create([
                    'order_id'          => $order->id,
                    'product_id'        => $product->id,
                    'product_name'      => $product->name,
                    'product_image_url' => $product->image_url,
                    'unit_price'        => $product->price,
                    'quantity'          => $item['quantity'],
                    'line_total'        => $product->price * $item['quantity'],
                ]);
            }
        });

        // Mark log as processed
        WebhookLog::where('stripe_event_id', $session->id)->update(['processed' => 1]);
    }

    private function handleSessionExpired(Session $session): void
    {
        Order::where('stripe_session_id', $session->id)
             ->update(['status' => 'failed', 'stripe_status' => 'expired']);
    }

    private function handlePaymentFailed(PaymentIntent $intent): void
    {
        Order::where('stripe_payment_intent_id', $intent->id)
             ->update(['status' => 'failed', 'stripe_status' => 'payment_failed']);
    }

    private function handleRefund(Charge $charge): void
    {
        Order::where('stripe_payment_intent_id', $charge->payment_intent)
             ->update(['status' => 'refunded', 'stripe_status' => 'refunded']);
    }
}
```

---

## Webhook Setup (Local Development)

Use **Stripe CLI** to forward webhooks to your local server:

```bash
# Install Stripe CLI, then:
stripe login
stripe listen --forward-to localhost:8000/api/v1/webhook/stripe
```

The CLI will output a `whsec_...` secret — put this in `STRIPE_WEBHOOK_SECRET` in `.env`.

---

## Test Cards

| Card Number          | Behavior               |
|----------------------|------------------------|
| `4242 4242 4242 4242`| Successful payment     |
| `4000 0000 0000 0002`| Card declined          |
| `4000 0025 0000 3155`| 3D Secure required     |
| `4000 0000 0000 9995`| Insufficient funds     |

Use any future expiry date, any 3-digit CVC, any ZIP.

---

## Stripe Dashboard — What to Configure

1. **Webhook endpoint** (for production): Add `https://yourdomain.com/api/v1/webhook/stripe`
2. **Events to listen for:**
   - `checkout.session.completed`
   - `checkout.session.expired`
   - `payment_intent.payment_failed`
   - `charge.refunded`
3. **API keys:** Grab `Publishable key` and `Secret key` from Dashboard → Developers → API keys

---

## Security Checklist

- [x] Always verify `Stripe-Signature` header before processing any webhook
- [x] Use idempotency: check if `stripe_event_id` already exists in `webhook_logs` before processing
- [x] Store prices server-side — never trust client-sent prices
- [x] Use `price_data` dynamically from DB, not user-submitted values
- [x] Webhook route excluded from CSRF middleware
- [x] Webhook route NOT throttled (Stripe may retry rapidly)
- [x] Use HTTPS in production for all Stripe API communication

---

## Idempotency Guard (Add to `handleSessionCompleted`)

```php
// Check if already processed to prevent duplicate order_items
if (WebhookLog::where('stripe_event_id', $session->id)->where('processed', 1)->exists()) {
    return; // Already handled — safe to ignore
}
```
