"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { menu, type MenuItem } from "@/data/menu";

const STORAGE_KEY = "renjana-cart-v1";

export type CartLine = { id: string; qty: number };

export type CartItem = { item: MenuItem; qty: number; subtotal: number };

/** Konteks pesan. Sama-sama satu keranjang; yang berbeda hanya cara pesanan diambil. */
export type OrderContext = { kind: "pickup" } | { kind: "dinein"; table: string };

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

type Persisted = { lines: CartLine[]; customerName: string; pickupTime: string };

function readStorage(): Persisted | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Persisted>;
    if (!Array.isArray(parsed.lines)) return null;
    return {
      lines: parsed.lines.filter((l) => typeof l?.id === "string" && typeof l?.qty === "number"),
      customerName: typeof parsed.customerName === "string" ? parsed.customerName : "",
      pickupTime: typeof parsed.pickupTime === "string" ? parsed.pickupTime : "",
    };
  } catch {
    // Storage rusak atau diblokir — keranjang kosong lebih baik daripada halaman mati.
    return null;
  }
}

export function CartProvider({ children, table }: { children: ReactNode; table?: string }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readStorage();
    if (stored) {
      setLines(stored.lines);
      setCustomerName(stored.customerName);
      setPickupTime(stored.pickupTime);
    }
    setHydrated(true);
  }, []);

  // Tulis hanya setelah hidrasi, supaya state kosong awal tak menimpa isi keranjang.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lines, customerName, pickupTime } satisfies Persisted),
      );
    } catch {
      // Mode privat memblokir penulisan — keranjang tetap jalan selama sesi ini.
    }
  }, [lines, customerName, pickupTime, hydrated]);

  const add = useCallback((id: string) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { id, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartState>(() => {
    const items = lines
      .map((line) => {
        const item = menu.find((m) => m.id === line.id);
        return item ? { item, qty: line.qty, subtotal: item.price * line.qty } : null;
      })
      .filter((i): i is CartItem => i !== null);

    return {
      lines,
      items,
      count: items.reduce((sum, i) => sum + i.qty, 0),
      total: items.reduce((sum, i) => sum + i.subtotal, 0),
      context: table ? { kind: "dinein", table } : { kind: "pickup" },
      customerName,
      pickupTime,
      add,
      setQty,
      remove,
      clear,
      setCustomerName,
      setPickupTime,
    };
  }, [lines, table, customerName, pickupTime, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart dipakai di luar CartProvider");
  return ctx;
}
