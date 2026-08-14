"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { deliveryPlatforms } from "@/data/shop";
import { platformMarks } from "@/components/platform-mark";
import { useCart } from "@/lib/cart";

/**
 * Bar bawah mobile — riset 03 menandainya sebagai titik konversi tertinggi.
 * Tombol delivery tak menautkan ke mana pun karena tokonya belum ada di platform
 * mana pun; sheet demo menyatakan itu terang-terangan, bukan tautan mati.
 */
export function StickyOrderBar() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const cart = useCart();

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  // Keranjang berisi punya barnya sendiri — dua bar bertumpuk di layar kecil
  // adalah cara tercepat kehilangan kepercayaan pemesan.
  if (cart.count > 0) return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper md:hidden">
        <div className="flex items-stretch gap-2 px-4 py-3">
          <Link
            href="/menu"
            className="flex-1 rounded-card bg-accent px-4 py-3 text-center font-medium text-ink transition duration-[120ms] ease-tactile active:scale-[0.97]"
          >
            Pesan via WhatsApp
          </Link>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            className="rounded-card border border-ink px-4 py-3 font-mono text-label uppercase transition duration-[120ms] ease-tactile active:scale-[0.97]"
          >
            Delivery
          </button>
        </div>
      </div>

      {sheetOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pilihan delivery"
          className="fixed inset-0 z-50 flex items-end md:hidden"
        >
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setSheetOpen(false)}
            className="absolute inset-0 bg-scrim/40"
          />
          <div className="relative w-full rounded-t-[16px] border-t border-line bg-paper p-6 pb-8">
            <p className="font-mono text-label uppercase text-ink-soft">Males keluar?</p>
            <h2 className="mt-2 font-display text-h3">Kita anter</h2>

            <ul className="mt-5 flex flex-col gap-3">
              {deliveryPlatforms.map((p) => {
                const Mark = platformMarks[p.name];
                return (
                  <li key={p.name}>
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-card border border-line bg-paper-deep px-4 py-3 transition duration-[120ms] ease-tactile active:scale-[0.97]"
                      >
                        {Mark ? <Mark /> : null}
                        <span className="font-medium">{p.name}</span>
                        <span className="ml-auto font-mono text-label uppercase text-accent-deep">Buka</span>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 rounded-card border border-dashed border-line px-4 py-3 text-ink-soft">
                        {Mark ? <Mark /> : null}
                        <span className="font-medium">{p.name}</span>
                        <span className="ml-auto font-mono text-label uppercase">Demo</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 font-mono text-label uppercase text-ink-soft">
              Belum ada toko di platform mana pun — situs showcase.
            </p>

            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="mt-6 w-full rounded-card border border-ink px-4 py-3 font-medium transition duration-[120ms] ease-tactile active:scale-[0.97]"
            >
              Tutup
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
