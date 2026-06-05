"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { getProduct } from "@/lib/apiClient";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import QuantityPicker from "@/components/ui/QuantityPicker";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const { showToast } = useToast();

  useEffect(() => {
    getProduct(slug)
      .then((res) => setProduct(res.data?.data ?? null))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
    showToast(`${product.name} added to cart`, "success");
  };

  if (loading) {
    return (
      <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="aspect-square rounded-2xl skeleton-shimmer" />
          <div className="space-y-4 pt-2">
            <div className="h-4 w-20 skeleton-shimmer rounded-lg" />
            <div className="h-8 w-3/4 skeleton-shimmer rounded-lg" />
            <div className="h-6 w-24 skeleton-shimmer rounded-lg" />
            <div className="space-y-2 mt-4">
              <div className="h-4 w-full skeleton-shimmer rounded-lg" />
              <div className="h-4 w-5/6 skeleton-shimmer rounded-lg" />
              <div className="h-4 w-4/6 skeleton-shimmer rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-24 text-center">
        <h2 className="font-playfair text-2xl font-bold text-[--text-primary] mb-2">
          Product Not Found
        </h2>
        <p className="text-[--text-secondary] mb-6">
          This product may have been removed or doesn't exist.
        </p>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ArrowLeft size={15} /> Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-content mx-auto px-4 sm:px-8 lg:px-16 py-10 animate-fade-in">
      {/* Back link */}
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm text-[--text-muted] hover:text-[--text-primary] transition-colors mb-8"
      >
        <ArrowLeft size={14} /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-[--bg-muted] group">
          {!imageLoaded && <div className="absolute inset-0 skeleton-shimmer" />}
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <Badge variant="category" className="self-start">
            {product.category.name}
          </Badge>

          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[--text-primary] mt-3 leading-tight">
            {product.name}
          </h1>

          <p className="font-inter text-2xl font-semibold text-price mt-4">
            {formatPrice(product.price)}
          </p>

          <p className="prose-product mt-5 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6 pt-6 border-t border-[--border]">
            {product.stock === 0 ? (
              <p className="text-sm text-[--error] font-medium mb-4">
                ✕ Out of stock
              </p>
            ) : (
              <p className="text-sm text-[--text-muted] mb-4">
                {product.stock < 5
                  ? `⚡ Only ${product.stock} left`
                  : "✓ In stock"}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <QuantityPicker
                value={quantity}
                onChange={setQuantity}
                max={product.stock}
                min={1}
              />
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 sm:flex-none sm:min-w-[180px] gap-2"
                size="lg"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-[--border] lg:hidden z-30">
        <Button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full gap-2"
          size="lg"
        >
          <ShoppingCart size={16} />
          Add to Cart — {formatPrice(product.price)}
        </Button>
      </div>
    </div>
  );
}
