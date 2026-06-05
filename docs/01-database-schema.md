# Database Schema — MySQL

## Overview

Five tables cover the full shopping + payment flow. All tables use `unsigned BIGINT` primary keys with `created_at` / `updated_at` timestamps (Laravel conventions).

---

## Tables

### 1. `categories`

Organizes products into browsable groups.

| Column       | Type            | Constraints          | Notes                    |
|--------------|-----------------|----------------------|--------------------------|
| `id`         | BIGINT UNSIGNED | PK, AUTO_INCREMENT   |                          |
| `name`       | VARCHAR(100)    | NOT NULL, UNIQUE     | e.g. "Electronics"       |
| `slug`       | VARCHAR(100)    | NOT NULL, UNIQUE     | URL-safe version of name |
| `description`| TEXT            | NULLABLE             |                          |
| `created_at` | TIMESTAMP       |                      |                          |
| `updated_at` | TIMESTAMP       |                      |                          |

**Seeded values:** `Electronics`, `Apparel`, `Home & Living`

---

### 2. `products`

Core product catalogue.

| Column         | Type              | Constraints           | Notes                               |
|----------------|-------------------|-----------------------|-------------------------------------|
| `id`           | BIGINT UNSIGNED   | PK, AUTO_INCREMENT    |                                     |
| `category_id`  | BIGINT UNSIGNED   | FK → categories.id    | Indexed                             |
| `name`         | VARCHAR(200)      | NOT NULL              |                                     |
| `slug`         | VARCHAR(200)      | NOT NULL, UNIQUE      | Used in URL: /products/{slug}       |
| `description`  | TEXT              | NOT NULL              |                                     |
| `price`        | DECIMAL(10, 2)    | NOT NULL              | Stored in dollars (e.g. 49.99)      |
| `stock`        | INT UNSIGNED      | NOT NULL, DEFAULT 100 |                                     |
| `image_url`    | VARCHAR(500)      | NOT NULL              | Unsplash URL or local /public path  |
| `stripe_price_id` | VARCHAR(100)  | NULLABLE              | Pre-created Stripe Price ID         |
| `is_active`    | TINYINT(1)        | DEFAULT 1             | Soft-disable without deleting       |
| `created_at`   | TIMESTAMP         |                       |                                     |
| `updated_at`   | TIMESTAMP         |                       |                                     |

**Indexes:** `category_id`, `slug`, `is_active`

**Seeded products (5):**

| # | Name                    | Category     | Price   |
|---|-------------------------|--------------|---------|
| 1 | Arc Mechanical Keyboard | Electronics  | $129.00 |
| 2 | Noise-Cancel Headphones | Electronics  | $79.00  |
| 3 | Minimal Linen Tee       | Apparel      | $39.00  |
| 4 | Ceramic Pour-Over Set   | Home & Living| $55.00  |
| 5 | Leather Desk Pad        | Home & Living| $49.00  |

---

### 3. `orders`

Created when a Stripe Checkout Session completes (via webhook).

| Column                   | Type              | Constraints        | Notes                                      |
|--------------------------|-------------------|--------------------|--------------------------------------------|
| `id`                     | BIGINT UNSIGNED   | PK, AUTO_INCREMENT |                                            |
| `stripe_session_id`      | VARCHAR(200)      | NOT NULL, UNIQUE   | `cs_live_...` or `cs_test_...`             |
| `stripe_payment_intent_id` | VARCHAR(200)   | NULLABLE, UNIQUE   | Populated after payment                    |
| `customer_email`         | VARCHAR(255)      | NOT NULL           | Collected by Stripe Checkout               |
| `customer_name`          | VARCHAR(255)      | NULLABLE           |                                            |
| `subtotal`               | DECIMAL(10, 2)    | NOT NULL           | Sum of line items before tax               |
| `tax`                    | DECIMAL(10, 2)    | DEFAULT 0.00       | Reserved; set to 0 initially               |
| `total`                  | DECIMAL(10, 2)    | NOT NULL           | Amount actually charged                    |
| `currency`               | CHAR(3)           | DEFAULT 'usd'      |                                            |
| `status`                 | ENUM              | NOT NULL           | `pending`, `paid`, `failed`, `refunded`    |
| `stripe_status`          | VARCHAR(50)       | NULLABLE           | Raw Stripe event status for debugging      |
| `metadata`               | JSON              | NULLABLE           | Cart snapshot at time of purchase          |
| `created_at`             | TIMESTAMP         |                    |                                            |
| `updated_at`             | TIMESTAMP         |                    |                                            |

