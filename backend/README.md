# Mini Store — Laravel API

REST API for the Mini Store e-commerce demo. Serves products, categories, Stripe Checkout, and order history.

## Quick Start (Docker — recommended)

No local PHP or Composer required.

```bash
cd backend
docker compose up --build -d
```

The API is available at **http://localhost:8000/api/v1** once the `app` container is healthy (~30–60s on first run).

### Verify it works

```bash
# Health check
curl http://localhost:8000/up

# List products (5 seeded items)
curl http://localhost:8000/api/v1/products

# List categories
curl http://localhost:8000/api/v1/categories
```

### Run tests in Docker

```bash
docker compose run --rm --no-deps app test
```

### Useful commands

```bash
# View logs
docker compose logs -f app

# Run artisan commands
docker compose run --rm app artisan route:list --path=api
docker compose run --rm app artisan migrate:fresh --seed

# Stop everything
docker compose down

# Stop and remove database volume
docker compose down -v
```

### Stripe keys (optional — required for checkout)

Create `backend/.env.docker.local` (gitignored) or edit `.env.docker`:

```env
STRIPE_KEY=pk_test_...
STRIPE_SECRET=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Then restart:

```bash
docker compose up -d --build
```

Forward webhooks to the containerized API:

```bash
stripe listen --forward-to localhost:8000/api/v1/webhook/stripe
```

### Docker services

| Service | Port | Description |
|---------|------|-------------|
| `app` | 8000 | Laravel API (`php artisan serve`) |
| `mysql` | 3306 | MySQL 8 with `mini_store` database |

Override ports via environment:

```bash
APP_PORT=8080 MYSQL_PORT=3307 docker compose up -d
```

---

## Local Setup (without Docker)

### Requirements

- PHP 8.4+
- Composer
- MySQL 8+
- [Stripe CLI](https://stripe.com/docs/stripe-cli) (for local webhook testing)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Configure `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mini_store
DB_USERNAME=root
DB_PASSWORD=

STRIPE_KEY=pk_test_...
STRIPE_SECRET=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
```

```bash
php artisan migrate
php artisan db:seed
php artisan serve
```

---

## API Base URL

```
http://localhost:8000/api/v1
```

All responses use a consistent envelope:

```json
{ "success": true, "data": { ... }, "meta": { ... } }
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/products` | List active products (filter: `category`, `min_price`, `max_price`, `sort`) |
| GET | `/api/v1/products/{slug}` | Single product by slug |
| GET | `/api/v1/categories` | List all categories |
| POST | `/api/v1/checkout/session` | Create Stripe Checkout session |
| GET | `/api/v1/checkout/session/{sessionId}` | Order details by Stripe session ID |
| GET | `/api/v1/orders/{email}` | Order history by customer email |
| GET | `/api/v1/orders/detail/{sessionId}` | Full order detail by session ID |
| POST | `/api/v1/webhook/stripe` | Stripe webhook handler (no throttle, no CSRF) |

### Checkout request body

```json
{
  "items": [
    { "product_id": 1, "quantity": 2 }
  ],
  "customer_email": "optional@email.com"
}
```
