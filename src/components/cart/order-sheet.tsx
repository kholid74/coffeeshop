"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/order-message";
import { formatRupiah } from "@/lib/format";

export function OrderSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const cart = useCart();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  if (!open) return null;

  const message = buildOrderMessage({
    items: cart.items,
    total: cart.total,
    context: cart.context,
    customerName: cart.customerName,
    pickupTime: cart.pickupTime,
  });
  const waUrl = buildWhatsAppUrl(message);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Pesanan kamu" className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      <button type="button" aria-label="Tutup" onClick={onClose} className="absolute inset-0 bg-scrim/50" />

      <div className="relative flex max-h-[92vh] w-full flex-col overflow-y-auto rounded-t-[16px] border-t border-line bg-paper p-6 sm:max-w-lg sm:rounded-card sm:border">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-label uppercase text-ink-soft">
              {cart.context.kind === "dinein" ? `Meja ${cart.context.table}` : "Pickup"}
            </p>
            <h2 className="mt-1 font-display text-h3">Pesanan kamu</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-label uppercase text-ink-soft underline underline-offset-4"
          >
            Tutup
          </button>
        </div>

        {cart.items.length === 0 ? (
          <p className="mt-6 text-ink-soft">Belum ada yang dipilih.</p>
        ) : (
          <>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {cart.items.map(({ item, qty, subtotal }) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{item.name}</span>
                    <span className="font-mono text-price text-ink-soft">{formatRupiah(subtotal)}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Kurangi ${item.name}`}
                      onClick={() => cart.setQty(item.id, qty - 1)}
                      className="h-8 w-8 rounded-card border border-line font-mono transition duration-[120ms] ease-tactile active:scale-[0.97]"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-mono text-price">{qty}</span>
                    <button
                      type="button"
                      aria-label={`Tambah ${item.name}`}
                      onClick={() => cart.add(item.id)}
                      className="h-8 w-8 rounded-card border border-line font-mono transition duration-[120ms] ease-tactile active:scale-[0.97]"
                    >
                      +
                    </button>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-mono text-label uppercase text-ink-soft">Total</span>
              <span className="font-mono text-price">{formatRupiah(cart.total)}</span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-mono text-label uppercase text-ink-soft">Nama</span>
                <input
                  value={cart.customerName}
                  onChange={(e) => cart.setCustomerName(e.target.value)}
                  placeholder="Buat dipanggil barista"
                  className="rounded-card border border-line bg-paper-deep px-3 py-2.5 outline-none focus:border-accent"
                />
              </label>

              {cart.context.kind === "pickup" ? (
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-label uppercase text-ink-soft">Jam pickup</span>
                  <input
                    type="time"
                    value={cart.pickupTime}
                    onChange={(e) => cart.setPickupTime(e.target.value)}
                    className="rounded-card border border-line bg-paper-deep px-3 py-2.5 outline-none focus:border-accent"
                  />
                </label>
              ) : null}
            </div>

            {/* Yang akan terkirim, apa adanya. Tak ada yang disembunyikan di balik tombol. */}
            <p className="mt-6 font-mono text-label uppercase text-ink-soft">Pesan yang dikirim</p>
            <pre className="mt-2 overflow-x-auto rounded-card border border-line bg-paper-deep p-4 font-mono text-price whitespace-pre-wrap">
              {message}
            </pre>

            <div className="mt-5 flex flex-col gap-3">
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-card bg-accent px-6 py-3 text-center font-medium text-ink transition duration-[120ms] ease-tactile active:scale-[0.97]"
                >
                  Kirim via WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={copy}
                  className="rounded-card bg-accent px-6 py-3 font-medium text-ink transition duration-[120ms] ease-tactile active:scale-[0.97]"
                >
                  {copied ? "Tersalin ✓" : "Salin pesan"}
                </button>
              )}

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={cart.clear}
                  className="font-mono text-label uppercase text-ink-soft underline underline-offset-4"
                >
                  Kosongkan
                </button>
                {waUrl ? (
                  <button
                    type="button"
                    onClick={copy}
                    className="font-mono text-label uppercase text-ink-soft underline underline-offset-4"
                  >
                    {copied ? "Tersalin ✓" : "Salin pesan"}
                  </button>
                ) : null}
              </div>

              {!waUrl ? (
                <p className="text-[11px] leading-relaxed text-ink-soft/70">
                  Nomor WhatsApp belum aktif — situs showcase. Isi{" "}
                  <span className="font-mono">WHATSAPP_NUMBER</span> di{" "}
                  <span className="font-mono">src/data/shop.ts</span> dan tombol ini langsung mengirim
                  pesan di atas ke nomor itu.
                </p>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
