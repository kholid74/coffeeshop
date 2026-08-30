"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatRupiah } from "@/lib/format";
import { OrderSheet } from "@/components/cart/order-sheet";

/**
 * Ringkasan keranjang yang menempel di bawah. Muncul hanya kalau ada isinya —
 * halaman menu yang belum disentuh tak perlu bar tambahan.
 */
export function CartBar() {
  const cart = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      {cart.count > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper px-4 py-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:rounded-card sm:border sm:shadow-lift">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex w-full items-center gap-4 rounded-card bg-accent px-5 py-3 text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
          >
            <span className="font-mono text-label uppercase">
              {cart.count} item
              {cart.context.kind === "dinein" ? ` · meja ${cart.context.table}` : ""}
            </span>
            <span className="ml-auto font-mono text-price">{formatRupiah(cart.total)}</span>
            <span className="font-medium">Lihat pesanan</span>
          </button>
        </div>
      ) : null}

      <OrderSheet open={open} onClose={() => setOpen(false)} />
    </>
  );
}
