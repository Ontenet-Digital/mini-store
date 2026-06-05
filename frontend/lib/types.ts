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

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export interface Order {
  id: number;
  stripe_session_id: string;
  customer_email: string;
  status: "pending" | "paid" | "failed" | "refunded";
  total: string;
  currency: string;
  created_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  product_name: string;
  product_image_url: string;
  unit_price: string;
  quantity: number;
  line_total: string;
}
