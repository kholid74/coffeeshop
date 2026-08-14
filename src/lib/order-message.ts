import { formatRupiah } from "@/lib/format";
import { shop, WHATSAPP_NUMBER } from "@/data/shop";
import type { CartItem, OrderContext } from "@/lib/cart";

type BuildArgs = {
  items: CartItem[];
  total: number;
  context: OrderContext;
  customerName: string;
  pickupTime: string;
};

/**
 * Template pesan riset 05. Sengaja plain text: yang dibaca barista di layar HP,
 * bukan payload API. Bagian yang belum diisi ditulis sebagai [tanda kurung siku]
 * supaya jelas bagi pengirim maupun penerima.
 */
export function buildOrderMessage({
  items,
  total,
  context,
  customerName,
  pickupTime,
}: BuildArgs): string {
  const lines = items.map(
    (i) => `• ${i.qty}x ${i.item.name} — ${formatRupiah(i.subtotal)}`,
  );

  const head =
    context.kind === "dinein"
      ? `Halo ${shop.name}! Pesan dari meja ${context.table} ☕`
      : `Halo ${shop.name}! Mau pesan 🛵`;

  const meta =
    context.kind === "dinein"
      ? [`Jenis: Dine-in`, `Meja: ${context.table}`]
      : [`Jenis: Pickup`, `Jam pickup: ${pickupTime || "[isi jam]"}`];

  return [
    head,
    "",
    ...lines,
    "",
    ...meta,
    `Nama: ${customerName || "[isi nama]"}`,
    "",
    `Total: ${formatRupiah(total)}`,
  ].join("\n");
}

/** Kosong selama nomor WA belum diisi — pemanggil memakai ini untuk pilih mode demo. */
export function buildWhatsAppUrl(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
