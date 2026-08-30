/**
 * Cut kaset untuk bagian playlist.
 *
 * Playlist-nya kurasi tangan dengan catatan tulisan sendiri — itu mixtape, bukan
 * algoritma. Kaset menyebut hal itu tanpa perlu satu kata pun. Bentuknya juga
 * hampir seluruhnya persegi dan lingkaran, yang berarti risiko gambarnya rendah;
 * pelajaran dari cut V60 adalah memilih subjek yang geometrinya memaafkan.
 *
 * Tanpa arsiran, sesuai temuan di cut V60: pada ukuran terpasang, arsiran
 * terbaca sebagai motif atau goresan, bukan bayangan. Garis bersih juga yang
 * dipakai LocationMap, mark delivery, dinkus, dan cut V60.
 */
export function CutCassette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 104"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Ilustrasi kaset pita"
      className={className}
    >
      {/* Cangkang. */}
      <rect x="3" y="3" width="154" height="98" rx="7" />

      {/* Label tempel, dengan dua garis tulisan tangan. */}
      <rect x="16" y="14" width="128" height="34" rx="3" />
      <path d="M26 26h72" strokeWidth="1.3" />
      <path d="M26 36h44" strokeWidth="1.3" />

      {/* Jendela pita: dua reel dan gulungan di antaranya. */}
      <rect x="34" y="56" width="92" height="30" rx="4" />
      <circle cx="56" cy="71" r="9" />
      <circle cx="104" cy="71" r="9" />
      <circle cx="56" cy="71" r="3" />
      <circle cx="104" cy="71" r="3" />
      {/* Pita yang terbentang antara kedua reel. */}
      <path d="M65 66h30" strokeWidth="1.3" />

      {/* Lubang penggerak bawah + sekrup sudut. */}
      <path d="M62 94h36" strokeWidth="1.3" />
      <circle cx="13" cy="92" r="1.6" strokeWidth="1.3" />
      <circle cx="147" cy="92" r="1.6" strokeWidth="1.3" />
    </svg>
  );
}
