import axios, { AxiosResponse } from "axios";
import type {
  Category,
  CheckoutSessionDetails,
  OrderDetailResponse,
  OrderSummary,
  Product,
} from "@/lib/types";

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: Record<string, unknown>;
}

export interface ProductsParams {
  category?: string;
  min_price?: number;
  max_price?: number;
  sort?: "price_asc" | "price_desc" | "newest";
}

export interface CheckoutSessionItem {
  product_id: number;
  quantity: number;
}

export interface CheckoutSessionRequest {
  items: CheckoutSessionItem[];
  customer_email?: string;
}

export interface CheckoutSessionResponse {
  checkout_url: string;
  session_id: string;
}

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

async function unwrap<T>(promise: Promise<AxiosResponse<ApiEnvelope<T>>>): Promise<T> {
  const response = await promise;
  return response.data.data;
}

export const getProducts = (params?: ProductsParams) =>
  unwrap<Product[]>(api.get("/products", { params }));

export const getProduct = (slug: string) =>
  unwrap<Product>(api.get(`/products/${slug}`));

export const getCategories = () =>
  unwrap<Category[]>(api.get("/categories"));

export const createCheckoutSession = (body: CheckoutSessionRequest) =>
  unwrap<CheckoutSessionResponse>(api.post("/checkout/session", body));

export const getCheckoutSession = (id: string) =>
  unwrap<CheckoutSessionDetails>(api.get(`/checkout/session/${id}`));

export const getOrders = (email: string) =>
  unwrap<OrderSummary[]>(api.get(`/orders/${encodeURIComponent(email)}`));

export const getOrderBySession = (sessionId: string) =>
  unwrap<OrderDetailResponse>(api.get(`/orders/detail/${sessionId}`));

export default api;
