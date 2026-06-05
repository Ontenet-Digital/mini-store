<?php

namespace Tests\Feature\Api;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CheckoutValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_rejects_checkout_without_items(): void
    {
        $response = $this->postJson('/api/v1/checkout/session', []);

        $response->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Validation failed')
            ->assertJsonStructure(['errors' => ['items']]);
    }

    public function test_rejects_inactive_product(): void
    {
        $category = Category::create(['name' => 'Electronics', 'slug' => 'electronics']);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Inactive Product',
            'slug' => 'inactive-product',
            'description' => 'Inactive',
            'price' => 10,
            'stock' => 5,
            'image_url' => 'https://example.com/image.jpg',
            'is_active' => false,
        ]);

        $response = $this->postJson('/api/v1/checkout/session', [
            'items' => [
                ['product_id' => $product->id, 'quantity' => 1],
            ],
        ]);

        $response->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonValidationErrors(['items.0.product_id']);
    }

    public function test_rejects_insufficient_stock(): void
    {
        $category = Category::create(['name' => 'Electronics', 'slug' => 'electronics']);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Low Stock Product',
            'slug' => 'low-stock-product',
            'description' => 'Low stock',
            'price' => 10,
            'stock' => 1,
            'image_url' => 'https://example.com/image.jpg',
            'is_active' => true,
        ]);

        $response = $this->postJson('/api/v1/checkout/session', [
            'items' => [
                ['product_id' => $product->id, 'quantity' => 5],
            ],
        ]);

        $response->assertStatus(422)
            ->assertJsonPath('message', 'Validation failed')
            ->assertJsonFragment([
                'items.0.product_id' => ['The selected product is inactive or out of stock.'],
            ]);
    }
}
