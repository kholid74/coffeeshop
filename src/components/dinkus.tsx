/**
 * Dinkus — tanda jeda tipografis di antara bagian, warisan halaman cetak.
 * Biasanya ⁂ atau ❦; di sini tiga biji kopi, karena ornamen yang menyebut
 * produknya sendiri lebih berarti daripada fleuron generik.
 *
 * Bentuknya sengaja sederhana: elips dengan satu lekuk. Ilustrasi arsiran yang
 * lebih ambisius punya risiko gagal yang nyata pada ukuran sekecil ini —
 * bentuk yang gampang digambar benar lebih baik daripada bentuk yang mengesankan
 * tapi meleset.
 *
 * Rotasi ketiganya berbeda-beda. Tiga biji yang identik terbaca sebagai stempel;
 * yang sedikit berbeda terbaca sebagai benda yang ditaruh.
 */
export function Dinkus({ className = "" }: { className?: string }) {
  const beans = [
    { x: 10, r: -14 },
    { x: 32, r: 6 },
    { x: 54, r: -5 },
  ];

  return (
    <div aria-hidden className={`flex justify-center ${className}`}>
      <svg
        viewBox="0 0 64 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="h-7 w-24 text-ink-soft/75"
      >
        {beans.map((b) => (
          <g key={b.x} transform={`translate(${b.x} 12) rotate(${b.r})`}>
            <ellipse rx="5" ry="6.6" />
            <path d="M0 -5.9c-1.7 2-1.7 3.9 0 5.9s1.7 3.9 0 5.9" />
          </g>
        ))}
      </svg>
    </div>
  );
}
