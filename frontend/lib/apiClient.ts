import axios from "axios";

const api = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000") + "/api/v1",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getProducts = (params?: Record<string, unknown>) =>
  api.get("/products", { params });

export const getProduct = (slug: string) => api.get(`/products/${slug}`);

export const getCategories = () => api.get("/categories");

export const createCheckoutSession = (body: {
  items: { product_id: number; quantity: number }[];
  success_url: string;
  cancel_url: string;
}) => api.post("/checkout/session", body);

export const getCheckoutSession = (id: string) =>
  api.get(`/checkout/session/${id}`);

export const getOrders = (email: string) =>
  api.get(`/orders/${encodeURIComponent(email)}`);

export const getOrderBySession = (sessionId: string) =>
  api.get(`/orders/session/${sessionId}`);

export default api;
