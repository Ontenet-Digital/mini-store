export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: number;
  image_url: string;
  is_active: boolean;
  category: Category;
}

export type OrderStatus = "pending" | "paid" | "failed" | "refunded";

export interface Order {
  id: number;
  stripe_session_id: string;
  customer_email: string;
  status: OrderStatus;
  total: string;
  currency: string;
  created_at: string;
  items?: OrderItem[];
}

export interface OrderSummary {
  id: number;
  stripe_session_id: string;
  status: OrderStatus;
  total: string;
  created_at: string;
  items_count: number;
}

export interface OrderDetailResponse {
  order: {
    id: number;
    status: OrderStatus;
    total: string;
    currency: string;
    customer_email: string | null;
    created_at: string;
  };
  items: OrderItem[];
}

export interface OrderItem {
  product_name: string;
  product_image_url: string;
  unit_price: string;
  quantity: number;
  line_total: string;
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  categoryName?: string;
}

export interface CheckoutOrder {
  id: number;
  status: "pending" | "paid" | "failed" | "refunded";
  total: string;
  currency: string;
  customer_email: string;
  created_at: string;
}

export interface CheckoutSessionDetails {
  order: CheckoutOrder;
  items: OrderItem[];
}
