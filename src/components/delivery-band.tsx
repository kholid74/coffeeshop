import { deliveryPlatforms } from "@/data/shop";
import { platformMarks } from "@/components/platform-mark";

/**
 * Deret platform delivery, tepat di atas footer.
 *
 * Sebelumnya isi ini tersebar di dua tempat: pill kecil di footer dan sheet
 * mobile dari bar bawah. Keduanya menaruh delivery sebagai catatan kaki,
 * padahal riset 03 menandainya sebagai jalur konversi tersendiri.
 *
 * Mark-nya satu tinta, bukan logo berwarna. Warna resmi ketiga platform
 * (hijau, hijau, oranye) akan menabrak palet cream yang dijaga di seluruh situs
 * — dan deret logo satu tinta justru cara majalah mencetak daftar penjualnya.
 * Selaras di sini berarti satu tinta.
 */
export function DeliveryBand() {
  return (
    <section id="delivery" className="scroll-mt-[var(--nav-h)] border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <p className="font-mono text-label uppercase text-ink-soft">Tersedia di</p>
            <h2 className="mt-3 font-display text-display-2">Nggak sempat mampir?</h2>
            <p className="mt-4 text-ink-soft">
              Pesan lewat aplikasi. Biji, dapur, dan takarannya sama persis dengan yang kami
              seduh di sini.
            </p>
          </div>

          {/* Satu kolom di layar sempit. Tiga kartu berdampingan menyisakan ~106px
              per kolom pada 390px, sementara nama platform dicetak text-h3 yang
              minimumnya 24px — "ShopeeFood" pasti melimpah. Di bawah sm bentuknya
              jadi baris, jadi namanya dapat lebar penuh. */}
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4 md:col-span-7 md:col-start-6">
            {deliveryPlatforms.map((p) => {
              const Mark = platformMarks[p.name];
              const shell =
                "flex h-full items-center gap-4 rounded-card border border-line bg-paper-deep px-5 py-4 text-left sm:flex-col sm:gap-0 sm:px-3 sm:py-6 sm:text-center";
              const inner = (
                <>
                  {Mark ? <Mark className="h-8 w-8 sm:h-10 sm:w-10" /> : null}
                  <span className="font-display text-h3 leading-none sm:mt-3">{p.name}</span>
                  <span className="ml-auto font-mono text-label uppercase text-ink-soft sm:mt-2 sm:ml-0">
                    {p.url ? "Buka" : "Demo"}
                  </span>
                </>
              );

              return (
                <li key={p.name}>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`${shell} transition duration-[120ms] ease-tactile hover:border-accent hover:text-accent-deep hover:shadow-lift active:scale-[0.97]`}
                    >
                      {inner}
                    </a>
                  ) : (
                    // Bukan tautan, jadi tak terlihat bisa diklik — status "Demo"
                    // di sebelah nama yang menjelaskan kenapa.
                    <div className={`${shell} text-ink-soft`}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-10 border-t border-line pt-5 text-[11px] leading-relaxed text-ink-soft/70">
          Belum ada toko di platform mana pun — situs showcase. Mark digambar ulang satu tinta,
          bukan logo resmi masing-masing platform.
        </p>
      </div>
    </section>
  );
}
