"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatUSD } from "@/lib/format";

export default function CartView() {
  const {
    items,
    isHydrated,
    totalItems,
    subtotal,
    shipping,
    tax,
    grandTotal,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [orderReceipt, setOrderReceipt] = useState(null);

  if (!isHydrated) {
    return (
      <div className="py-16 text-center text-sm text-slate-500" aria-busy="true">
        Loading your shopping cart...
      </div>
    );
  }

  if (orderReceipt) {
    return (
      <div
        role="status"
        className="max-w-xl mx-auto border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 rounded-3xl p-8 text-center space-y-4"
      >
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
          Order Confirmed · {orderReceipt.orderId}
        </span>
        <h1 className="text-2xl font-extrabold">Thank you, {orderReceipt.customerName}!</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Your demo order of <strong>{orderReceipt.itemCount}</strong> item(s) totaling{" "}
          <strong className="font-mono">{formatUSD(orderReceipt.totalPaid)}</strong> has been placed.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/shop"
            className="min-h-12 inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            Continue Shopping →
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-3xl p-10 text-center space-y-4">
        <h1 className="text-2xl font-extrabold">Your cart is empty</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Add products from any department to see <code>useReducer</code> and{" "}
          <code>useContext</code> state sync across the storefront.
        </p>
        <Link
          href="/shop"
          className="min-h-12 inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
        >
          Explore Products →
        </Link>
      </div>
    );
  }

  const handleCheckout = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const customerName = formData.get("fullName")?.toString().trim() || "Valued Customer";
    const snapshot = {
      orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName,
      itemCount: totalItems,
      totalPaid: grandTotal,
    };
    clearCart();
    setOrderReceipt(snapshot);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Shopping Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Cart Line Items */}
        <ul className="lg:col-span-7 space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-4 flex flex-wrap sm:flex-nowrap items-center gap-4"
            >
              <Link
                href={`/products/${item.id}`}
                className="relative w-20 h-20 shrink-0 rounded-xl bg-slate-50 dark:bg-slate-800 overflow-hidden"
              >
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="80px"
                  className="object-contain p-2"
                />
              </Link>

              <div className="flex-1 min-w-[160px] space-y-1">
                <Link
                  href={`/products/${item.id}`}
                  className="font-bold text-sm sm:text-base hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {item.title}
                </Link>
                <p className="text-xs text-slate-500">
                  {formatUSD(item.price)} each · {item.brand}
                </p>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <div className="inline-flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${item.title}`}
                    className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-7 text-center font-mono text-sm font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label={`Increase quantity of ${item.title}`}
                    className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <span className="w-20 text-right font-mono font-bold text-sm">
                  {formatUSD(item.price * item.quantity)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Order Summary & Accessible Checkout Form */}
        <section
          aria-labelledby="checkout-heading"
          className="lg:col-span-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-6 space-y-6"
        >
          <h2 id="checkout-heading" className="text-lg font-bold">
            Order Summary &amp; Checkout
          </h2>

          <dl className="space-y-2.5 text-sm border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex justify-between">
              <dt className="text-slate-500">Subtotal</dt>
              <dd className="font-mono font-medium">{formatUSD(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Shipping (Free over $100)</dt>
              <dd className="font-mono font-medium">
                {shipping === 0 ? "Free" : formatUSD(shipping)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Estimated Tax (8%)</dt>
              <dd className="font-mono font-medium">{formatUSD(tax)}</dd>
            </div>
            <div className="flex justify-between text-base font-extrabold pt-2 border-t border-slate-100 dark:border-slate-800">
              <dt>Total</dt>
              <dd className="font-mono">{formatUSD(grandTotal)}</dd>
            </div>
          </dl>

          <form
            onSubmit={handleCheckout}
            aria-labelledby="checkout-heading"
            className="space-y-4"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="full-name" className="text-xs font-semibold">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id="full-name"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                className="min-h-12 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="checkout-email" className="text-xs font-semibold">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                inputMode="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                className="min-h-12 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="shipping-address" className="text-xs font-semibold">
                Shipping address <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="shipping-address"
                name="address"
                rows={3}
                required
                autoComplete="street-address"
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="postal-code" className="text-xs font-semibold">
                Postal or ZIP code (optional)
              </label>
              <input
                id="postal-code"
                name="postalCode"
                type="text"
                autoComplete="postal-code"
                enterKeyHint="done"
                className="min-h-12 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </div>

            <button
              type="submit"
              className="min-h-12 w-full px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Place Demo Order — {formatUSD(grandTotal)}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
