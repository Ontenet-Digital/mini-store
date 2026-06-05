<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Responses\ApiResponse;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $categoryFilter = $request->query('category');

        $query = Product::active()->with('category');

        if ($categoryFilter) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $categoryFilter));
        }

        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->query('min_price'));
        }

        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->query('max_price'));
        }

        match ($request->query('sort')) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            'newest' => $query->orderByDesc('created_at'),
            default => $query->orderBy('name'),
        };

        $products = $query->get();

        return ApiResponse::success(
            $products->map(fn (Product $product) => $this->formatProduct($product))->values()->all(),
            meta: [
                'total' => $products->count(),
                'category_filter' => $categoryFilter,
            ],
        );
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::active()
            ->with('category')
            ->where('slug', $slug)
            ->first();

        if (! $product) {
            return ApiResponse::error('Product not found', status: 404);
        }

        return ApiResponse::success($this->formatProduct($product, includeStripePriceId: true));
    }

    /**
     * @return array<string, mixed>
     */
    private function formatProduct(Product $product, bool $includeStripePriceId = false): array
    {
        $data = [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'description' => $product->description,
            'price' => number_format((float) $product->price, 2, '.', ''),
            'stock' => $product->stock,
            'image_url' => $product->image_url,
            'category' => $product->category ? [
                'id' => $product->category->id,
                'name' => $product->category->name,
                'slug' => $product->category->slug,
            ] : null,
        ];

        if ($includeStripePriceId) {
            $data['stripe_price_id'] = $product->stripe_price_id;
        } else {
            $data['is_active'] = $product->is_active;
        }

        return $data;
    }
}
