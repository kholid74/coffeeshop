import Link from "next/link";
import { schedule, shop } from "@/data/shop";

/**
 * Masthead, bukan nav SaaS. Bentuk wordmark-kiri + link-tengah + tombol-kanan
 * terbaca sama di situs apa pun — ia tak memberi tahu kamu sedang di mana.
 * Susunan koran memberi tahu: nama besar di tengah dengan dateline mengapitnya,
 * lalu satu baris tautan di bawah rule. Sesuai riset 04, "majalah kopi
 * independen, bukan toko online".
 *
 * Masthead menggulir pergi; baris tautan menempel. Riset 03 menuntut jalan
 * memesan selalu dalam jangkauan, tapi menempelkan masthead dua baris memakan
 * seperlima layar mobile. Baris tautan saja cukup, dan itu yang membawa CTA.
 */
const navItems = [
  { label: "Menu", href: "/menu" },
  { label: "Bisa Kerja", href: "/#kerja" },
  { label: "Suasana", href: "/#suasana" },
  { label: "Lokasi & Jam", href: "/#lokasi" },
];

export function SiteHeader() {
  const today = schedule[0];

  return (
    <>
      <header className="bg-paper">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          {/* Dateline kiri · wordmark tengah · jam kanan.
              Di mobile dateline & jam disembunyikan — wordmark berdiri sendiri. */}
          <div className="flex items-baseline justify-between gap-4 pt-6 pb-4">
            <p className="hidden flex-1 font-mono text-label uppercase text-ink-soft sm:block">
              Bandung
            </p>

            {/* Satu-satunya elemen yang memakai misregistrasi. Plat aksen meleset
                1.5px dari plat tinta — cetak dua warna yang platnya tak presisi.
                Dipakai di sini saja: kalau menyebar, ia berhenti terbaca sebagai
                cetakan dan mulai terbaca sebagai bug rendering. */}
            <Link
              href="/"
              className="misregister font-display text-display-2 leading-none tracking-tight"
            >
              {shop.name}
            </Link>

            <p className="hidden flex-1 text-right font-mono text-label uppercase text-ink-soft sm:block">
              Hari ini {today.open}–{today.close}
            </p>
          </div>
        </div>
      </header>

      {/* Kaki masthead — menempel di atas saat menggulir.
          Rule ganda di atasnya adalah aturan nameplate: di koran, garis tebal-tipis
          itu yang memisahkan nama terbitan dari isinya. Hairline biasa tak
          mengklaim otoritas apa pun. */}
      <div className="rule-double sticky top-0 z-40 h-[var(--nav-h)] border-b border-line bg-paper">
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex h-full w-full max-w-6xl items-center gap-x-6 overflow-x-auto px-6 sm:justify-center sm:px-10"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-label whitespace-nowrap uppercase text-ink-soft transition-colors duration-[120ms] ease-tactile hover:text-accent-deep"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/menu"
            className="font-mono text-label whitespace-nowrap uppercase text-accent-deep underline decoration-line underline-offset-4 transition-colors duration-[120ms] ease-tactile hover:decoration-accent"
          >
            Pesan
          </Link>
        </nav>
      </div>
    </>
  );
}
