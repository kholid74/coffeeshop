import type { Metadata } from "next";
import Link from "next/link";
import { OrderScreen } from "@/components/order/order-screen";
import { shop } from "@/data/shop";

export const metadata: Metadata = {
  title: "Pesan dari meja — Kopi Renjana",
  description: "Halaman pesan dine-in. Scan QR di meja, pilih menu, kirim ke barista.",
  robots: { index: false, follow: false },
};

/** Nomor meja hanya boleh angka — sisanya diperlakukan sebagai QR yang tak terbaca. */
function parseTable(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  return /^\d{1,3}$/.test(raw) ? raw : null;
}

export default async function OrderPage({ searchParams }: PageProps<"/order">) {
  const table = parseTable((await searchParams).table);

  return (
    // Roast mode hidup di sini saja: layar HP di meja, sore hari.
    <div className="theme-roast flex-1 bg-paper text-ink">
      {table ? (
        <OrderScreen table={table} />
      ) : (
        <div className="mx-auto w-full max-w-md px-6 py-24">
          <p className="font-mono text-label uppercase text-ink-soft">{shop.name}</p>
          <h1 className="mt-3 font-display text-display-2">Mejanya belum kebaca.</h1>
          <p className="mt-4 text-ink-soft">
            Halaman ini terbuka lewat QR yang ditempel di tiap meja, dan QR itu yang membawa nomor
            mejanya. Coba scan ulang, atau panggil barista kalau stikernya sudah rusak.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/order?table=12"
              className="rounded-card bg-accent px-6 py-3 text-center font-medium text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
            >
              Coba sebagai meja 12
            </Link>
            <Link
              href="/menu"
              className="rounded-card border border-coffee text-coffee px-6 py-3 text-center font-medium transition duration-[120ms] ease-tactile active:scale-[0.97]"
            >
              Lihat menu buat pickup
            </Link>
          </div>

          <p className="mt-6 text-[11px] leading-relaxed text-ink-soft/70">
            Tombol pertama ada karena situs ini showcase — di toko sungguhan, nomor meja hanya datang
            dari QR.
          </p>
        </div>
      )}
    </div>
  );
}
