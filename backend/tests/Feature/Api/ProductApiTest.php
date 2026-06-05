<?php

namespace Tests\Feature\Api;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_lists_active_products_with_category(): void
    {
        $category = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
            'description' => null,
        ]);

        Product::create([
            'category_id' => $category->id,
            'name' => 'Arc Mechanical Keyboard',
            'slug' => 'arc-mechanical-keyboard',
            'description' => 'Test keyboard',
            'price' => 129.00,
            'stock' => 100,
            'image_url' => 'https://example.com/image.jpg',
            'is_active' => true,
        ]);

        $response = $this->getJson('/api/v1/products');

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.0.slug', 'arc-mechanical-keyboard')
            ->assertJsonPath('data.0.price', '129.00')
            ->assertJsonPath('data.0.category.slug', 'electronics')
            ->assertJsonPath('meta.total', 1);
    }

    public function test_filters_products_by_category_slug(): void
    {
        $electronics = Category::create(['name' => 'Electronics', 'slug' => 'electronics']);
        $apparel = Category::create(['name' => 'Apparel', 'slug' => 'apparel']);

        Product::create([
            'category_id' => $electronics->id,
            'name' => 'Keyboard',
            'slug' => 'keyboard',
            'description' => 'Keyboard',
            'price' => 100,
            'stock' => 10,
            'image_url' => 'https://example.com/k.jpg',
            'is_active' => true,
        ]);

        Product::create([
            'category_id' => $apparel->id,
            'name' => 'Tee',
            'slug' => 'tee',
            'description' => 'Tee',
            'price' => 40,
            'stock' => 10,
            'image_url' => 'https://example.com/t.jpg',
            'is_active' => true,
        ]);

        $response = $this->getJson('/api/v1/products?category=apparel');

        $response->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('data.0.slug', 'tee')
            ->assertJsonPath('meta.category_filter', 'apparel');
    }

    public function test_shows_product_by_slug(): void
    {
        $category = Category::create(['name' => 'Electronics', 'slug' => 'electronics']);

        Product::create([
            'category_id' => $category->id,
            'name' => 'Arc Mechanical Keyboard',
            'slug' => 'arc-mechanical-keyboard',
            'description' => 'Full description',
            'price' => 129.00,
            'stock' => 98,
            'image_url' => 'https://example.com/image.jpg',
            'stripe_price_id' => 'price_test',
            'is_active' => true,
        ]);

        $response = $this->getJson('/api/v1/products/arc-mechanical-keyboard');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'arc-mechanical-keyboard')
            ->assertJsonPath('data.stripe_price_id', 'price_test');
    }

    public function test_returns_404_for_missing_product(): void
    {
        $response = $this->getJson('/api/v1/products/missing-product');

        $response->assertNotFound()
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Product not found');
    }
}
