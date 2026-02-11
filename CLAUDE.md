# CLAUDE.md

## Project Overview

**Zdravotnicek.cz** — a Czech-language e-commerce frontend for healthcare supplies (medical devices, mobility aids, monitoring equipment). Built with Next.js App Router. All UI text is in Czech.

No backend, database, or external API is used. Product data is hardcoded in `lib/data/products.ts`. The shopping cart is managed entirely in client-side state via React Context.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4 (via PostCSS plugin)
- **Linting**: ESLint 9 (flat config) with `eslint-config-next`
- **Package Manager**: npm

## Quick Reference Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # Run ESLint (equivalent to: eslint)
```

There is no test framework configured — no test command exists.

## Project Structure

```
strbice/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (CartProvider, Header, Footer)
│   ├── page.tsx                # Homepage (/)
│   ├── globals.css             # Tailwind imports + global styles
│   ├── produkty/page.tsx       # Product listing (/produkty)
│   ├── produkt/[id]/page.tsx   # Product detail (/produkt/:id)
│   ├── kosik/page.tsx          # Shopping cart (/kosik)
│   ├── objednavka/page.tsx     # Checkout form (/objednavka)
│   └── stahnout/page.tsx       # ZIP download page (/stahnout)
├── components/                 # Reusable React components
│   ├── Header.tsx              # Nav bar with mobile menu + cart icon
│   ├── Footer.tsx              # Site footer with links + contact info
│   └── ProductCard.tsx         # Product card for grid listings
├── lib/                        # Business logic and utilities
│   ├── CartContext.tsx          # React Context for cart state management
│   ├── types/product.ts        # TypeScript interfaces (Product, CartItem)
│   └── data/products.ts        # Hardcoded product catalog (8 items)
├── public/                     # Static assets (SVGs, downloadable ZIP)
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── postcss.config.mjs
```

## Architecture

### Routing

Next.js App Router with file-based routing. All pages live under `app/`.

| Route | File | Description |
|---|---|---|
| `/` | `app/page.tsx` | Homepage with hero + featured products |
| `/produkty` | `app/produkty/page.tsx` | Full product grid |
| `/produkt/[id]` | `app/produkt/[id]/page.tsx` | Single product detail |
| `/kosik` | `app/kosik/page.tsx` | Shopping cart |
| `/objednavka` | `app/objednavka/page.tsx` | Checkout form |
| `/stahnout` | `app/stahnout/page.tsx` | Download page |

### Server vs Client Components

Pages under `app/` are **server components by default**. Components that need interactivity use the `'use client'` directive:

- `components/Header.tsx` — mobile menu toggle, cart badge
- `app/produkt/[id]/page.tsx` — quantity selector, add-to-cart
- `app/kosik/page.tsx` — cart item management
- `app/objednavka/page.tsx` — checkout form
- `lib/CartContext.tsx` — state provider

### State Management

Cart state is managed via React Context API in `lib/CartContext.tsx`. The `CartProvider` wraps the entire app in `app/layout.tsx`. The `useCart()` hook exposes:

- `items` — current cart items
- `addItem(product, quantity)` — add product to cart
- `removeItem(productId)` — remove item from cart
- `updateQuantity(productId, quantity)` — change item quantity
- `clearCart()` — empty the cart
- `getTotalPrice()` — sum of all item prices
- `getTotalItems()` — total item count

### Data Model

Defined in `lib/types/product.ts`:

- **Product**: `id`, `name`, `description`, `price`, `category`, `image`, `inStock`, `specs?`
- **CartItem**: extends Product with `quantity`

All product data is in `lib/data/products.ts` (8 healthcare devices).

### Styling

Tailwind CSS 4 utility classes throughout. No custom CSS files beyond `globals.css`. Blue primary color scheme. Responsive design using Tailwind breakpoints. Dark mode support via `prefers-color-scheme`.

## Conventions

- **Language**: All user-facing text and git commit messages are in Czech.
- **Imports**: Use the `@/*` path alias (maps to project root) for all imports.
- **Components**: Functional components with TypeScript. Use `'use client'` only when necessary.
- **Styling**: Tailwind utility classes inline — no CSS modules or styled-components.
- **ESLint**: Flat config format (`eslint.config.mjs`). Enforces Next.js core-web-vitals and TypeScript rules.

## Environment

- No `.env` files or environment variables required.
- No Docker setup.
- No CI/CD pipelines configured.
- Node.js 18+ recommended.
