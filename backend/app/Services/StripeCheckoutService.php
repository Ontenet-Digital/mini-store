<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Collection;
use Stripe\Checkout\Session;
use Stripe\Stripe;

class StripeCheckoutService
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    /**
     * @param  array<int, array{product_id: int, quantity: int}>  $cartItems
     */
    public function createCheckoutSession(array $cartItems, ?string $email): Session
    {
        $products = Product::query()
            ->whereIn('id', array_column($cartItems, 'product_id'))
            ->where('is_active', true)
            ->get()
            ->keyBy('id');

        $quantities = collect($cartItems)
            ->mapWithKeys(fn (array $item) => [$item['product_id'] => $item['quantity']])
            ->all();

        $lineItems = $this->buildLineItems($products, $quantities);

        $sessionData = [
            'payment_method_types' => ['card'],
            'line_items' => $lineItems,
            'mode' => 'payment',
            'success_url' => config('app.frontend_url').'/success?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => config('app.frontend_url').'/cart',
            'metadata' => [
                'order_items' => json_encode($cartItems),
                'cart_items' => json_encode($cartItems),
            ],
        ];

        if ($email !== null) {
            $sessionData['customer_email'] = $email;
        }

        return Session::create($sessionData);
    }

    /**
     * @param  Collection<int, Product>  $products
     * @param  array<int, int>  $quantities
     * @return array<int, array<string, mixed>>
     */
    public function buildLineItems(Collection $products, array $quantities): array
    {
        $lineItems = [];

        foreach ($products as $product) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => 'usd',
                    'unit_amount' => (int) round((float) $product->price * 100),
                    'product_data' => [
                        'name' => $product->name,
                        'images' => array_filter([$product->image_url]),
                    ],
                ],
                'quantity' => $quantities[$product->id] ?? 1,
            ];
        }

        return $lineItems;
    }
}