**Status Flow:**
```
[Cart] → checkout.session.created → status: pending
       → checkout.session.completed → status: paid
       → charge.refunded → status: refunded
       → payment_intent.payment_failed → status: failed
```

**Indexes:** `stripe_session_id`, `customer_email`, `status`

---

### 4. `order_items`

Line items within an order. Snapshot of price at purchase time — never linked to live product price.

| Column        | Type            | Constraints         | Notes                                |
|---------------|-----------------|---------------------|--------------------------------------|
| `id`          | BIGINT UNSIGNED | PK, AUTO_INCREMENT  |                                      |
| `order_id`    | BIGINT UNSIGNED | FK → orders.id      | CASCADE DELETE                       |
| `product_id`  | BIGINT UNSIGNED | FK → products.id    | SET NULL on delete (preserve history)|
| `product_name`| VARCHAR(200)    | NOT NULL            | Snapshot — not a FK lookup           |
| `product_image_url` | VARCHAR(500) | NULLABLE          | Snapshot                             |
| `unit_price`  | DECIMAL(10, 2)  | NOT NULL            | Price at time of purchase            |
| `quantity`    | INT UNSIGNED    | NOT NULL            |                                      |
| `line_total`  | DECIMAL(10, 2)  | NOT NULL            | unit_price × quantity (computed)     |
| `created_at`  | TIMESTAMP       |                     |                                      |
| `updated_at`  | TIMESTAMP       |                     |                                      |

**Indexes:** `order_id`, `product_id`

---

### 5. `webhook_logs`

Audit trail for all incoming Stripe webhook events. Essential for debugging in a client demo.

| Column        | Type            | Constraints         | Notes                                       |
|---------------|-----------------|---------------------|---------------------------------------------|
| `id`          | BIGINT UNSIGNED | PK, AUTO_INCREMENT  |                                             |
| `stripe_event_id` | VARCHAR(100) | NOT NULL, UNIQUE   | `evt_...`                                   |
| `event_type`  | VARCHAR(100)    | NOT NULL            | e.g. `checkout.session.completed`           |
| `payload`     | JSON            | NOT NULL            | Full raw event from Stripe                  |
| `processed`   | TINYINT(1)      | DEFAULT 0           | 1 = successfully handled                    |
| `error`       | TEXT            | NULLABLE            | Error message if processing failed          |
| `created_at`  | TIMESTAMP       |                     |                                             |
| `updated_at`  | TIMESTAMP       |                     |                                             |

**Indexes:** `stripe_event_id`, `event_type`, `processed`

---

## Entity Relationship Diagram (Text)

```
categories
    ─── id (PK)
    │
    └── products
            ─── id (PK)
            ─── category_id (FK)
            │
            └── order_items
                    ─── id (PK)
                    ─── product_id (FK, SET NULL)
                    ─── order_id (FK)
                    │
                    └── orders
                            ─── id (PK)
                            ─── stripe_session_id

webhook_logs (standalone audit table)
```

---

## Migration Order

1. `create_categories_table`
2. `create_products_table`
3. `create_orders_table`
4. `create_order_items_table`
5. `create_webhook_logs_table`

---

## Notes

- No `users` table in v1 — orders are anonymous, identified by email from Stripe.
- `metadata` JSON on orders stores the raw cart at checkout time as a fallback snapshot.
- `stripe_price_id` on products is optional; Stripe line items can also be created ad-hoc with `price_data`.
