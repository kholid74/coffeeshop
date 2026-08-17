import type { MenuItem } from "@/data/menu";

export type CartLine = { id: string; qty: number };

export type CartItem = { item: MenuItem; qty: number; subtotal: number };

/** Konteks pesan. Sama-sama satu keranjang; yang berbeda hanya cara pesanan diambil. */
export type OrderContext = { kind: "pickup" } | { kind: "dinein"; table: string };
