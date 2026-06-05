# Laravel API Endpoints

## Base URL
```
http://localhost:8000/api/v1
```

All responses follow a consistent envelope:
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message",
  "meta": { "pagination info if applicable" }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Human-readable error",
  "errors": { "field": ["validation message"] }
}
```

---

## Routes File (`routes/api.php`)

```php
Route::prefix('v1')->group(function () {

    // Products
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{slug}', [ProductController::class, 'show']);

    // Categories
    Route::get('/categories', [CategoryController::class, 'index']);

    // Checkout
    Route::post('/checkout/session', [CheckoutController::class, 'createSession']);
    Route::get('/checkout/session/{sessionId}', [CheckoutController::class, 'getSession']);

    // Orders
    Route::get('/orders/{email}', [OrderController::class, 'indexByEmail']);
    Route::get('/orders/detail/{sessionId}', [OrderController::class, 'showBySession']);

    // Stripe Webhook (no CSRF, raw body required)
    Route::post('/webhook/stripe', [WebhookController::class, 'handle'])
         ->withoutMiddleware([\App\Http\Middleware\VerifyCsrfToken::class]);
});
```

---

## Endpoint Specifications

---

### GET `/api/v1/products`

List all active products with optional filtering.

**Query Parameters:**

| Param       | Type   | Required | Description                          |
|-------------|--------|----------|--------------------------------------|
| `category`  | string | No       | Filter by category slug              |
| `min_price` | number | No       | Minimum price filter                 |
| `max_price` | number | No       | Maximum price filter                 |
| `sort`      | string | No       | `price_asc`, `price_desc`, `newest`  |

**Response `200`:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Arc Mechanical Keyboard",
      "slug": "arc-mechanical-keyboard",
      "description": "A clicky, satisfying typing experience...",
      "price": "129.00",
      "stock": 98,
      "image_url": "https://images.unsplash.com/...",
      "is_active": true,
      "category": {
        "id": 1,
        "name": "Electronics",
        "slug": "electronics"
      }
    }
  ],
  "meta": {
    "total": 5,
    "category_filter": null
  }
}
```

**Controller:** `App\Http\Controllers\Api\ProductController@index`
**Model scope:** `Product::active()->with('category')`

---

### GET `/api/v1/products/{slug}`

Retrieve a single product by slug.

**Route Param:** `slug` — e.g. `arc-mechanical-keyboard`

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Arc Mechanical Keyboard",
    "slug": "arc-mechanical-keyboard",
    "description": "Full description here...",
    "price": "129.00",
    "stock": 98,
    "image_url": "https://...",
    "stripe_price_id": "price_xxx",
    "category": {
      "id": 1,
      "name": "Electronics",
      "slug": "electronics"
    }
  }
}
```

**Response `404`:**
```json
{ "success": false, "message": "Product not found" }
```

---

### GET `/api/v1/categories`

List all categories (used for filter sidebar).

**Response `200`:**
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Electronics", "slug": "electronics", "description": null },
    { "id": 2, "name": "Apparel", "slug": "apparel", "description": null },
    { "id": 3, "name": "Home & Living", "slug": "home-living", "description": null }
  ]
}
```

---

### POST `/api/v1/checkout/session`

Creates a Stripe Checkout Session and returns the URL to redirect the user.

**Request Body:**
```json
{
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 3, "quantity": 1 }
  ],
  "customer_email": "optional@email.com"
}
```

**Validation Rules:**
- `items` — required, array, min 1
- `items.*.product_id` — required, exists in `products` table, `is_active = 1`
- `items.*.quantity` — required, integer, min 1, max 10
- `customer_email` — optional, email format

**Business Logic:**
1. Load products from DB, verify stock
2. Build Stripe `line_items` array using `price_data` (dynamic pricing)
3. Create `Stripe\Checkout\Session` with:
   - `mode: payment`
   - `success_url: {FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`
   - `cancel_url: {FRONTEND_URL}/cart`
   - `metadata: { order_items: json_encode($items) }`
4. Create a local `orders` record with `status: pending`
5. Return the session URL

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "session_id": "cs_test_a1b2c3...",
    "checkout_url": "https://checkout.stripe.com/pay/cs_test_..."
  }
}
```

**Response `422` (validation fail):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "items.0.product_id": ["The selected product is inactive or out of stock."]
  }
}
```

