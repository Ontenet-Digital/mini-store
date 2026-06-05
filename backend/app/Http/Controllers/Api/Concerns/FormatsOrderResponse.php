<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Http\Controllers\Api\CheckoutController;
use App\Models\Order;

trait FormatsOrderResponse
{
    protected function formatOrderWithItems(Order $order): array
    {
        $order->loadMissing('orderItems');

        $customerEmail = $order->customer_email;
        if ($customerEmail === CheckoutController::PENDING_EMAIL_PLACEHOLDER) {
            $customerEmail = null;
        }

        return [
            'order' => [
                'id' => $order->id,
                'status' => $order->status,
                'total' => $this->formatMoney($order->total),
                'currency' => $order->currency,
                'customer_email' => $customerEmail,
                'created_at' => $order->created_at?->toIso8601String(),
            ],
            'items' => $this->resolveOrderItems($order),
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    protected function resolveOrderItems(Order $order): array
    {
        if ($order->orderItems->isNotEmpty()) {
            return $order->orderItems->map(fn ($item) => [
                'product_name' => $item->product_name,
                'product_image_url' => $item->product_image_url,
                'unit_price' => $this->formatMoney($item->unit_price),
                'quantity' => $item->quantity,
                'line_total' => $this->formatMoney($item->line_total),
            ])->values()->all();
        }

        $metadataItems = $order->metadata['items'] ?? [];

        return collect($metadataItems)->map(fn (array $item) => [
            'product_name' => $item['product_name'],
            'product_image_url' => $item['product_image_url'] ?? null,
            'unit_price' => $item['unit_price'],
            'quantity' => $item['quantity'],
            'line_total' => $item['line_total'],
        ])->values()->all();
    }

    protected function formatMoney(mixed $amount): string
    {
        return number_format((float) $amount, 2, '.', '');
    }
}
