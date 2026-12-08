# NextShop — Next.js 16 E-Commerce Portfolio App

A modern, full-featured e-commerce storefront built with **Next.js 16 (App Router)**, **React 19**, **JavaScript**, **Tailwind CSS v4**, and the **DummyJSON REST API**.

## Key Architecture & Next.js Concepts Demonstrated

- **Page Routing & Persistent Layout (`app/layout.js`):** Self-hosted Google Fonts (`next/font/google`), SEO `metadata.title.template`, and `<CartProvider>` wrapping Server Component `{children}`.
- **Optional Catch-All Routing (`app/shop/[[...slug]]/page.js`):** Resolves `/shop` (all items), `/shop/[department]`, and `/shop/[department]/[category]` in one route with breadcrumb generation and `notFound()` protection.
- **Dynamic Single-Segment Routing (`app/products/[id]/page.js`):** Dynamic `generateMetadata()` OpenGraph SEO, interactive `'use client'` image gallery, reviews, related products, and scoped `not-found.js`.
- **URL-Driven Search, Filter, Sort & Pagination:** Uses Next.js `<Form>` (`next/form`) and `await searchParams` (`?q=...&minRating=...&sort=...&page=...`) paired with `<Suspense key={filterKey}>` skeletons.
- **Next.js 16 Cache Components & Revalidation (`lib/dummyjson.js`, `app/actions.js`):** Data-level `'use cache'`, `cacheLife()`, and `cacheTag('catalog')`, plus on-demand cache invalidation via `'use server'` + `updateTag('catalog')`.
- **Global Cart State (`context/CartContext.js`):** Predictable `useReducer` state machine (`HYDRATE_CART`, `ADD_ITEM`, `UPDATE_QUANTITY`, `REMOVE_ITEM`, `CLEAR_CART`) shared across `<Navbar />`, `<AddToCartButton />`, and `/cart` via `createContext` / `useContext` + `localStorage` sync.
- **Complete UI States:** `loading.js` skeletons, `error.js` retry boundaries, `not-found.js` 404 boundaries, and empty-filter/empty-cart fallbacks.
- **Built-In Performance & SEO:** `next/image` (`priority` on LCP hero & top row, lazy loading below the fold, `remotePatterns`), `robots.js`, and `sitemap.js`.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.
# Nextshop
