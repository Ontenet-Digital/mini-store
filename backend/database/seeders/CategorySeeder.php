<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Seed the application's categories.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Electronics',
                'slug' => 'electronics',
                'description' => 'Tech essentials for work and play — keyboards, audio, and everyday gadgets.',
            ],
            [
                'name' => 'Apparel',
                'slug' => 'apparel',
                'description' => 'Thoughtfully made wardrobe staples with clean lines and quality fabrics.',
            ],
            [
                'name' => 'Home & Living',
                'slug' => 'home-living',
                'description' => 'Objects for your desk, kitchen, and living space — functional and beautifully crafted.',
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}
