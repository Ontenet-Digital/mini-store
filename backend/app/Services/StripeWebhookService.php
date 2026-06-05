<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\WebhookLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Stripe\Charge;
use Stripe\Checkout\Session;
use Stripe\Exception\SignatureVerificationException;
use Stripe\PaymentIntent;
use Stripe\Stripe;
use Stripe\Webhook;

class StripeWebhookService
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    public function handle(Request $request): JsonResponse
    {
        $payload = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $secret = config('services.stripe.webhook');

        try {
            $event = Webhook::constructEvent($payload, $sigHeader, $secret);
        } catch (SignatureVerificationException) {
            return response()->json(['error' => 'Invalid webhook signature'], 400);
        }

        if (WebhookLog::where('stripe_event_id', $event->id)->where('processed', true)->exists()) {
            return response()->json(['received' => true]);
        }

        $log = WebhookLog::firstOrCreate(
            ['stripe_event_id' => $event->id],
            [
                'event_type' => $event->type,
                'payload' => $event->toArray(),
            ],
        );

        try {
            match ($event->type) {
                'checkout.session.completed' => $this->handleSessionCompleted($event->data->object),
                'checkout.session.expired' => $this->handleSessionExpired($event->data->object),
                'payment_intent.payment_failed' => $this->handlePaymentFailed($event->data->object),
                'charge.refunded' => $this->handleRefund($event->data->object),
                default => null,
            };

            $log->update(['processed' => true, 'error' => null]);
        } catch (\Throwable $exception) {
            Log::error('Stripe webhook processing failed', [
                'event_id' => $event->id,
                'event_type' => $event->type,
                'message' => $exception->getMessage(),
            ]);

            $log->update(['error' => $exception->getMessage()]);

            return response()->json(['error' => 'Webhook processing failed'], 500);
        }

        return response()->json(['received' => true]);
    }

    public function handleSessionCompleted(Session $session): void
    {
        $order = Order::where('stripe_session_id', $session->id)->first();

        if (! $order) {
            return;
        }

        if ($order->status === Order::STATUS_PAID && $order->orderItems()->exists()) {
            return;
        }

        DB::transaction(function () use ($order, $session) {
            $order->update([
                'status' => Order::STATUS_PAID,
                'stripe_payment_intent_id' => $this->resolvePaymentIntentId($session),
                'customer_name' => $session->customer_details?->name,
                'customer_email' => $session->customer_details?->email
                    ?? $session->customer_email
                    ?? $order->customer_email,
                'stripe_status' => 'complete',
            ]);

            if ($order->orderItems()->exists()) {
                return;
            }

            $cartItems = $this->resolveCartItems($session, $order);

            if ($cartItems === []) {
                return;
            }

            $products = Product::whereIn('id', array_column($cartItems, 'product_id'))
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            foreach ($cartItems as $item) {
                $product = $products[$item['product_id']] ?? null;

                if (! $product) {
                    continue;
                }

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_image_url' => $product->image_url,
                    'unit_price' => $product->price,
                    'quantity' => $item['quantity'],
                    'line_total' => $product->price * $item['quantity'],
                ]);

                $product->decrement('stock', $item['quantity']);
            }
        });
    }

    public function handleSessionExpired(Session $session): void
    {
        Order::where('stripe_session_id', $session->id)
            ->where('status', Order::STATUS_PENDING)
            ->update([
                'status' => Order::STATUS_FAILED,
                'stripe_status' => 'expired',
            ]);
    }

    public function handlePaymentFailed(PaymentIntent $intent): void
    {
        $order = Order::where('stripe_payment_intent_id', $intent->id)->first();

        if (! $order) {
            $sessions = Session::all([
                'payment_intent' => $intent->id,
                'limit' => 1,
            ]);

            if ($sessions->data !== []) {
                $order = Order::where('stripe_session_id', $sessions->data[0]->id)->first();
            }
        }

        if (! $order) {
            return;
        }

        $order->update([
            'stripe_payment_intent_id' => $intent->id,
            'status' => Order::STATUS_FAILED,
            'stripe_status' => 'payment_failed',
        ]);
    }

    public function handleRefund(Charge $charge): void
    {
        if (! $charge->payment_intent) {
            return;
        }

        Order::where('stripe_payment_intent_id', $charge->payment_intent)
            ->update([
                'status' => Order::STATUS_REFUNDED,
                'stripe_status' => 'refunded',
            ]);
    }

    /**
     * @return array<int, array{product_id: int, quantity: int}>
     */
    private function resolveCartItems(Session $session, Order $order): array
    {
        $metadata = $session->metadata;

        if ($metadata !== null) {
            if (isset($metadata->order_items)) {
                return json_decode($metadata->order_items, true) ?? [];
            }

            if (isset($metadata->cart_items)) {
                return json_decode($metadata->cart_items, true) ?? [];
            }
        }

        $orderMetadata = $order->metadata ?? [];

        if (isset($orderMetadata['cart_items'])) {
            return $orderMetadata['cart_items'];
        }

        return collect($orderMetadata['items'] ?? [])
            ->map(fn (array $item) => [
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
            ])
            ->all();
    }

    private function resolvePaymentIntentId(Session $session): ?string
    {
        $paymentIntent = $session->payment_intent;

        if (is_string($paymentIntent)) {
            return $paymentIntent;
        }

        return $paymentIntent->id ?? null;
    }
}
