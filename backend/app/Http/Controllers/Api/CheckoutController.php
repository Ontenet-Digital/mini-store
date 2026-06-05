<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\FormatsOrderResponse;
use App\Http\Controllers\Controller;
use App\Http\Requests\CreateCheckoutSessionRequest;
use App\Http\Responses\ApiResponse;
use App\Models\Order;
use App\Models\Product;
use App\Services\OrderStatusSyncService;
use App\Services\StripeCheckoutService;
use Illuminate\Http\JsonResponse;

class CheckoutController extends Controller
{
    use FormatsOrderResponse;

    public const PENDING_EMAIL_PLACEHOLDER = 'pending@checkout.local';

    public function __construct(
        private readonly StripeCheckoutService $stripeCheckoutService,
        private readonly OrderStatusSyncService $orderStatusSyncService,
    ) {}

    public function createSession(CreateCheckoutSessionRequest $request): JsonResponse
    {
        /** @var array<int, array{product_id: int, quantity: int}> $items */
        $items = $request->validated('items');
        $customerEmail = $request->validated('customer_email');

        $products = Product::query()
            ->whereIn('id', collect($items)->pluck('product_id'))
            ->active()
            ->get()
            ->keyBy('id');

        $stockErrors = [];
        foreach ($items as $index => $item) {
            $product = $products->get($item['product_id']);
            if ($product && $product->stock < $item['quantity']) {
                $stockErrors["items.{$index}.product_id"] = [
                    'The selected product is inactive or out of stock.',
                ];
            }
        }

        if ($stockErrors !== []) {
            return ApiResponse::error('Validation failed', $stockErrors, 422);
        }

        $subtotal = 0.0;
        foreach ($items as $item) {
            $product = $products->get($item['product_id']);
            $subtotal += (float) $product->price * $item['quantity'];
        }

        $session = $this->stripeCheckoutService->createCheckoutSession(
            $items,
            $customerEmail,
        );

        $paymentIntentId = is_string($session->payment_intent)
            ? $session->payment_intent
            : ($session->payment_intent->id ?? null);

        Order::create([
            'stripe_session_id' => $session->id,
            'stripe_payment_intent_id' => $paymentIntentId,
            'customer_email' => $customerEmail ?? self::PENDING_EMAIL_PLACEHOLDER,
            'subtotal' => $subtotal,
            'tax' => 0,
            'total' => $subtotal,
            'currency' => 'usd',
            'status' => Order::STATUS_PENDING,
            'metadata' => [
                'cart_items' => $items,
                'items' => collect($items)->map(function (array $item) use ($products) {
                    $product = $products->get($item['product_id']);

                    return [
                        'product_id' => $product->id,
                        'product_name' => $product->name,
                        'product_image_url' => $product->image_url,
                        'unit_price' => number_format((float) $product->price, 2, '.', ''),
                        'quantity' => $item['quantity'],
                        'line_total' => number_format((float) $product->price * $item['quantity'], 2, '.', ''),
                    ];
                })->values()->all(),
            ],
        ]);

        return ApiResponse::success([
            'session_id' => $session->id,
            'checkout_url' => $session->url,
        ]);
    }

    public function getSession(string $sessionId): JsonResponse
    {
        $order = Order::query()
            ->where('stripe_session_id', $sessionId)
            ->first();

        if (! $order) {
            return ApiResponse::error('Order not found', status: 404);
        }

        $order = $this->orderStatusSyncService->syncFromStripe($order, $sessionId);

        return ApiResponse::success($this->formatOrderWithItems($order));
    }
}
