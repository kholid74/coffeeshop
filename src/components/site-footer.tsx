import Link from "next/link";
import { deliveryPlatforms, schedule, shop } from "@/data/shop";
import { photos } from "@/data/photos";
import { menuPhotoCredits } from "@/data/menu";
import { platformMarks } from "@/components/platform-mark";

/** Fotografer suasana (bertaut) lalu fotografer menu (nama saja), tanpa duplikat. */
const sceneCredits = Object.values(photos)
  .map((p) => p.credit)
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

const sceneNames = new Set(sceneCredits.map((c) => c.author));

const credits: { author: string; url?: string }[] = [
  ...sceneCredits,
  ...menuPhotoCredits.filter((name) => !sceneNames.has(name)).map((author) => ({ author })),
];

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
            </ul>

            <p className="mt-6 font-mono text-label uppercase text-ink-soft">Delivery</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {deliveryPlatforms.map((p) => {
                const Mark = platformMarks[p.name];
                const content = (
                  <>
                    {Mark ? <Mark /> : null}
                    <span className="font-mono text-label uppercase">{p.name}</span>
                  </>
                );
                return (
                  <li key={p.name}>
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-2 transition duration-[120ms] ease-tactile hover:border-accent hover:text-accent-deep active:scale-[0.97]"
                      >
                        {content}
                      </a>
                    ) : (
                      <span
                        title="Belum ada toko di platform ini — situs showcase"
                        className="flex items-center gap-2 rounded-full border border-dashed border-line px-3 py-2 text-ink-soft"
                      >
                        {content}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Fine print. Sengaja kecil dan redup: informasinya wajib ada, tapi bukan
            yang harus dibaca lebih dulu daripada menu. */}
        <div className="mt-14 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-line pt-5 text-[11px] leading-relaxed text-ink-soft/70">
          <p>
            Situs showcase — {shop.name} brand fiktif, bukan bisnis yang beroperasi.
          </p>
          {credits.length > 0 ? (
            <p>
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
          <p>
            <Link href="/styleguide" className="underline underline-offset-4">
              Styleguide
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