**Controller:** `App\Http\Controllers\Api\CheckoutController@createSession`
**Service:** `App\Services\StripeCheckoutService`

---

### GET `/api/v1/checkout/session/{sessionId}`

Retrieve a Stripe session's current status. Called on the `/success` page to show order confirmation details.

**Route Param:** `sessionId` — Stripe session ID from URL query param

**Logic:**
1. Look up local `orders` record by `stripe_session_id`
2. Optionally re-fetch from Stripe API for live status
3. Return order + line items

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "order": {
      "id": 42,
      "status": "paid",
      "total": "168.00",
      "currency": "usd",
      "customer_email": "buyer@example.com",
      "created_at": "2026-01-01T12:00:00Z"
    },
    "items": [
      {
        "product_name": "Arc Mechanical Keyboard",
        "product_image_url": "https://...",
        "unit_price": "129.00",
        "quantity": 1,
        "line_total": "129.00"
      }
    ]
  }
}
```

---

### GET `/api/v1/orders/{email}`

Retrieve all orders placed with a given email address. Basic order history without auth.

**Route Param:** `email` — URL-encoded email address

**Response `200`:**
```json
{
  "success": true,
  "data": [
    {
      "id": 42,
      "stripe_session_id": "cs_test_...",
      "status": "paid",
      "total": "168.00",
      "created_at": "2026-01-01T12:00:00Z",
      "items_count": 2
    }
  ]
}
```

---

### GET `/api/v1/orders/detail/{sessionId}`

Full order detail by Stripe session ID (used on order history detail view).

**Response:** Same shape as `GET /checkout/session/{sessionId}`

---

### POST `/api/v1/webhook/stripe`

Receives and processes Stripe webhook events.

**Headers required:**
- `Stripe-Signature` — used to verify webhook authenticity via `STRIPE_WEBHOOK_SECRET`

**Handled Events:**

| Stripe Event                     | Action                                              |
|----------------------------------|-----------------------------------------------------|
| `checkout.session.completed`     | Update order status → `paid`, create `order_items`  |
| `checkout.session.expired`       | Update order status → `failed`                      |
| `payment_intent.payment_failed`  | Update order status → `failed`                      |
| `charge.refunded`                | Update order status → `refunded`                    |

**Business Logic per event:**
1. Verify signature using `Stripe\Webhook::constructEvent()`
2. Log raw event to `webhook_logs` table
3. Dispatch appropriate action
4. Mark log as `processed = 1`
5. Return `200 OK` immediately (Stripe retries on non-2xx)

**Response `200`:**
```json
{ "received": true }
```

**Response `400` (invalid signature):**
```json
{ "error": "Invalid webhook signature" }
```

**Controller:** `App\Http\Controllers\Api\WebhookController@handle`
**Service:** `App\Services\StripeWebhookService`

---

## Controllers Summary

| Controller          | Methods                          | Service Used                |
|---------------------|----------------------------------|-----------------------------|
| `ProductController` | `index`, `show`                  | Direct Eloquent             |
| `CategoryController`| `index`                          | Direct Eloquent             |
| `CheckoutController`| `createSession`, `getSession`    | `StripeCheckoutService`     |
| `OrderController`   | `indexByEmail`, `showBySession`  | Direct Eloquent             |
| `WebhookController` | `handle`                         | `StripeWebhookService`      |

---

## Services

### `StripeCheckoutService`
- `createCheckoutSession(array $items, ?string $email): Session`
- `buildLineItems(Collection $products, array $quantities): array`

### `StripeWebhookService`
- `handleSessionCompleted(Session $session): void`
- `handleSessionExpired(Session $session): void`
- `handlePaymentFailed(PaymentIntent $intent): void`
- `handleRefund(Charge $charge): void`

---

## Middleware

- `ThrottleRequests` — 60 requests/minute on all `/api/` routes
- Webhook route excluded from CSRF and added to throttle exception list
- CORS — allow `http://localhost:3000` and production frontend domain

---

## Environment Variables (`.env`)

```env
STRIPE_KEY=pk_test_...
STRIPE_SECRET=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
```
