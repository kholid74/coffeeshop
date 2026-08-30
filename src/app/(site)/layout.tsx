import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DeliveryBand } from "@/components/delivery-band";
import { StickyOrderBar } from "@/components/sticky-order-bar";
import { CartProvider } from "@/lib/cart";

/**
 * Chrome situs publik. /order sengaja di luar grup ini — halaman QR meja
 * tak boleh punya nav dan bar bawah yang mengajak pergi, dan keranjangnya
 * dipasang dengan nomor meja dari URL.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <CartProvider>
      <SiteHeader />
      {/* Elemen sticky di dalam halaman menempel di bawah kaki masthead. */}
      <main className="flex-1 [--sticky-offset:var(--nav-h)]">{children}</main>
      <DeliveryBand />
      <SiteFooter />
      <StickyOrderBar />
    </CartProvider>
  );
}
