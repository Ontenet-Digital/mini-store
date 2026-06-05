<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Seed the application's products.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Arc Mechanical Keyboard',
                'slug' => 'arc-mechanical-keyboard',
                'category_slug' => 'electronics',
                'description' => 'A clicky, satisfying typing experience with hot-swappable switches, per-key RGB backlighting, and a sculpted aluminum frame. Built for long coding sessions and late-night writing sprints.',
                'price' => 129.00,
                // Photo by Đào Hiếu on Unsplash (free license)
                'image_url' => 'https://images.unsplash.com/photo-1708753731152-3be359e7603a?w=800&q=80',
            ],
            [
                'name' => 'Noise-Cancel Headphones',
                'slug' => 'noise-cancel-headphones',
                'category_slug' => 'electronics',
                'description' => 'Over-ear wireless headphones with adaptive noise cancellation, 30-hour battery life, and memory-foam cushions. Switch between focus mode and ambient awareness with a single tap.',
                'price' => 79.00,
                // Photo by C D-X on Unsplash (free license) — confirmed working
                'image_url' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
            ],
            [
                'name' => 'Minimal Linen Tee',
                'slug' => 'minimal-linen-tee',
                'category_slug' => 'apparel',
                'description' => 'A relaxed-fit tee in breathable European linen with a garment-dyed finish that softens with every wash. Subtle dropped shoulders and a clean crew neck for effortless everyday wear.',
                'price' => 39.00,
                // Photo by Curology on Unsplash (free license) — confirmed working
                'image_url' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
            ],
            [
                'name' => 'Ceramic Pour-Over Set',
                'slug' => 'ceramic-pour-over-set',
                'category_slug' => 'home-living',
                'description' => 'Hand-glazed ceramic dripper with a matching carafe and reusable stainless filter. Brews a bright, clean cup with full control over pour rate and extraction — no paper filters required.',
                'price' => 55.00,
                // Photo by Jamie Long on Unsplash (free license) — Kalita Wave ceramic set
                'image_url' => 'https://images.unsplash.com/photo-1603124712721-e5699777490c?w=800&q=80',
            ],
            [
                'name' => 'Leather Desk Pad',
                'slug' => 'leather-desk-pad',
                'category_slug' => 'home-living',
                'description' => 'Full-grain leather desk mat with a non-slip cork base. Protects your surface, anchors your keyboard and mouse, and develops a rich patina over time.',
                'price' => 49.00,
                // Photo by Glenn Carstens-Peters on Unsplash (free license) — confirmed working
                'image_url' => 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
            ],
        ];

        foreach ($products as $product) {
            $category = Category::where('slug', $product['category_slug'])->firstOrFail();

            Product::updateOrCreate(
                ['slug' => $product['slug']],
                [
                    'category_id' => $category->id,
                    'name' => $product['name'],
                    'description' => $product['description'],
                    'price' => $product['price'],
                    'stock' => 100,
                    'image_url' => $product['image_url'],
                    'is_active' => 1,
                ]
            );
        }
    }
}
