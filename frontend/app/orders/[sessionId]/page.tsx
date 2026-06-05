import type { Metadata } from "next";
import { notFound } from "next/navigation";
import axios from "axios";
import { OrderDetailView } from "@/components/orders/OrderDetailView";
import { getOrderBySession } from "@/lib/apiClient";

interface OrderDetailPageProps {
  params: { sessionId: string };
}

export async function generateMetadata({
  params,
}: OrderDetailPageProps): Promise<Metadata> {
  return {
    title: `Order ${params.sessionId.slice(0, 12)}…`,
    description: "View your order details, items, and delivery status.",
  };
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  try {
    const data = await getOrderBySession(params.sessionId);
    return <OrderDetailView data={data} sessionId={params.sessionId} />;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}
