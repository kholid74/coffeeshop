/**
 * Cut V60 — "cut" dalam arti koran: ilustrasi garis yang diselipkan di antara
 * teks, dicetak satu tinta.
 *
 * Subjeknya bukan pilihan acak. Hero situs berbunyi "seduh manual & espresso"
 * dan menu memuat V60 Gayo Wine bertag Manual Brew — jadi corong inilah alat
 * yang paling berhak mewakili halaman menu. Kerucut juga bentuk paling geometris
 * di antara kandidatnya (moka pot, ranting ceri), yang berarti paling mungkin
 * digambar benar sebagai path mentah.
 *
 * ARSIRAN SUDAH DICOBA DAN DIBUANG. Rencana awalnya woodcut dengan arsiran
 * silang. Setelah dilihat pada ukuran terpasang (176px), enam garis di dalam
 * corong terbaca sebagai motif pada permukaannya, bukan sebagai bayangan; tiga
 * garis di badan server terbaca sebagai goresan, seperti cacat cetak. Arsiran
 * woodcut butuh skala jauh lebih besar dan gradasi nada yang sungguhan untuk
 * membaca sebagai tone — pada ukuran ini ia cuma menambah kekacauan.
 *
 * Garis bersih juga lebih jujur pada situs ini: LocationMap, mark delivery, dan
 * dinkus semuanya SVG garis tipis. Woodcut akan jadi bahasa visual keempat.
 *
 * currentColor sepenuhnya, jadi ikut warna teks induk dan hidup di roast mode.
 */
export function CutV60({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 172"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Ilustrasi corong V60 di atas server kaca"
      className={className}
    >
      {/* Uap — dua kepul, tanda seduhan baru dituang. */}
      <g strokeWidth="1.3">
        <path d="M50 26c-3-3-3-6 0-9s3-6 0-9" />
        <path d="M70 24c-3-3-3-5.5 0-8.5" />
      </g>

      {/* Corong: bibir elips, dinding kerucut, leher. */}
      <ellipse cx="60" cy="46" rx="37" ry="8.5" />
      <path d="M23 46 56 104" />
      <path d="M97 46 64 104" />
      <path d="M56 104h8" />

      {/* Rusuk spiral di dalam corong. */}
      <g strokeWidth="1.2">
        <path d="M36 52Q48 74 56 92" />
        <path d="M60 55v38" />
        <path d="M84 52Q72 74 64 92" />
      </g>


      {/* Server: bibir dengan cerat kiri, badan, dasar membulat. */}
      <path d="M31 110h58" />
      <path d="M31 110 25 105" />
      <path d="M37 110v37c0 9 10 15 23 15s23-6 23-15v-37" />

      {/* Gagang. */}
      <path d="M83 118c12 2 12 19 0 21" />

      {/* Permukaan kopi di dalam server. */}
      <path d="M41 137c6 3 32 3 38 0" strokeWidth="1.3" />

    </svg>
  );
}
