# UI Design System

## Design Philosophy

The Mini Store should feel like a **premium, minimal editorial shop** — think Braun meets Apple's online store. Clean whitespace, confident typography, and restrained use of color. The goal is to make recruiters and clients say *"they clearly know good UI"* within 3 seconds of landing on the page.

---

## Color Palette

### Light Mode (Default)

| Token              | Hex       | Usage                                    |
|--------------------|-----------|------------------------------------------|
| `--bg-base`        | `#FAFAF8` | Page background (warm off-white)         |
| `--bg-surface`     | `#FFFFFF` | Cards, panels                            |
| `--bg-muted`       | `#F4F4F1` | Input fields, skeleton loaders           |
| `--border`         | `#E8E8E4` | Subtle card borders, dividers            |
| `--text-primary`   | `#1A1A18` | Headings, primary content                |
| `--text-secondary` | `#6B6B68` | Labels, captions, descriptions           |
| `--text-muted`     | `#A8A8A5` | Placeholder text, disabled states        |
| `--accent`         | `#1C1C1A` | CTA buttons (near-black)                 |
| `--accent-hover`   | `#2D2D2B` | Button hover state                       |
| `--accent-text`    | `#FFFFFF` | Text on dark buttons                     |
| `--price`          | `#0F5E3E` | Price display (deep green — premium feel)|
| `--badge-bg`       | `#F0FDF4` | Category badge background                |
| `--badge-text`     | `#166534` | Category badge text                      |
| `--success`        | `#16A34A` | Success states, paid badges              |
| `--warning`        | `#CA8A04` | Pending badges                           |
| `--error`          | `#DC2626` | Error states, failed badges              |
| `--stripe-blue`    | `#635BFF` | Stripe branding references               |

### Accent Gradient (for logo, highlights)
```css
background: linear-gradient(135deg, #1A1A18 0%, #4A4A47 100%);
```

---

## Typography

### Font Families

| Role         | Font                   | Weights    | Source          |
|--------------|------------------------|------------|-----------------|
| Display/Hero | `Playfair Display`     | 400, 700   | Google Fonts    |
| Body/UI      | `Inter`                | 400, 500, 600, 700 | Google Fonts |
| Monospace    | `JetBrains Mono`       | 400        | Google Fonts    |

### Type Scale (Tailwind classes)

| Element             | Class                          | Example               |
|---------------------|--------------------------------|-----------------------|
| Page hero heading   | `font-playfair text-5xl font-bold` | "Our Collection"  |
| Section heading     | `font-inter text-2xl font-semibold` | "Home & Living"  |
| Product name (card) | `font-inter text-base font-medium` |                   |
| Product name (detail)| `font-playfair text-3xl font-bold` |                  |
| Price               | `font-inter text-xl font-semibold text-[--price]` |      |
| Body text           | `font-inter text-sm text-[--text-secondary]` |          |
| Label/caption       | `font-inter text-xs text-[--text-muted] uppercase tracking-wide` | |
| CTA button          | `font-inter text-sm font-semibold` |                  |

---

## Spacing System

Uses Tailwind's default 4px base unit. Key spacings:

- Page horizontal padding: `px-4 sm:px-8 lg:px-16`
- Section vertical spacing: `py-12 sm:py-20`
- Card padding: `p-5`
- Grid gap: `gap-6`
- Component internal gap: `gap-3`

---

## Component Styles

### Buttons

**Primary (CTA):**
```css
bg-[--accent] text-white rounded-xl px-6 py-3 text-sm font-semibold
hover:bg-[--accent-hover] active:scale-95
transition-all duration-150
```

**Secondary (Ghost):**
```css
border border-[--border] text-[--text-primary] rounded-xl px-6 py-3 text-sm font-medium
hover:bg-[--bg-muted] active:scale-95
transition-all duration-150
```

**Destructive (Remove):**
```css
text-[--error] hover:bg-red-50 rounded-lg p-2
transition-colors duration-150
```

---

### Cards

**Product Card:**
```css
bg-white rounded-2xl border border-[--border]
shadow-[0_1px_3px_rgba(0,0,0,0.06)]
hover:shadow-[0_8px_24px_rgba(0,0,0,0.10)]
transition-shadow duration-300 overflow-hidden
```

**Order Card:**
```css
bg-white rounded-xl border border-[--border] p-5
hover:border-[--accent] transition-colors duration-200
```

---

### Badges

**Category Badge:**
```css
inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
bg-[--badge-bg] text-[--badge-text]
```

