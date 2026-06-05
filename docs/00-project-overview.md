# Mini Store — Project Overview

## Goal
A portfolio-grade full-stack e-commerce application demonstrating Stripe payment integration, RESTful API design, and modern UI/UX. Built to showcase contract-ready skills on Upwork and similar platforms.

---

## Tech Stack

| Layer      | Technology              | Purpose                                  |
|------------|-------------------------|------------------------------------------|
| Frontend   | Next.js 14 (App Router) | React framework with SSR/SSG support     |
| Backend    | Laravel 11              | RESTful API + business logic             |
| Database   | MySQL 8                 | Relational data store                    |
| Payments   | Stripe                  | Checkout Sessions + Webhooks             |
| Styling    | Tailwind CSS + shadcn/ui| Utility-first styling + component system |
| State      | Zustand                 | Lightweight cart state management        |
| HTTP       | Axios                   | API communication layer                  |

---

## Project Scope

- 5 seeded fake products across 2–3 categories
- Product listing page with filtering
- Product detail page
- Cart (localStorage-persisted via Zustand)
- Checkout → Stripe Hosted Checkout Session
- Success / Cancel redirect pages
- Order history page (basic)
- Laravel webhook handler for Stripe events

---

## Folder Structure (Planned)

```
mini-store/
├── docs/                        # All planning docs (you are here)
├── frontend/                    # Next.js application
│   ├── app/
│   │   ├── page.tsx             # Home / product listing
│   │   ├── products/[id]/       # Product detail
│   │   ├── cart/                # Cart page
│   │   ├── checkout/            # Checkout initiation
│   │   ├── success/             # Post-payment success
│   │   └── orders/              # Order history
│   ├── components/
│   ├── store/                   # Zustand cart store
│   └── lib/                     # API client, utils
└── backend/                     # Laravel application
    ├── app/
    │   ├── Http/Controllers/
    │   ├── Models/
    │   └── Services/
    ├── database/
    │   ├── migrations/
    │   └── seeders/
    └── routes/api.php
```

---

## Docs Index

| File | Contents |
|------|----------|
| `00-project-overview.md` | This file — high-level summary |
| `01-database-schema.md` | MySQL tables, columns, relationships, ERD |
| `02-laravel-api-endpoints.md` | All API routes, request/response shapes |
| `03-frontend-components.md` | Next.js pages + React component tree |
| `04-stripe-integration.md` | Payment flow, webhook handling |
| `05-ui-design-system.md` | Design tokens, color palette, component aesthetics |
| `06-development-phases.md` | Step-by-step build order |

---

## Key Design Decisions

1. **Stripe Hosted Checkout** (not Elements) — faster to build, equally impressive in a demo, and shows knowledge of Stripe's recommended approach.
2. **Laravel as pure API** — no Blade templates; decoupled architecture shows contract-relevant skill separation.
3. **Next.js App Router** — demonstrates awareness of current React/Next.js patterns.
4. **No auth required (v1)** — keeps scope tight; orders tracked by session/email from Stripe.
5. **Webhook-driven order fulfillment** — the most important pattern to demonstrate to clients.
