"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { menu } from "@/data/menu";
import * as store from "@/lib/cart-store";
import type { CartItem, CartLine, OrderContext } from "@/lib/cart-types";

export type { CartItem, CartLine, OrderContext } from "@/lib/cart-types";

type CartState = {
  lines: CartLine[];
  items: CartItem[];
  count: number;
  total: number;
  context: OrderContext;
  customerName: string;
  pickupTime: string;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  setCustomerName: (value: string) => void;
  setPickupTime: (value: string) => void;
};

const CartContext = createContext<CartState | null>(null);

/**
 * Provider tipis. Isi keranjang hidup di cart-store (di luar React) supaya
 * localStorage terbaca tanpa efek; yang ditambahkan provider hanyalah konteks
 * pesanan — nomor meja datang dari URL, bukan dari storage.
 */
export function CartProvider({ children, table }: { children: ReactNode; table?: string }) {
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  const value = useMemo<CartState>(() => {
    const items = snapshot.lines
      .map((line) => {
        const item = menu.find((m) => m.id === line.id);
        return item ? { item, qty: line.qty, subtotal: item.price * line.qty } : null;
      })
      .filter((i): i is CartItem => i !== null);

    return {
      lines: snapshot.lines,
      items,
      count: items.reduce((sum, i) => sum + i.qty, 0),
      total: items.reduce((sum, i) => sum + i.subtotal, 0),
      context: table ? { kind: "dinein", table } : { kind: "pickup" },
      customerName: snapshot.customerName,
      pickupTime: snapshot.pickupTime,
      add: store.addLine,
      setQty: store.setLineQty,
      remove: store.removeLine,
      clear: store.clearLines,
      setCustomerName: store.setCustomerName,
      setPickupTime: store.setPickupTime,
    };
  }, [snapshot, table]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart dipakai di luar CartProvider");
  return ctx;
}
