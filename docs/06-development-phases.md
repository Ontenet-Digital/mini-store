# Development Phases — Build Order

## Strategy

Build in vertical slices — each phase results in something runnable and demoable. Never have a half-built backend paired with a half-built frontend. Always finish one complete feature before starting the next.

---

## Phase 1 — Laravel Foundation (Day 1)

**Goal:** Working API that can serve products and categories.

### Steps

1. **Bootstrap Laravel**
   ```bash
   composer create-project laravel/laravel backend
   cd backend
   composer require stripe/stripe-php
   ```

2. **Configure Database**
   - Set up `.env` with MySQL credentials
   - Test connection: `php artisan migrate`

3. **Run Migrations (in order)**
   ```bash
   php artisan make:migration create_categories_table
   php artisan make:migration create_products_table
   php artisan make:migration create_orders_table
   php artisan make:migration create_order_items_table
   php artisan make:migration create_webhook_logs_table
   php artisan migrate
   ```

4. **Create Models**
   - `Category` (hasMany products)
   - `Product` (belongsTo category, scopeActive())
   - `Order` (hasMany orderItems)
   - `OrderItem` (belongsTo order, belongsTo product)
   - `WebhookLog`

5. **Create Seeders**
   - `CategorySeeder` — 3 categories
   - `ProductSeeder` — 5 products with Unsplash image URLs
   - `DatabaseSeeder` calls both

   ```bash
   php artisan db:seed
   ```

6. **Create Controllers + Routes**
   - `ProductController` — `index`, `show`
   - `CategoryController` — `index`
   - Register in `routes/api.php` under `v1` prefix

7. **Test with Postman / curl**
   - `GET /api/v1/products` → returns 5 products ✓
   - `GET /api/v1/products/arc-mechanical-keyboard` ✓
   - `GET /api/v1/categories` ✓

8. **Configure CORS** (`config/cors.php`)
   - Allow `http://localhost:3000`

**Phase 1 Done Criteria:** Frontend-agnostic API serving real data. Postman collection saved.

---

## Phase 2 — Next.js Setup + Product Listing (Day 1–2)

**Goal:** Beautiful product listing page pulling real data from the Laravel API.

### Steps

1. **Bootstrap Next.js**
   ```bash
   npx create-next-app@latest frontend --typescript --tailwind --app
   cd frontend
   npm install axios zustand lucide-react
   npx shadcn-ui@latest init
   npx shadcn-ui@latest add button card badge sheet toast slider
   ```

2. **Configure Fonts**
   - Import `Inter` and `Playfair Display` in `layout.tsx` via `next/font/google`

3. **Set up API client** (`lib/apiClient.ts`)
   - Axios instance with base URL from env

4. **Define TypeScript interfaces** (`lib/types.ts`)
   - `Product`, `Category`, `Order`, `OrderItem`, `CartItem`

5. **Build Layout Components**
   - `Navbar` — logo, nav links, cart icon button
   - `Footer` — minimal, just copyright + links

6. **Build Product Components**
   - `ProductCard` with hover effects
   - `ProductCardSkeleton`
   - `ProductGrid`
   - `FilterSidebar` (categories + price range)

7. **Build Products Page** (`app/products/page.tsx`)
   - Fetch categories + products
   - Wire up filter state → API query params
   - Hero banner at top

8. **Build Product Detail Page** (`app/products/[slug]/page.tsx`)
   - Fetch single product
   - Two-column layout
   - `QuantityPicker` component

**Phase 2 Done Criteria:** Can browse and filter 5 products beautifully. Mobile responsive.

---

## Phase 3 — Cart (Day 2)

**Goal:** Fully working cart with localStorage persistence.

### Steps

1. **Build Zustand Cart Store** (`store/cartStore.ts`)
   - `addItem`, `removeItem`, `updateQuantity`, `clearCart`
   - Persist middleware → `localStorage`
   - Computed `totalItems` and `subtotal`

2. **Wire Cart to Product Detail Page**
   - "Add to Cart" button calls `addItem()`
   - Show toast on add
   - `CartIconButton` badge updates

3. **Build Cart Components**
   - `CartItemRow` with quantity picker + remove
   - `OrderSummaryPanel` with subtotal + total

4. **Build Cart Page** (`app/cart/page.tsx`)
   - Two-column layout (items + summary)
   - Empty state with illustration
   - "Proceed to Checkout" button (disabled if cart empty)

