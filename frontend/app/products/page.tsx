import type { Metadata } from "next";
import { ProductsListing } from "@/components/products/ProductsListing";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse our curated collection of premium products. Filter by category, price, and sort to find exactly what you need.",
};

export default function ProductsPage() {
  return <ProductsListing />;
}
