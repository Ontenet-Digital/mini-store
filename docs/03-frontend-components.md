# Frontend Components — Next.js 14

## Architecture Overview

- **Framework:** Next.js 14 with App Router
- **Styling:** Tailwind CSS + shadcn/ui
- **State:** Zustand (cart), React Query / fetch for server data
- **HTTP:** Axios with a configured base client
- **Font:** Inter (body) + Playfair Display (headings) via `next/font`

---

## Page Structure (App Router)

```
app/
├── layout.tsx                  # Root layout — Navbar, Footer, Providers
├── page.tsx                    # Home → redirects to /products
├── products/
│   ├── page.tsx                # Product listing page
│   └── [slug]/
│       └── page.tsx            # Product detail page
├── cart/
│   └── page.tsx                # Cart review page
├── checkout/
│   └── page.tsx                # Checkout initiation (brief, redirects to Stripe)
├── success/
│   └── page.tsx                # Post-payment success page
├── orders/
│   ├── page.tsx                # Order lookup by email
│   └── [sessionId]/
│       └── page.tsx            # Order detail page
└── not-found.tsx               # 404 page
```

---

## Component Tree

```
<RootLayout>
├── <Providers>                  # Zustand + React Query setup
├── <Navbar>
│   ├── <NavLogo>
│   ├── <NavLinks>
│   └── <CartIconButton>         # Shows item count badge
├── [page content]
└── <Footer>
```

---

## Component Specifications

---

### `<Navbar>` — `components/layout/Navbar.tsx`

**Purpose:** Persistent top navigation

**Elements:**
- Logo (text-based, stylized with gradient)
- Links: "Shop", "Orders"
- Cart icon (from lucide-react) with live item count badge
- Subtle glass-morphism backdrop on scroll

**Behavior:**
- Sticky, `backdrop-blur` on scroll past 60px
- Cart badge animates (scale pulse) when item is added
- Mobile: hamburger collapses into a bottom drawer

---

### `<ProductGrid>` — `components/products/ProductGrid.tsx`

**Purpose:** Displays all products in a responsive grid

**Props:**
```typescript
interface ProductGridProps {
  products: Product[]
  loading?: boolean
}
```

