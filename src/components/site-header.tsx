import Link from "next/link";
import { shop } from "@/data/shop";

const navItems = [
  { label: "Menu", href: "/menu" },
  { label: "Bisa Kerja", href: "/#kerja" },
  { label: "Lokasi & Jam", href: "/#lokasi" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-none">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
        <Link href="/" className="font-display text-h3 leading-none">
          {shop.name}
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-label uppercase text-ink-soft transition-colors duration-[120ms] ease-tactile hover:text-accent-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/menu"
          className="hidden rounded-card bg-accent px-5 py-2.5 font-medium text-ink shadow-card transition duration-[120ms] ease-tactile hover:bg-accent-deep hover:text-paper active:scale-[0.97] md:inline-block"
        >
          Pesan Sekarang
        </Link>

        <Link
          href="/menu"
          className="font-mono text-label uppercase text-accent-deep underline decoration-line underline-offset-4 md:hidden"
        >
          Menu
        </Link>
      </div>
    </header>
  );
}
