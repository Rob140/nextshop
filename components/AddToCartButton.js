"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product, fullWidth = false }) {
  const { items, addItem, updateQuantity } = useCart();
  const cartEntry = items.find((item) => item.id === product.id);
  const outOfStock = Number(product.stock) <= 0;

  if (outOfStock) {
    return (
      <button
        type="button"
        disabled
        className={`min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold opacity-50 cursor-not-allowed ${
          fullWidth ? "w-full" : ""
        }`}
      >
        Out of Stock
      </button>
    );
  }

  if (cartEntry) {
    return (
      <div
        className={`inline-flex items-center justify-between gap-2 min-h-11 px-2 py-1 rounded-xl border border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 ${
          fullWidth ? "w-full" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => updateQuantity(product.id, cartEntry.quantity - 1)}
          aria-label={`Decrease quantity of ${product.title}`}
          className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          −
        </button>
        <span className="font-mono text-sm font-bold px-2" aria-live="polite">
          {cartEntry.quantity} in cart
        </span>
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          aria-label={`Increase quantity of ${product.title}`}
          className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 cursor-pointer"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => addItem(product, 1)}
      className={`min-h-11 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer ${
        fullWidth ? "w-full" : ""
      }`}
    >
      + Add to Cart
    </button>
  );
}