**Status Badge:**
```css
/* paid */    bg-green-50 text-green-700 border border-green-200
/* pending */ bg-yellow-50 text-yellow-700 border border-yellow-200
/* failed */  bg-red-50 text-red-700 border border-red-200
/* refunded */bg-gray-50 text-gray-600 border border-gray-200
```

---

### Input Fields

```css
w-full border border-[--border] rounded-xl px-4 py-3 text-sm
bg-white placeholder:text-[--text-muted]
focus:outline-none focus:ring-2 focus:ring-[--accent] focus:border-transparent
transition-all duration-200
```

---

### Navbar

```css
/* Default */
bg-[--bg-base] border-b border-[--border]

/* Scrolled */
bg-[--bg-base]/80 backdrop-blur-md border-b border-[--border]/50
shadow-[0_1px_8px_rgba(0,0,0,0.06)]
```

---

## Animation Guidelines

| Animation          | When                        | CSS / Class                              |
|--------------------|-----------------------------|------------------------------------------|
| Card hover lift    | Hover over ProductCard      | `hover:shadow-lg hover:-translate-y-0.5`|
| Image zoom         | Hover over card image       | `hover:scale-105` on `<img>`            |
| Button press       | Active state on CTA          | `active:scale-95`                        |
| Add to cart pulse  | Cart badge after add        | `animate-bounce` for 500ms (JS toggle)  |
| Toast slide-in     | Toast notifications         | `translate-y-0` from `translate-y-2`    |
| Skeleton shimmer   | Loading state               | `animate-pulse`                          |
| Success checkmark  | /success page               | CSS `stroke-dasharray` keyframe draw     |
| Page transitions   | Route changes               | `opacity-0 → opacity-100` (100ms)        |

---

## Iconography

**Library:** `lucide-react` (already included with shadcn/ui)

| Icon               | Usage                         |
|--------------------|-------------------------------|
| `ShoppingCart`     | Navbar cart icon              |
| `Plus` / `Minus`   | Quantity picker               |
| `X`                | Remove cart item              |
| `ChevronRight`     | Navigation arrows             |
| `CheckCircle2`     | Order success                 |
| `AlertCircle`      | Error states                  |
| `Package`          | Empty orders state            |
| `CreditCard`       | Checkout / payment            |
| `ShieldCheck`      | Stripe trust badge            |
| `ArrowLeft`        | Back navigation               |
| `Search`           | Product search (future)       |

---

## Responsive Breakpoints

| Breakpoint | Width      | Layout Changes                           |
|------------|------------|------------------------------------------|
| `sm`       | ≥ 640px    | 2-col product grid                       |
| `md`       | ≥ 768px    | Sidebar visible, full nav               |
| `lg`       | ≥ 1024px   | 3-col grid, side-by-side detail layout  |
| `xl`       | ≥ 1280px   | Max content width 1200px, centered      |

**Max content width:** `max-w-[1200px] mx-auto`

---

## Page-Specific Design Notes

### Product Listing (`/products`)
- Hero banner at top: dark background, light serif heading, 2-3 word tagline
- Filter sidebar on left (240px), product grid fills remaining space
- "5 products" count shown above grid
- Smooth transition when filter applied (opacity fade)

### Product Detail (`/products/[slug]`)
- Image left, details right (desktop) — very generous image area (55% width)
- Price in `--price` green, large and prominent
- Description with comfortable line-height (`leading-relaxed`)
- Sticky "Add to Cart" bar on mobile (fixed bottom)

### Cart (`/cart`)
- Subtle divider lines between items (not heavy cards)
- Total panel has a very light gray background to separate it visually
- "Secure checkout" copy beneath the CTA button with lock icon

### Success (`/success`)
- Large animated circular checkmark in center
- Order details in a clean table below
- Confetti: simple SVG particle animation, tasteful (not overwhelming)

### Orders (`/orders`)
- Email lookup with a clear, friendly prompt
- Status colors are the most visual element on this page — make them clear

---

## Tailwind Config Additions (`tailwind.config.ts`)

```typescript
extend: {
  fontFamily: {
    playfair: ['"Playfair Display"', 'serif'],
    inter: ['Inter', 'sans-serif'],
  },
  colors: {
    price: '#0F5E3E',
    accent: '#1C1C1A',
  },
  boxShadow: {
    card: '0 1px 3px rgba(0,0,0,0.06)',
    'card-hover': '0 8px 24px rgba(0,0,0,0.10)',
  },
  borderRadius: {
    '2xl': '1rem',
    '3xl': '1.5rem',
  }
}
```
