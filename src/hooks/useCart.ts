"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Cart, CartItem, Product } from "@/types";

type CartStore = {
  cart: Cart;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  increase: (productId: number) => void;
  decrease: (productId: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: {},

      addItem: (product) => {
        set((state) => {
          const existing = state.cart[product.id];
          return {
            cart: {
              ...state.cart,
              [product.id]: {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                qty: (existing?.qty ?? 0) + 1,
              } satisfies CartItem,
            },
          };
        });
      },

      removeItem: (productId) => {
        set((state) => {
          const next = { ...state.cart };
          delete next[productId];
          return { cart: next };
        });
      },

      increase: (productId) => {
        set((state) => {
          const item = state.cart[productId];
          if (!item) return state;
          return {
            cart: {
              ...state.cart,
              [productId]: { ...item, qty: item.qty + 1 },
            },
          };
        });
      },

      decrease: (productId) => {
        set((state) => {
          const item = state.cart[productId];
          if (!item) return state;
          if (item.qty <= 1) {
            const next = { ...state.cart };
            delete next[productId];
            return { cart: next };
          }
          return {
            cart: {
              ...state.cart,
              [productId]: { ...item, qty: item.qty - 1 },
            },
          };
        });
      },

      clearCart: () => set({ cart: {} }),

      totalItems: () => {
        return Object.values(get().cart).reduce((sum, i) => sum + i.qty, 0);
      },

      totalPrice: () => {
        return Object.values(get().cart).reduce(
          (sum, i) => sum + i.price * i.qty,
          0
        );
      },
    }),
    {
      name: "betapid-cart",
    }
  )
);
