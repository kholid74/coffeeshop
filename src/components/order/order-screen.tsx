"use client";

import { MenuCatalog } from "@/components/menu/menu-catalog";
import { CartBar } from "@/components/cart/cart-bar";
import { CartProvider } from "@/lib/cart";
import { shop } from "@/data/shop";

/**
 * Layar dine-in. Nomor meja datang dari QR di URL dan hanya perlu diteruskan
 * ke CartProvider — mulai titik itu, keranjang dan template pesannya sama persis
 * dengan yang dipakai /menu.
 */
export function OrderScreen({ table }: { table: string }) {
  return (
    <CartProvider table={table}>
      {/* Chrome halaman meja lebih tinggi dari kaki masthead — offset-nya
          diumumkan di sini supaya filter menu menempel tepat di bawahnya. */}
      <div className="mx-auto w-full max-w-2xl px-6 [--sticky-offset:4.25rem] sm:px-8">
        <header className="sticky top-0 z-40 -mx-6 flex h-[var(--sticky-offset)] items-center border-b border-line bg-paper/95 px-6 sm:-mx-8 sm:px-8">
          <div className="flex w-full items-baseline justify-between gap-4">
            <span className="font-display text-h3">{shop.name}</span>
            <span className="rounded-full border border-line px-3 py-1 font-mono text-label uppercase text-ink-soft">
              Meja {table}
            </span>
          </div>
        </header>

        <div className="py-10">
          <h1 className="font-display text-display-2">Scan, pesan, duduk santai.</h1>
          <p className="mt-4 max-w-prose text-ink-soft">
            Pilih apa yang kamu mau, kirim pesanannya, lalu tunggu di meja. Bayar di kasir setelah
            pesanan datang — tidak perlu bayar di muka.
          </p>

          <MenuCatalog />
        </div>
      </div>

      <CartBar />
    </CartProvider>
  );
}