**Layout:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`

**Behavior:**
- Shows `<ProductCardSkeleton>` × 6 while loading
- Empty state if no products match filter

---

### `<ProductCard>` — `components/products/ProductCard.tsx`

**Purpose:** Individual product tile

**Props:**
```typescript
interface ProductCardProps {
  product: Product
}
```

**Visual Design:**
- Rounded card (`rounded-2xl`) with subtle shadow
- Full-width image with `aspect-[4/3]` ratio, `object-cover`
- On hover: image scales up 105%, card shadow deepens
- Price displayed in accent color
- "Add to Cart" button appears on hover (slide-up animation)
- Category badge (small pill) in image top-right corner

**Behavior:**
- Clicking the card navigates to `/products/{slug}`
- "Add to Cart" calls Zustand `addItem()` and shows a toast notification

---

### `<ProductCardSkeleton>` — `components/products/ProductCardSkeleton.tsx`

**Purpose:** Loading placeholder matching ProductCard layout

- Uses `animate-pulse` with gray blocks
- Same card dimensions as live card

---

### `<FilterSidebar>` — `components/products/FilterSidebar.tsx`

**Purpose:** Category and price filtering

**Props:**
```typescript
interface FilterSidebarProps {
  categories: Category[]
  selectedCategory: string | null
  priceRange: [number, number]
  onCategoryChange: (slug: string | null) => void
  onPriceChange: (range: [number, number]) => void
}
```

**Elements:**
- "Categories" section — radio-style buttons per category + "All"
- "Price Range" — dual-handle range slider (Radix Slider via shadcn)
- "Sort" — select dropdown: Newest, Price: Low–High, Price: High–Low
- Mobile: collapses into a `<Sheet>` (bottom drawer)

---

### `<ProductDetailPage>` — `app/products/[slug]/page.tsx`

**Purpose:** Full product view

**Layout:** Two-column on desktop (image left, info right), stacked on mobile

**Elements:**
- Large product image with zoom-on-hover
- Product name (heading), category pill, price
- Description (prose)
- Quantity selector (`<QuantityPicker>`)
- "Add to Cart" CTA button (full-width on mobile)
- "Back to Shop" link

---

### `<QuantityPicker>` — `components/ui/QuantityPicker.tsx`

**Props:**
```typescript
interface QuantityPickerProps {
  value: number
  onChange: (val: number) => void
  min?: number
  max?: number
}
```

**Visual:** `-` button, numeric display, `+` button — pill-shaped, matches accent color

---

### `<CartPage>` — `app/cart/page.tsx`

**Purpose:** Review cart before checkout

**Layout:** Two-column on desktop — cart items (left 60%), order summary (right 40%)

**Elements:**
- `<CartItemRow>` × N
- `<OrderSummaryPanel>`
- "Proceed to Checkout" button (triggers POST to `/api/v1/checkout/session`)
- Empty cart state with illustration + "Continue Shopping" CTA

---

### `<CartItemRow>` — `components/cart/CartItemRow.tsx`

**Props:**
```typescript
interface CartItemRowProps {
  item: CartItem
}
```

**Elements:**
- Product thumbnail (60×60, rounded)
- Product name + category
- Unit price
- `<QuantityPicker>` (updates Zustand store)
- Remove (×) button with confirmation animation
- Line total (auto-computed)

---

### `<OrderSummaryPanel>` — `components/cart/OrderSummaryPanel.tsx`

**Elements:**
- Subtotal (sum of line totals)
- Shipping: "Free" (hard-coded for demo)
- Tax: "Calculated at checkout"
- Total
- "Secure Checkout →" button (calls checkout API)
- Stripe badge + lock icon underneath

---

### `<CheckoutPage>` — `app/checkout/page.tsx`

**Purpose:** Thin page that fires the checkout API call and redirects

**Behavior:**
1. On mount, POST cart items to `/api/v1/checkout/session`
2. Show a loading spinner with "Preparing your order…"
3. On success, `router.push(checkout_url)` → Stripe hosted page
4. On error, show toast and redirect back to `/cart`

This page is intentionally minimal — Stripe handles the actual checkout UI.

---

### `<SuccessPage>` — `app/success/page.tsx`

**Purpose:** Order confirmation shown after Stripe redirects back

**Behavior:**
1. Read `?session_id=cs_test_...` from URL
2. GET `/api/v1/checkout/session/{sessionId}`
3. Display order confirmation

**Elements:**
- Animated checkmark icon (CSS keyframes, no library needed)
- "Thank you, {email}!" heading
- Order summary table (items, quantities, totals)
- Order ID / reference
- "Continue Shopping" and "View Order History" buttons

**Visual:** Full-height centered layout, confetti-like background pattern

---

### `<OrdersPage>` — `app/orders/page.tsx`

**Purpose:** Email-based order lookup

**Elements:**
- Email input form
- On submit → GET `/api/v1/orders/{email}`
- `<OrderCard>` list

---

### `<OrderCard>` — `components/orders/OrderCard.tsx`

**Props:**
```typescript
interface OrderCardProps {
  order: Order
}
```

**Elements:**
- Order date, order ID (truncated session ID)
- Status badge (color-coded: green=paid, yellow=pending, red=failed)
- Total amount
- Item count
- "View Details →" link to `/orders/{sessionId}`

---

### `<OrderDetailPage>` — `app/orders/[sessionId]/page.tsx`

**Elements:**
- Full order summary (same as SuccessPage but without confetti)
- Each ordered item with image, name, qty, price
- Status timeline (visual stepper: Placed → Confirmed → Complete)

---

### `<Toast>` — via shadcn/ui `useToast`

Used across:
- Cart add/remove actions
- Checkout success/failure
- Clipboard copies

---

## Zustand Cart Store — `store/cartStore.ts`

```typescript
interface CartItem {
  productId: number
  slug: string
  name: string
  price: number
  imageUrl: string
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  totalItems: number           // computed
  subtotal: number             // computed
}
```

**Persistence:** `zustand/middleware` `persist` → `localStorage` key: `mini-store-cart`

---

## API Client — `lib/apiClient.ts`

```typescript
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + '/api/v1',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
})

// Typed helpers
export const getProducts = (params?) => api.get('/products', { params })
export const getProduct = (slug: string) => api.get(`/products/${slug}`)
export const getCategories = () => api.get('/categories')
export const createCheckoutSession = (body) => api.post('/checkout/session', body)
export const getCheckoutSession = (id: string) => api.get(`/checkout/session/${id}`)
export const getOrders = (email: string) => api.get(`/orders/${encodeURIComponent(email)}`)
```

---

## TypeScript Interfaces — `lib/types.ts`

```typescript
export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
}

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: string
  stock: number
  image_url: string
  is_active: boolean
  category: Category
}

export interface Order {
  id: number
  stripe_session_id: string
  customer_email: string
  status: 'pending' | 'paid' | 'failed' | 'refunded'
  total: string
  currency: string
  created_at: string
  items?: OrderItem[]
}

export interface OrderItem {
  product_name: string
  product_image_url: string
  unit_price: string
  quantity: number
  line_total: string
}
```

---

## Environment Variables (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```
