<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\FormatsOrderResponse;
use App\Http\Controllers\Controller;
use App\Http\Responses\ApiResponse;
use App\Models\Order;
use App\Services\OrderStatusSyncService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class OrderController extends Controller
{
    use FormatsOrderResponse;

    public function __construct(
        private readonly OrderStatusSyncService $orderStatusSyncService,
    ) {}

    public function indexByEmail(string $email): JsonResponse
    {
        $email = urldecode($email);

        $validator = Validator::make(
            ['email' => $email],
            ['email' => ['required', 'email']]
        );

        if ($validator->fails()) {
            return ApiResponse::error('Validation failed', $validator->errors(), 422);
        }

        $orders = Order::query()
            ->where('customer_email', $email)
            ->withCount('orderItems')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (Order $order) => [
                'id' => $order->id,
                'stripe_session_id' => $order->stripe_session_id,
                'status' => $order->status,
                'total' => $this->formatMoney($order->total),
                'created_at' => $order->created_at?->toIso8601String(),
                'items_count' => $order->order_items_count,
            ])
            ->values()
            ->all();

        return ApiResponse::success($orders);
    }

    public function showBySession(string $sessionId): JsonResponse
    {
        $order = Order::query()
            ->where('stripe_session_id', $sessionId)
            ->first();

        if ($order === null) {
            return ApiResponse::error('Order not found', null, 404);
        }

        $order = $this->orderStatusSyncService->syncFromStripe($order, $sessionId);

        return ApiResponse::success($this->formatOrderWithItems($order));
    }
}
