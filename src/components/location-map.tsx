/**
 * Peta gambar tangan, bukan embed Google.
 * Alasannya dua: alamatnya fiktif (pin di peta asli akan menunjuk rumah orang),
 * dan kotak abu-abu Google merusak palet cream yang dijaga di seluruh situs.
 * Patokan dipilih seperti orang Indonesia memberi arah: apotek, sekolah, taman.
 */
export function LocationMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 440"
      role="img"
      aria-labelledby="peta-judul peta-desk"
      className={className}
    >
      <title id="peta-judul">Peta lokasi Kopi Renjana</title>
      <desc id="peta-desk">
        Kopi Renjana berada di Jl. Cimanuk, di gang kecil tepat setelah apotek, seberang Taman
        Pramuka. Parkir motor dan mobil ada di halaman depan.
      </desc>

      <rect width="640" height="440" fill="var(--color-paper-deep)" />

      {/* Blok bangunan */}
      <g fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth="1.5">
        <rect x="40" y="60" width="170" height="150" rx="4" />
        <rect x="40" y="300" width="180" height="110" rx="4" />
        <rect x="300" y="300" width="260" height="110" rx="4" />
        <rect x="520" y="60" width="100" height="120" rx="4" />
      </g>

      {/* Taman — satu-satunya pemakaian Sage di halaman ini */}
      <rect
        x="300"
        y="60"
        width="190"
        height="120"
        rx="4"
        fill="var(--color-sage)"
        opacity="0.18"
        stroke="var(--color-sage)"
        strokeWidth="1.5"
      />

      {/* Jalan besar */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M -10 252 C 120 244, 260 264, 400 248 S 560 232, 650 240"
          stroke="var(--color-line)"
          strokeWidth="26"
        />
        <path
          d="M -10 252 C 120 244, 260 264, 400 248 S 560 232, 650 240"
          stroke="var(--color-paper)"
          strokeWidth="20"
        />
        <path
          d="M -10 252 C 120 244, 260 264, 400 248 S 560 232, 650 240"
          stroke="var(--color-line)"
          strokeWidth="1.5"
          strokeDasharray="10 12"
        />

        <path
          d="M 252 -10 C 258 120, 244 300, 256 450"
          stroke="var(--color-line)"
          strokeWidth="22"
        />
        <path
          d="M 252 -10 C 258 120, 244 300, 256 450"
          stroke="var(--color-paper)"
          strokeWidth="16"
        />

        {/* Gang menuju toko */}
        <path d="M 398 249 L 396 196" stroke="var(--color-line)" strokeWidth="10" />
        <path d="M 398 249 L 396 196" stroke="var(--color-paper)" strokeWidth="6" />
      </g>

      {/* Bangunan toko */}
      <rect
        x="360"
        y="152"
        width="76"
        height="46"
        rx="4"
        fill="var(--color-accent)"
        opacity="0.16"
        stroke="var(--color-accent-deep)"
        strokeWidth="1.5"
      />

      {/* Pin */}
      <g>
        <path d="M 398 152 L 398 128" stroke="var(--color-accent-deep)" strokeWidth="2" />
        <circle cx="398" cy="120" r="9" fill="var(--color-accent)" stroke="var(--color-paper)" strokeWidth="2.5" />
      </g>

      {/* Parkir */}
      <g>
        <rect
          x="322"
          y="160"
          width="30"
          height="30"
          rx="4"
          fill="var(--color-paper)"
          stroke="var(--color-ink-soft)"
          strokeWidth="1.5"
        />
        <text
          x="337"
          y="181"
          textAnchor="middle"
          fill="var(--color-ink)"
          fontFamily="var(--font-mono)"
          fontSize="16"
        >
          P
        </text>
      </g>

      <g
        fill="var(--color-ink-soft)"
        fontFamily="var(--font-mono)"
        fontSize="11"
        letterSpacing="1.4"
      >
        <text x="52" y="240">JL. CIMANUK</text>
        <text x="470" y="232">JL. CIMANUK</text>
        <text transform="rotate(-90 236 404)" x="236" y="404">
          JL. TAMAN PRAMUKA
        </text>
        <text x="60" y="88">SD NEGERI 3</text>
        <text x="60" y="328">APOTEK · INDOMARET</text>
        <text x="320" y="328">RUKO — ATM, FOTOKOPI</text>
        <text x="538" y="88">POM BENSIN</text>
        <text x="318" y="86" fill="var(--color-sage)">
          TAMAN PRAMUKA
        </text>
      </g>

      <text
        x="398"
        y="107"
        textAnchor="middle"
        fill="var(--color-accent-deep)"
        fontFamily="var(--font-mono)"
        fontSize="12"
        letterSpacing="1.4"
      >
        KOPI RENJANA
      </text>

      {/* Arah utara & skala */}
      <g stroke="var(--color-ink-soft)" strokeWidth="1.5" fill="var(--color-ink-soft)">
        <path d="M 596 396 L 596 366" strokeLinecap="round" />
        <path d="M 590 374 L 596 364 L 602 374" fill="none" strokeLinecap="round" />
        <text x="596" y="416" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" stroke="none">
          U
        </text>
      </g>
      <g stroke="var(--color-ink-soft)" strokeWidth="1.5">
        <path d="M 44 420 L 104 420" strokeLinecap="round" />
        <path d="M 44 415 L 44 425" />
        <path d="M 104 415 L 104 425" />
      </g>
      <text x="112" y="424" fill="var(--color-ink-soft)" fontFamily="var(--font-mono)" fontSize="11">
        100 m
      </text>
    </svg>
  );
}
