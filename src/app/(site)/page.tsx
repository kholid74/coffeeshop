import Link from "next/link";
import { Photo } from "@/components/photo";
import { LocationMap } from "@/components/location-map";
import { Dinkus } from "@/components/dinkus";
import { FacilityIcon, type FacilityIconName } from "@/components/facility-icon";
import { CutCassette } from "@/components/cut-cassette";
import { photos } from "@/data/photos";
import { featuredMenu } from "@/data/menu";
import { crowdLegend, crowdPattern, facilities, playlist, schedule, shop } from "@/data/shop";
import { formatRupiah } from "@/lib/format";

/** Grid suasana: rasio dan span sengaja tak seragam — empat kotak sama besar
 *  adalah ciri template. */
const ambience = [
  { key: "community", span: "md:col-span-7", aspect: "aspect-[3/2]", sizes: "(min-width: 768px) 55vw, 100vw" },
  { key: "texture", span: "md:col-span-5", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 35vw, 100vw" },
  { key: "beans", span: "md:col-span-5 md:col-start-4", aspect: "aspect-[5/4]", sizes: "(min-width: 768px) 40vw, 100vw" },
  { key: "crema", span: "md:col-span-3", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 25vw, 100vw" },
] as const satisfies readonly { key: keyof typeof photos; span: string; aspect: string; sizes: string }[];

const levelColor: Record<1 | 2 | 3, string> = {
  1: "bg-sage",
  2: "bg-accent",
  3: "bg-rust",
};

/**
 * Eyebrow opsional dan sengaja jarang. Kalau tiap section berlabel, labelnya
 * berhenti berarti — pakai hanya saat judulnya sendiri tak mengumumkan isinya.
 */
function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="font-mono text-label uppercase text-ink-soft">{eyebrow}</p> : null}
      <h2 className={`font-display text-display-2 ${eyebrow ? "mt-3" : ""}`}>{title}</h2>
      {children ? <div className="mt-4 text-body-lg text-ink-soft">{children}</div> : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="paper-grain">
      {/* Hero — headline besar, foto satu, tanpa slider. */}
      <section className="mx-auto w-full max-w-6xl px-6 pt-12 pb-16 sm:px-10 sm:pt-20">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-mono text-label uppercase text-ink-soft">
              Bandung · seduh manual & espresso
            </p>
            <h1 className="mt-4 font-display text-display-1">{shop.tagline}</h1>
            <p className="mt-6 max-w-xl text-body-lg text-ink-soft">{shop.subTagline}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="rounded-card bg-accent px-6 py-3 font-medium text-on-accent shadow-card transition duration-[120ms] ease-tactile hover:bg-accent-deep hover:text-paper active:scale-[0.97]"
              >
                Pesan Sekarang
              </Link>
              <Link
                href="#kerja"
                className="rounded-card border border-coffee text-coffee px-6 py-3 font-medium transition duration-[120ms] ease-tactile hover:bg-coffee hover:text-paper active:scale-[0.97]"
              >
                Bisa kerja di sini?
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <Photo
              {...photos.hero}
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>

        {/* Pemicu konversi Persona A — di atas lipatan, bukan terkubur di FAQ. */}
        {/* Riset 02 meminta badge ikon di atas lipatan. Ikonnya sekaligus
            menggantikan titik pemisah — dua penanda untuk satu pekerjaan itu
            berlebihan. */}
        <ul className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 font-mono text-label uppercase text-ink-soft">
          {[
            { icon: "wifi", text: "WiFi 100 Mbps" },
            { icon: "power", text: "Colokan tiap meja" },
            { icon: "quiet", text: "Area quiet lantai dua" },
            { icon: "clock", text: `Buka ${schedule[0].open}` },
          ].map((f) => (
            <li key={f.text} className="flex items-center gap-2">
              <FacilityIcon name={f.icon as FacilityIconName} className="h-4 w-4 text-accent-deep" />
              {f.text}
            </li>
          ))}
        </ul>
      </section>

      {/* Story */}
      <section className="border-t border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 sm:px-10 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <Photo {...photos.hands} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[3/4] w-full" />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <h2 className="font-display text-display-2">
              Renjana dimulai dari satu mesin espresso secondhand di garasi.
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-body-lg text-ink-soft">
              {/* Drop cap menandai paragraf pembuka, kebiasaan halaman cetak. */}
              <p className="drop-cap">
                Kami nggak jual &ldquo;pengalaman premium&rdquo;. Kami bikin kopi yang kami sendiri mau
                minum tiap hari — biji dari petani lokal yang kami kenal namanya, diseduh orang yang
                peduli, di tempat yang bikin kamu betah. Nggak lebih, nggak kurang.
              </p>
              <p>
                Bukan yang paling murah di Bandung. Tapi kalau kamu tanya tanggal sangrai, kami bisa
                jawab sampai harinya.
              </p>
              {/* Jeda tipografis, bukan hiasan: menandai cerita sudah selesai
                  sebelum halaman pindah ke menu. */}
              <Dinkus className="mt-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu preview */}
      <section id="menu" className="rule-double bg-paper-deep">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Menu" title="Yang paling sering dipesan">
              <p>Harga terbuka, tanpa &ldquo;mulai dari&rdquo;. Semua sudah termasuk pajak.</p>
            </SectionHeading>
            <Link
              href="/menu"
              className="font-mono text-label uppercase text-accent-deep underline decoration-line underline-offset-4 hover:decoration-accent"
            >
              Lihat menu lengkap
            </Link>
          </div>

          {/* Ukuran kartu sengaja tak seragam — grid tiga kolom mati adalah ciri template. */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="group flex flex-col overflow-hidden rounded-card border border-line bg-paper shadow-card md:col-span-2">
              <Photo
                src={featuredMenu[0].image}
                alt={featuredMenu[0].name}
                shot={featuredMenu[0].name}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="aspect-[16/10] w-full"
              />
              <div className="flex flex-1 flex-col p-6">
                {featuredMenu[0].tag ? (
                  <p className="font-mono text-label uppercase text-accent-deep">{featuredMenu[0].tag}</p>
                ) : null}
                <h3 className="mt-2 font-display text-h3 transition-colors duration-[300ms] group-hover:text-accent-deep">
                  {featuredMenu[0].name}
                </h3>
                <p className="mt-2 max-w-md text-ink-soft">{featuredMenu[0].description}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-mono text-price">{formatRupiah(featuredMenu[0].price)}</span>
                  <Link
                    href="/menu"
                    className="rounded-card bg-accent px-4 py-2 font-mono text-label uppercase text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
                  >
                    Pesan
                  </Link>
                </div>
              </div>
            </article>

            <ul className="flex flex-col gap-6">
              {featuredMenu.slice(1).map((item) => (
                <li
                  key={item.id}
                  className="flex flex-1 gap-4 rounded-card border border-line bg-paper p-4 shadow-card"
                >
                  <Photo
                    src={item.image}
                    alt={item.name}
                    shot={item.name}
                    sizes="112px"
                    className="h-24 w-24 shrink-0"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    {item.tag ? (
                      <p className="font-mono text-label uppercase text-rust">{item.tag}</p>
                    ) : null}
                    <h3 className="mt-1 font-display text-h3">{item.name}</h3>
                    <p className="mt-1.5 text-ink-soft">{item.description}</p>
                    <span className="mt-auto pt-3 font-mono text-price">{formatRupiah(item.price)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Work-friendly */}
      <section id="kerja" className="scroll-mt-[var(--nav-h)] border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <SectionHeading title="Boleh kerja di sini. Serius.">
                <p>
                  WiFi 100 Mbps, colokan tiap meja, area quiet buat kamu yang lagi ngejar deadline.
                  Area depan buat ngobrol, biar nggak saling ganggu.
                </p>
              </SectionHeading>

              <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {facilities.map((f) => (
                  <li key={f.label} className="flex gap-3">
                    <FacilityIcon name={f.icon} className="mt-0.5 h-6 w-6 text-accent-deep" />
                    <div className="min-w-0">
                      <p className="font-medium">{f.label}</p>
                      <p className="mt-1 text-ink-soft">{f.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <Photo
                {...photos.workspace}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[4/3] w-full"
              />

              {/* Pola keramaian — indikatif, bukan status real-time. */}
              <div className="mt-8 rounded-card border border-line bg-paper-deep p-6">
                <p className="font-mono text-label uppercase text-ink-soft">Biasanya seramai apa</p>
                <table className="mt-4 w-full">
                  <thead>
                    <tr className="font-mono text-label uppercase text-ink-soft">
                      <th scope="col" className="pb-2 text-left font-normal">
                        Jam
                      </th>
                      <th scope="col" className="pb-2 text-left font-normal">
                        Sen–Jum
                      </th>
                      <th scope="col" className="pb-2 text-left font-normal">
                        Sab–Min
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {crowdPattern.map((slot) => (
                      <tr key={slot.label} className="border-t border-line">
                        <th scope="row" className="py-2.5 text-left font-mono text-price font-normal">
                          {slot.label}
                        </th>
                        {([slot.weekday, slot.weekend] as const).map((level, i) => (
                          <td key={i} className="py-2.5 pr-4">
                            <span className="flex items-center gap-2">
                              <span
                                aria-hidden
                                className={`h-2 w-full max-w-16 rounded-full ${levelColor[level]}`}
                                style={{ opacity: 0.25 + level * 0.25 }}
                              />
                              <span className="font-mono text-label uppercase text-ink-soft">
                                {crowdLegend[level]}
                              </span>
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 text-ink-soft">
                  Pola rata-rata beberapa bulan terakhir, bukan hitungan langsung. Kalau butuh meja
                  pasti, datang sebelum jam dua.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ambience */}
      <section id="suasana" className="scroll-mt-[var(--nav-h)] border-t border-line bg-paper-deep">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 md:py-28">
          <SectionHeading title="Begini aslinya, tanpa filter tebal.">
            <p>
              Foto diambil di jam buka biasa. Kalau meja terlihat berantakan, memang begitu — orang
              baru selesai kerja di situ.
            </p>
          </SectionHeading>

          {/* Tiap foto memikul kreditnya sendiri, seperti di halaman koran.
              Kreditnya memang terulang di footer — di media cetak begitu juga,
              dan baris kecil ini yang mengisi ruang di bawah tiap gambar. */}
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {ambience.map((a) => (
              <figure key={a.key} className={a.span}>
                <Photo {...photos[a.key]} sizes={a.sizes} className={`${a.aspect} w-full`} />
                {photos[a.key].credit ? (
                  <figcaption className="mt-2 font-mono text-label uppercase text-ink-soft/70">
                    Foto — {photos[a.key].credit?.author}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lokasi & jam */}
      <section id="lokasi" className="scroll-mt-[var(--nav-h)] border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <SectionHeading title="Gang kecil setelah apotek." />
              <LocationMap className="mt-8 w-full rounded-card border border-line" />
              <p className="mt-4 text-ink-soft">
                Peta digambar tangan supaya patokannya jelas: dari Jl. Cimanuk, masuk gang tepat
                setelah apotek, seberang Taman Pramuka. Pintunya kayu, tanpa papan nama besar.
              </p>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <p className="flex items-center gap-2 font-mono text-label uppercase text-ink-soft"><FacilityIcon name="pin" className="h-4 w-4" />Alamat</p>
              <p className="mt-3 text-body-lg">
                {shop.address.street}
                <br />
                {shop.address.area}
                <br />
                {shop.address.city}
              </p>

              <p className="mt-8 flex items-center gap-2 font-mono text-label uppercase text-ink-soft"><FacilityIcon name="clock" className="h-4 w-4" />Jam buka</p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {schedule.map((d) => (
                  <li key={d.day} className="flex items-baseline justify-between gap-6">
                    <span>{d.day}</span>
                    <span className="font-mono text-price text-ink-soft">
                      {d.open}–{d.close}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 flex items-center gap-2 font-mono text-label uppercase text-ink-soft"><FacilityIcon name="parking" className="h-4 w-4" />Parkir</p>
              <p className="mt-3 text-ink-soft">{shop.parking}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Playlist */}
      <section className="border-t border-line bg-paper-deep">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="Playlist" title={playlist.title}>
                <p>{playlist.note}</p>
              </SectionHeading>
              <a
                href={playlist.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block rounded-card border border-coffee text-coffee px-6 py-3 font-medium transition duration-[120ms] ease-tactile hover:bg-coffee hover:text-paper active:scale-[0.97]"
              >
                Dengar di Spotify
              </a>

              {/* Kaset menandai ini kurasi tangan, bukan playlist algoritma. */}
              <CutCassette className="mt-10 hidden w-44 text-ink-soft/70 sm:block" />
            </div>

            {/* Kartu tracklist bergaya struk — bukan iframe hijau 352px. */}
            <div className="md:col-span-6 md:col-start-7">
              <ol className="divide-y divide-line rounded-card border border-line bg-paper p-2">
                {playlist.tracks.map((t, i) => (
                  <li key={t.title} className="flex items-baseline gap-4 px-4 py-3">
                    <span className="font-mono text-label uppercase text-ink-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{t.title}</span>
                      <span className="block truncate text-ink-soft">{t.artist}</span>
                    </span>
                    <span className="ml-auto font-mono text-price text-ink-soft">{t.duration}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
