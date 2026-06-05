<?php

namespace Tests\Feature\Api;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrderApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_lists_orders_by_email(): void
    {
        $order = Order::create([
            'stripe_session_id' => 'cs_test_123',
            'customer_email' => 'buyer@example.com',
            'subtotal' => 168.00,
            'tax' => 0,
            'total' => 168.00,
            'currency' => 'usd',
            'status' => 'paid',
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => null,
            'product_name' => 'Arc Mechanical Keyboard',
            'product_image_url' => 'https://example.com/image.jpg',
            'unit_price' => 129.00,
            'quantity' => 1,
            'line_total' => 129.00,
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => null,
            'product_name' => 'Minimal Linen Tee',
            'product_image_url' => 'https://example.com/tee.jpg',
            'unit_price' => 39.00,
            'quantity' => 1,
            'line_total' => 39.00,
        ]);

        $response = $this->getJson('/api/v1/orders/'.urlencode('buyer@example.com'));

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.0.status', 'paid')
            ->assertJsonPath('data.0.total', '168.00')
            ->assertJsonPath('data.0.items_count', 2);
    }

    public function test_shows_order_detail_by_session_id(): void
    {
        $order = Order::create([
            'stripe_session_id' => 'cs_test_detail',
            'customer_email' => 'buyer@example.com',
            'subtotal' => 129.00,
            'tax' => 0,
            'total' => 129.00,
            'currency' => 'usd',
            'status' => 'paid',
            'metadata' => [
                'items' => [
                    [
                        'product_name' => 'Arc Mechanical Keyboard',
                        'product_image_url' => 'https://example.com/image.jpg',
                        'unit_price' => '129.00',
                        'quantity' => 1,
                        'line_total' => '129.00',
                    ],
                ],
            ],
        ]);

        $response = $this->getJson('/api/v1/orders/detail/cs_test_detail');

        $response->assertOk()
            ->assertJsonPath('data.order.status', 'paid')
            ->assertJsonPath('data.order.total', '129.00')
            ->assertJsonPath('data.items.0.product_name', 'Arc Mechanical Keyboard');
    }

    public function test_returns_metadata_items_when_order_items_missing(): void
    {
        Order::create([
            'stripe_session_id' => 'cs_test_pending',
            'customer_email' => 'pending@checkout.local',
            'subtotal' => 79.00,
            'tax' => 0,
            'total' => 79.00,
            'currency' => 'usd',
            'status' => 'pending',
            'metadata' => [
                'items' => [
                    [
                        'product_name' => 'Noise-Cancel Headphones',
                        'product_image_url' => 'https://example.com/headphones.jpg',
                        'unit_price' => '79.00',
                        'quantity' => 1,
                        'line_total' => '79.00',
                    ],
                ],
            ],
        ]);

        $response = $this->getJson('/api/v1/checkout/session/cs_test_pending');

        $response->assertOk()
            ->assertJsonPath('data.order.status', 'pending')
            ->assertJsonPath('data.order.customer_email', null)
            ->assertJsonPath('data.items.0.product_name', 'Noise-Cancel Headphones');
    }
}
