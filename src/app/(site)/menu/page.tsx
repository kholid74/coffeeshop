import type { Metadata } from "next";
import { MenuCatalog } from "@/components/menu/menu-catalog";
import { CartBar } from "@/components/cart/cart-bar";

export const metadata: Metadata = {
  title: "Menu — Kopi Renjana",
  description:
    "Katalog lengkap Kopi Renjana: kopi, non-kopi, pastry, makanan, dan beans. Harga terbuka.",
};

export default function MenuPage() {
  return (
    <div className="paper-grain">
      <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-10 sm:py-20">
        <header className="mb-10">
          <p className="font-mono text-label uppercase text-ink-soft">Menu</p>
          <h1 className="mt-3 font-display text-display-1">Semuanya, dengan harganya.</h1>
          <p className="mt-5 max-w-prose text-body-lg text-ink-soft">
            Tambahkan yang kamu mau, lalu kirim pesanannya lewat WhatsApp. Tak perlu akun, tak perlu
            aplikasi.
          </p>
        </header>

        <MenuCatalog />
      </div>

      <CartBar />
    </div>
  );
}
