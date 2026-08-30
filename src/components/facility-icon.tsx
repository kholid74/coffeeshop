/**
 * Ikon fasilitas — utang riset 02 §1: "blok Work-Friendly dengan 4–6 badge ikon
 * yang langsung terlihat di atas lipatan". Selama ini fasilitasnya cuma teks.
 *
 * Semuanya bentuk baku yang sudah punya arti bersama (busur WiFi, steker,
 * pengeras suara dicoret). Itu disengaja: ikon fasilitas harus dikenali dalam
 * sekejap, dan ikon orisinal justru gagal pada tugas itu. Berbeda dari cut V60
 * atau peta, yang memang boleh punya tangan sendiri.
 *
 * Semua currentColor, jadi ikut warna teks induk dan hidup di roast mode.
 */
export type FacilityIconName =
  | "wifi"
  | "power"
  | "quiet"
  | "table"
  | "smoke"
  | "parking"
  | "clock"
  | "pin";

const paths: Record<FacilityIconName, React.ReactNode> = {
  wifi: (
    <>
      <path d="M3.6 9.3a12.6 12.6 0 0 1 16.8 0" />
      <path d="M6.9 12.8a7.9 7.9 0 0 1 10.2 0" />
      <path d="M10.1 16.2a3.2 3.2 0 0 1 3.8 0" />
      <path d="M12 19.6h.01" />
    </>
  ),
  power: (
    <>
      <path d="M9 3v4.4" />
      <path d="M15 3v4.4" />
      <path d="M6.6 7.4h10.8v3.2a5.4 5.4 0 0 1-10.8 0Z" />
      <path d="M12 16v5" />
    </>
  ),
  quiet: (
    <>
      <path d="M4 9.6h3.4L12 6.2v11.6L7.4 14.4H4Z" />
      <path d="m16.4 9.8 4 4.4" />
      <path d="m20.4 9.8-4 4.4" />
    </>
  ),
  table: (
    <>
      <path d="M2.4 10.6h19.2" />
      <path d="M6.2 10.4v8.4" />
      <path d="M17.8 10.4v8.4" />
    </>
  ),
  smoke: (
    <>
      <rect x="2.8" y="14.6" width="18.4" height="3.6" rx="1.2" />
      <path d="M16.4 14.6v3.6" />
      <path d="M3.6 21.4 20.4 4.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.4 2.2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.2s6.8-6.2 6.8-11a6.8 6.8 0 1 0-13.6 0c0 4.8 6.8 11 6.8 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  parking: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4.4" />
      <path d="M9.8 7.8v8.4" />
      <path d="M9.8 7.8h3.3a2.5 2.5 0 0 1 0 5h-3.3" />
    </>
  ),
};

export function FacilityIcon({
  name,
  className = "",
}: {
  name: FacilityIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}
