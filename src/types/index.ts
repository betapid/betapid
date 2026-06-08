// ─── Database row types (matches Supabase schema) ─────────────────────────

export type UserRole = "user" | "admin";

export type Profile = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string | null;
  provider: string | null;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  is_featured: boolean;
  is_best_seller: boolean;
  created_at: string;
  updated_at: string;
};

export type OrderStatus = "pending" | "paid" | "failed" | "cancelled";

export type Order = {
  id: number;
  user_id: string;
  name: string;
  phone: string;
  address: string;
  total: number;
  status: OrderStatus;
  tran_id: string | null;
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  price: number;
  qty: number;
  created_at: string;
  updated_at: string;
};

export type OrderWithItems = Order & {
  order_items: (OrderItem & { products: Product })[];
  profiles: Profile;
};

// ─── Cart (client-side only, Zustand) ─────────────────────────────────────

export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string | null;
  qty: number;
};

export type Cart = Record<number, CartItem>;

// ─── API response shapes ───────────────────────────────────────────────────

export type ApiSuccess<T> = { data: T; error: null };
export type ApiError = { data: null; error: string };
export type ApiResult<T> = ApiSuccess<T> | ApiError;

// ─── Checkout form ─────────────────────────────────────────────────────────

export type CheckoutFormData = {
  name: string;
  phone: string;
  address: string;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
  updated_at: string;
};
