"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home", exact: true },
  { href: "/shop", label: "All Products", exact: true },
  { href: "/shop/electronics", label: "Electronics", exact: false },
  { href: "/shop/fashion", label: "Fashion", exact: false },
  { href: "/shop/home-beauty", label: "Home & Beauty", exact: false },
];

function ActiveDesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden md:flex items-center gap-1 h-full">
      {NAV_LINKS.map((link) => {
        const isActive = link.exact
          ? pathname === link.href
          : pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className="nav-link h-full inline-flex items-center px-3 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function FallbackDesktopNav() {
  return (
    <nav aria-label="Primary" className="hidden md:flex items-center gap-1 h-full">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="nav-link h-full inline-flex items-center px-3 text-sm text-slate-600 dark:text-slate-300"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function CartBadgeLink() {
  const pathname = usePathname();
  const { totalItems, isHydrated } = useCart();

  return (
    <Link
      href="/cart"
      aria-current={pathname === "/cart" ? "page" : undefined}
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
    >
      <span>Cart</span>
      <span
        aria-live="polite"
        className="font-mono text-xs px-2 py-0.5 rounded-full bg-blue-600 text-white"
      >
        {isHydrated ? totalItems : 0}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { totalItems, isHydrated } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight shrink-0">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-blue-600 text-white grid place-items-center font-mono text-sm"
          >
            NS
          </span>
          <span>NextShop</span>
        </Link>

        <Suspense fallback={<FallbackDesktopNav />}>
          <ActiveDesktopNav />
        </Suspense>

        <div className="flex items-center gap-2.5">
          <Link
            href="/shop"
            className="md:hidden px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-800"
          >
            Catalog
          </Link>

          <Suspense
            fallback={
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold"
              >
                <span>Cart</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-blue-600 text-white">
                  {isHydrated ? totalItems : 0}
                </span>
              </Link>
            }
          >
            <CartBadgeLink />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
