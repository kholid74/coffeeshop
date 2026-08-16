import type { Metadata } from "next";
import { shop, SITE_URL, TABLE_COUNT } from "@/data/shop";
import { orderUrlFor, qrSvgFor } from "@/lib/qr";
import { PrintButton } from "@/components/qr/print-button";
import "./print.css";

export const metadata: Metadata = {
  title: "QR meja — Kopi Renjana",
  description: "Lembar cetak QR pemesanan per meja.",
  robots: { index: false, follow: false },
};

const tables = Array.from({ length: TABLE_COUNT }, (_, i) => i + 1);

export default async function QrSheetPage() {
  const cards = await Promise.all(
    tables.map(async (table) => ({ table, svg: await qrSvgFor(table), url: orderUrlFor(table) })),
  );

  const isLocal = SITE_URL.includes("localhost");

  return (
    <div className="qr-page mx-auto w-full max-w-5xl px-6 py-12 sm:px-10">
      {/* Instruksi untuk staf — hilang saat dicetak. */}
      <header className="qr-screen-only mb-10">
        <p className="font-mono text-label uppercase text-ink-soft">Perkakas internal</p>
        <h1 className="mt-3 font-display text-display-2">QR meja</h1>
        <p className="mt-4 max-w-prose text-ink-soft">
          Cetak halaman ini, gunting per kartu, tempel di tiap meja. Tiap QR membawa nomor mejanya
          sendiri, jadi pesanan yang masuk sudah tahu harus diantar ke mana.
        </p>

        <div className="mt-5 rounded-card border border-line bg-paper-deep p-4">
          <p className="font-mono text-label uppercase text-ink-soft">Tujuan QR</p>
          <p className="mt-1.5 font-mono text-price break-all">{orderUrlFor(1)}</p>
          {isLocal ? (
            <p className="mt-3 text-rust">
              Masih menunjuk localhost — QR ini hanya jalan di komputer ini. Set{" "}
              <span className="font-mono">NEXT_PUBLIC_SITE_URL</span> ke domain asli sebelum
              mencetak, karena stiker yang sudah tertempel tak bisa diperbaiki dari jauh.
            </p>
          ) : null}
        </div>

        <PrintButton />
      </header>

      <div className="qr-grid grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {cards.map(({ table, svg, url }) => (
          <article
            key={table}
            className="qr-card flex flex-col items-center rounded-card border border-line bg-paper p-5 text-center"
          >
            <p className="font-display text-h3">{shop.name}</p>
            <p className="mt-1 font-mono text-label uppercase text-ink-soft">Scan, pesan, duduk santai</p>

            <div
              className="qr-code mt-4 w-full max-w-[150px]"
              aria-label={`QR pemesanan meja ${table}`}
              dangerouslySetInnerHTML={{ __html: svg }}
            />

            <p className="mt-4 font-display text-display-2 leading-none">{table}</p>
            <p className="font-mono text-label uppercase text-ink-soft">Nomor meja</p>

            <p className="qr-screen-only mt-3 font-mono text-[10px] break-all text-ink-soft/70">{url}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
