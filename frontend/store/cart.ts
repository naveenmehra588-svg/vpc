"use client";
import { create } from "zustand";
export type CartItem = { slug: string; name: string; price: number; quantity: number; image?: string };
type CartState = { items: CartItem[]; addItem: (item: Omit<CartItem, "quantity">) => void; removeItem: (slug: string) => void; clear: () => void; total: () => number };
export const useCart = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: state.items.some((existing) => existing.slug === item.slug) ? state.items.map((existing) => existing.slug === item.slug ? { ...existing, quantity: existing.quantity + 1 } : existing) : [...state.items, { ...item, quantity: 1 }] })),
  removeItem: (slug) => set((state) => ({ items: state.items.filter((item) => item.slug !== slug) })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}));