**Phase 3 Done Criteria:** Add items, adjust quantities, remove items. Cart persists on page refresh.

---

## Phase 4 — Stripe Checkout (Day 2–3)

**Goal:** Complete payment flow from cart → Stripe → success page.

### Steps

1. **Backend — Stripe Setup**
   ```bash
   # In backend/
   php artisan make:service StripeCheckoutService
   php artisan make:service StripeWebhookService
   php artisan make:controller Api/CheckoutController
   php artisan make:controller Api/WebhookController
   ```

2. **Implement `CheckoutController@createSession`**
   - Validate request items
   - Call `StripeCheckoutService::createCheckoutSession()`
   - Create local `Order` record with `status: pending`
   - Return `{ session_id, checkout_url }`

3. **Implement Webhook Handler**
   - Disable CSRF on webhook route
   - `StripeWebhookService::handle()`
   - Handle `checkout.session.completed` → update order + create items
   - Handle expired/failed events

4. **Set up Stripe CLI for local testing**
   ```bash
   stripe listen --forward-to localhost:8000/api/v1/webhook/stripe
   ```

5. **Frontend — Checkout Page** (`app/checkout/page.tsx`)
   - On mount: POST cart to `/api/v1/checkout/session`
   - Loading spinner while waiting
   - Redirect to Stripe URL on success

6. **Frontend — Success Page** (`app/success/page.tsx`)
   - Read `session_id` from URL params
   - GET `/api/v1/checkout/session/{id}`
   - Display order confirmation with animated checkmark
   - Clear cart on mount

7. **Test with Stripe test card** `4242 4242 4242 4242`

**Phase 4 Done Criteria:** Full payment loop works. Order appears in DB as `paid`. Webhook logged.

---

## Phase 5 — Order History (Day 3)

**Goal:** Basic order lookup and detail pages.

### Steps

1. **Backend**
   - `OrderController@indexByEmail` — return orders by email
   - `OrderController@showBySession` — return order + items
   - Register routes

2. **Frontend**
   - `OrdersPage` — email form + order list
   - `OrderCard` component with status badge
   - `OrderDetailPage` — full order breakdown with status stepper

**Phase 5 Done Criteria:** Enter email used during checkout → see your order.

---

## Phase 6 — Polish & Deploy (Day 3–4)

**Goal:** Production-ready demo with live URL.

### Polish Checklist

- [ ] Mobile responsiveness audit on all pages
- [ ] Loading states on all data-fetching pages
- [ ] Error states (API down, 404 products, failed checkout)
- [ ] Toast notifications on all user actions
- [ ] Favicon + page titles + meta descriptions (Next.js metadata API)
- [ ] Smooth page transitions
- [ ] Console.log cleanup
- [ ] Environment variables properly configured

### Deployment

| Service      | What                      | Notes                          |
|--------------|---------------------------|--------------------------------|
| Vercel       | Next.js frontend          | Free tier, connect GitHub repo |
| Railway      | Laravel + MySQL           | Free tier, Docker deploy       |
| OR Render    | Laravel + MySQL           | Alternative to Railway         |

**Backend deploy steps:**
1. Push to GitHub
2. Connect Railway — select PHP environment
3. Add MySQL plugin
4. Set all env variables (Stripe keys, DB, FRONTEND_URL)
5. Update Stripe webhook endpoint to production URL in Stripe Dashboard

**Frontend deploy steps:**
1. Connect Vercel to GitHub repo
2. Set `NEXT_PUBLIC_API_URL` to Railway production URL
3. Deploy

---

## Estimated Timeline

| Phase | Work | Time Estimate |
|-------|------|---------------|
| 1 | Laravel API + DB | 3–4 hours |
| 2 | Next.js setup + Product listing | 4–5 hours |
| 3 | Cart | 2–3 hours |
| 4 | Stripe checkout + webhooks | 4–5 hours |
| 5 | Order history | 2–3 hours |
| 6 | Polish + deploy | 3–4 hours |
| **Total** | | **~20 hours** |

---

## Portfolio Presentation Tips

Once live, your portfolio entry should highlight:
1. **Live demo link** (most important)
2. Screenshot of Stripe Dashboard showing test payments processed
3. Screenshot of webhook logs table showing events received
4. GitHub repo with clean README
5. Mention: "Payment integration using Stripe Checkout Sessions with webhook-driven order fulfillment"

This exact project hits the top searched Upwork skills: **Stripe**, **Laravel API**, **Next.js**, and **MySQL** — all in one live demo.
