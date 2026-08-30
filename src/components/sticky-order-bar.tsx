"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

/**
 * Bar bawah mobile — riset 03 menandainya sebagai titik konversi tertinggi.
 *
 * Tombol Delivery dulu membuka sheet berisi ketiga platform. Sejak platform itu
 * punya sectionnya sendiri di atas footer, sheet-nya cuma salinan kedua yang
 * harus ikut diperbarui tiap kali daftarnya berubah — jadi tombolnya sekarang
 * menunjuk ke section itu.
 */
export function StickyOrderBar() {
  const cart = useCart();

  // Keranjang berisi punya barnya sendiri — dua bar bertumpuk di layar kecil
  // adalah cara tercepat kehilangan kepercayaan pemesan.
  if (cart.count > 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper md:hidden">
      <div className="flex items-stretch gap-2 px-4 py-3">
        <Link
          href="/menu"
          className="flex-1 rounded-card bg-accent px-4 py-3 text-center font-medium text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
        >
          Pesan via WhatsApp
        </Link>
        <a
          href="#delivery"
          className="flex items-center rounded-card border border-ink px-4 py-3 font-mono text-label uppercase transition duration-[120ms] ease-tactile active:scale-[0.97]"
        >
          Delivery
        </a>
      </div>
    </div>
  );
}
