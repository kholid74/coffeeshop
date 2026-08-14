import Link from "next/link";
import { deliveryPlatforms, schedule, shop } from "@/data/shop";
import { photos } from "@/data/photos";

const credits = Object.values(photos)
  .map((p) => p.credit)
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

export function SiteFooter() {
  const today = schedule[0];

  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 pb-28 sm:px-10 md:pb-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-display-2">{shop.name}</p>
            <p className="mt-3 max-w-sm text-ink-soft">{shop.subTagline}</p>
            <p className="mt-6 font-mono text-label uppercase text-ink-soft">
              {shop.address.street} · {shop.address.area}
              <br />
              {shop.address.city}
            </p>
          </div>

          <div>
            <p className="font-mono text-label uppercase text-ink-soft">Jam buka</p>
            <ul className="mt-4 flex flex-col gap-1.5">
              {schedule.map((d) => (
                <li key={d.day} className="flex items-baseline justify-between gap-6">
                  <span>{d.day}</span>
                  <span className="font-mono text-price text-ink-soft">
                    {d.open}–{d.close}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-label uppercase text-ink-soft">
              Dapur tutup 1 jam sebelum {today.close}
            </p>
          </div>

          <div>
            <p className="font-mono text-label uppercase text-ink-soft">Pesan & ikuti</p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link href="/menu" className="underline decoration-line underline-offset-4 hover:text-accent-deep">
                  Lihat menu lengkap
                </Link>
              </li>
              <li className="text-ink-soft">{shop.instagram}</li>
              {deliveryPlatforms.map((p) => (
                <li key={p.name} className="flex items-baseline gap-2 text-ink-soft">
                  <span>{p.name}</span>
                  <span className="font-mono text-label uppercase">{p.url ? "" : "demo"}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-ink-soft">
          <p>
            Situs showcase. {shop.name} brand fiktif — menu, harga, alamat, dan jam buka disusun
            untuk keperluan desain, bukan bisnis yang beroperasi.
          </p>
          {credits.length > 0 ? (
            <p className="font-mono text-label uppercase">
              Foto:{" "}
              {credits.map((c, i) => (
                <span key={c.author}>
                  {i > 0 ? " · " : ""}
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                      {c.author}
                    </a>
                  ) : (
                    c.author
                  )}
                </span>
              ))}{" "}
              via Unsplash
            </p>
          ) : null}
          <p className="font-mono text-label uppercase">
            <Link href="/styleguide" className="underline underline-offset-4">
              Styleguide
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
