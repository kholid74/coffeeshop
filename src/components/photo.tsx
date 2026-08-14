import Image from "next/image";

type PhotoProps = {
  src?: string;
  alt: string;
  /** Deskripsi shot dari shot list riset 08 — tampil selama foto belum masuk. */
  shot: string;
  /** CSS object-position, untuk foto yang subjeknya tidak di tengah bingkai. */
  focus?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Satu-satunya pintu masuk foto. Dua alasan foto tak pernah dipasang mentah:
 * (1) grading seragam yang menyatukan foto stock dari sumber berbeda,
 * (2) selama src kosong, yang tampil adalah kartu shot list — bukan gambar rusak.
 */
export function Photo({ src, alt, shot, focus, className = "", sizes, priority }: PhotoProps) {
  if (!src) {
    return (
      <div
        className={`relative flex items-end overflow-hidden rounded-card border border-dashed border-line bg-paper-deep ${className}`}
      >
        <span className="p-4 font-mono text-label uppercase text-ink-soft">Shot · {shot}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-card border border-line bg-paper-deep ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        style={focus ? { objectPosition: focus } : undefined}
        className="photo-grade object-cover"
      />
      {/* Angkat blacks sedikit — kesan film, bukan digital pekat. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-paper/[0.06]" />
    </div>
  );
}
