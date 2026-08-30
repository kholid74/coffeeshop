/**
 * Mark platform delivery — digambar ulang secara sederhana, satu tinta.
 *
 * Ini bukan aset logo resmi. Kopi Renjana fiktif, jadi menempelkan artwork asli
 * akan menyiratkan kemitraan yang tidak ada. Karena nama platformnya tercetak
 * tepat di bawah mark, mark tak perlu memikul beban pengenalan merek — tugasnya
 * cuma satu: terbaca sebagai "diantar", dan terlihat sekeluarga.
 *
 * Digambar sepenuh kotak 24, tanpa bingkai. Versi sebelumnya memakai bingkai
 * kotak membulat, dan bingkai itu memakan sepertiga ruang — motornya jadi
 * gumpalan dan tasnya terbaca sebagai tong sampah pada 40px.
 *
 * Kalau situs ini dipakai toko sungguhan: ganti isi <svg> di bawah dengan path
 * dari SVG resmi masing-masing platform. Bentuk komponennya tak perlu berubah.
 *
 * Semua path memakai currentColor supaya mark ikut warna teks induknya — itu
 * yang menjaganya tetap selaras dengan palet, di terang maupun roast mode.
 */
type MarkProps = { className?: string };

/** Ukuran tidak dikunci di sini: pemanggil yang menentukan lewat className. */
function Frame({ className, children }: MarkProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export function GoFoodMark({ className = "" }: MarkProps) {
  return (
    <Frame className={className}>
      {/* Motor — yang mengantar, bukan yang memasak.
          Roda sengaja kecil: pada 40px, roda besar menelan bodinya dan
          siluetnya berubah jadi traktor. */}
      <circle cx="6" cy="17" r="2.8" />
      <circle cx="18" cy="17" r="2.8" />
      <path d="M8.8 17h6.4" />
      <path d="M15.2 17 12 9.6H9.4" />
      <path d="M18 14.2V9.2h-2.6" />
    </Frame>
  );
}

export function GrabFoodMark({ className = "" }: MarkProps) {
  return (
    <Frame className={className}>
      {/* Rute dari toko ke pin tujuan.
          Kurva melipat khas Grab sempat dicoba, tapi pada 40px ia terbaca
          sebagai simbol "@" — dan nama platformnya sudah tercetak di bawah,
          jadi mark ini lebih berguna menerangkan "diantar" daripada mengeja
          merek yang tak bisa dikenali. */}
      <path d="M5.5 19.6c0-3.4 2.5-5.2 5.8-5.2s5.8-1.8 5.8-5.2" />
      <circle cx="17.1" cy="6.9" r="2.3" />
      <circle cx="5.5" cy="19.6" r="1.1" />
    </Frame>
  );
}

export function ShopeeFoodMark({ className = "" }: MarkProps) {
  return (
    <Frame className={className}>
      {/* Tas belanja bergagang. */}
      <path d="M5 8.6h14l-1 10.1a1.4 1.4 0 0 1-1.4 1.3H7.4A1.4 1.4 0 0 1 6 18.7L5 8.6Z" />
      <path d="M9.2 8.6a2.8 2.8 0 0 1 5.6 0" />
    </Frame>
  );
}

export const platformMarks: Record<string, (props: MarkProps) => React.ReactElement> = {
  GoFood: GoFoodMark,
  GrabFood: GrabFoodMark,
  ShopeeFood: ShopeeFoodMark,
};
