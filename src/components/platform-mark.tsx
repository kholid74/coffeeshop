/**
 * Mark platform delivery — digambar ulang secara sederhana, monokrom, mengikuti
 * riset 05 ("ikon platform monokrom di dalam pill ber-styling brand").
 * Ini bukan aset logo resmi: Kopi Renjana fiktif, jadi menempelkan logo asli akan
 * menyiratkan kemitraan yang tidak ada. Kalau situs ini dipakai toko sungguhan,
 * ganti path di sini dengan SVG resmi dari masing-masing platform.
 */
type MarkProps = { className?: string };

const base = "h-4 w-4 shrink-0";

export function GoFoodMark({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`${base} ${className}`}>
      <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12.4 7.6h-2.6a2.4 2.4 0 1 0 0 4.8h2.2v-2h-1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GrabFoodMark({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`${base} ${className}`}>
      <path
        d="M4.2 13.6c1.9-4.6 4.3-7 7.1-7 2 0 3.4 1.2 3.4 3 0 2.2-1.9 3.6-4 3.6-1.2 0-2-.5-2-1.3 0-.7.6-1.1 1.4-1.1.6 0 1 .2 1.3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShopeeFoodMark({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`${base} ${className}`}>
      <path
        d="M4.4 7.2h11.2l-.9 8.2a1 1 0 0 1-1 .9H6.3a1 1 0 0 1-1-.9L4.4 7.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.4 7.2a2.6 2.6 0 0 1 5.2 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export const platformMarks: Record<string, (props: MarkProps) => React.ReactElement> = {
  GoFood: GoFoodMark,
  GrabFood: GrabFoodMark,
  ShopeeFood: ShopeeFoodMark,
};
