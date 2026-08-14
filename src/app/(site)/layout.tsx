import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyOrderBar } from "@/components/sticky-order-bar";

/**
 * Chrome situs publik. /order sengaja di luar grup ini — halaman QR meja
 * tak boleh punya nav dan bar bawah yang mengajak pergi.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <StickyOrderBar />
    </>
  );
}
