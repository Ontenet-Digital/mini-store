import type { Metadata } from "next";
import { notFound } from "next/navigation";
import axios from "axios";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getProduct } from "@/lib/apiClient";

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  try {
    const product = await getProduct(params.slug);
    return {
      title: product.name,
      description: product.description.replace(/<[^>]*>/g, "").slice(0, 160),
    };
  } catch {
    return {
      title: "Product Not Found",
      description: "The product you are looking for could not be found.",
    };
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  try {
    const product = await getProduct(params.slug);
    return <ProductDetail product={product} />;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}
