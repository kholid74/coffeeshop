import type { MetadataRoute } from "next";
import { shop } from "@/data/shop";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${shop.name} — ${shop.tagline}`,
    short_name: shop.name,
    description: shop.subTagline,
    lang: "id",
    // Dibuka dari QR meja, jadi yang dipasang ke home screen harus mendarat
    // di halaman pesan — bukan di beranda pemasaran.
    start_url: "/order",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    // Chrome mewarnai bilah status dengan ini; roast agar menyatu dengan /order.
    theme_color: "#221914",
    background_color: "#F5EFE5",
    categories: ["food", "shopping"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Menu", url: "/menu" },
      { name: "Lokasi & jam", url: "/#lokasi" },
    ],
  };
}
