"use client";

import { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "nextshop_cart_v1";

const initialCartState = {
  items: [],
  isHydrated: false,
};

/**
 * Pure reducer managing all shopping cart transitions predictably
 */
export function cartReducer(state, action) {
  switch (action.type) {
    case "HYDRATE_CART": {
      return {
        items: Array.isArray(action.payload) ? action.payload : [],
        isHydrated: true,
      };
    }

    case "ADD_ITEM": {
      const { product, quantity = 1 } = action.payload;
      const maxStock = Number(product.stock) || 99;
      const existingIndex = state.items.findIndex((i) => i.id === product.id);

      if (existingIndex > -1) {
        const updated = state.items.map((item, idx) =>
          idx === existingIndex
            ? {
                ...item,
                quantity: Math.min(maxStock, item.quantity + quantity),
              }
            : item
        );
        return { ...state, items: updated };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: product.id,
            title: product.title,
            price: Number(product.price),
            thumbnail: product.thumbnail,
            category: product.category,
            brand: product.brand || "NextShop",
            stock: maxStock,
            quantity: Math.min(maxStock, Math.max(1, quantity)),
          },
        ],
      };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== id),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id
            ? { ...item, quantity: Math.min(item.stock || 99, quantity) }
            : item
        ),
      };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };
    }

    case "CLEAR_CART": {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  // Hydrate persisted cart from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      dispatch({ type: "HYDRATE_CART", payload: parsed });
    } catch {
      dispatch({ type: "HYDRATE_CART", payload: [] });
    }
  }, []);

  // Sync cart changes back to localStorage after hydration
  useEffect(() => {
    if (!state.isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota errors
    }
  }, [state.items, state.isHydrated]);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + shipping + tax;

  const value = {
    items: state.items,
    isHydrated: state.isHydrated,
    totalItems,
    subtotal,
    shipping,
    tax,
    grandTotal,
    dispatch,
    addItem: (product, quantity = 1) =>
      dispatch({ type: "ADD_ITEM", payload: { product, quantity } }),
    updateQuantity: (id, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } }),
    removeItem: (id) =>
      dispatch({ type: "REMOVE_ITEM", payload: { id } }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart() must be used inside <CartProvider>");
  }
  return context;
}
