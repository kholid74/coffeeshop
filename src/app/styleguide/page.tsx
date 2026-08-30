import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Styleguide — Kopi Renjana",
  description: "Spesimen token Warm Editorial: warna, tipografi, permukaan, motion.",
};

const coreSwatches = [
  { name: "Espresso", hex: "#2A2019", role: "Teks utama (ink)", chip: "bg-ink" },
  { name: "Coffee", hex: "#6F4E37", role: "Teks & tombol sekunder", chip: "bg-coffee" },
  { name: "Toffee", hex: "#C17A3F", role: "Aksen tunggal — CTA, link", chip: "bg-accent" },
  { name: "Cream", hex: "#F5EFE5", role: "Background utama (paper)", chip: "bg-paper" },
  { name: "Terracotta", hex: "#B0532F", role: "Tag seasonal", chip: "bg-rust" },
  { name: "Sage", hex: "#6B7A52", role: "Aksen work-friendly", chip: "bg-sage" },
];

const semanticSwatches = [
  { token: "--color-paper-deep", hex: "#EDE4D3", role: "Card / surface sekunder", chip: "bg-paper-deep" },
  { token: "--color-ink-soft", hex: "#5C4A3A", role: "Teks sekunder / caption", chip: "bg-ink-soft" },
  { token: "--color-line", hex: "#D9CCB8", role: "Border hairline", chip: "bg-line" },
  { token: "--color-accent-deep", hex: "#9A5B2A", role: "Hover / active aksen", chip: "bg-accent-deep" },
];

const typeRamp = [
  { token: "display-1", cls: "font-display text-display-1", spec: "Fraunces · 56–88px · lh 1.0", sample: "Kopi serius." },
  { token: "display-2", cls: "font-display text-display-2", spec: "Fraunces · 36–48px · lh 1.05", sample: "Boleh kerja di sini." },
  { token: "h3", cls: "font-display text-h3", spec: "Fraunces · 24–28px · lh 1.2", sample: "Kopi Susu Renjana" },
  {
    token: "body-lg",
    cls: "font-body text-body-lg",
    spec: "Plus Jakarta Sans · 18–20px",
    sample: "Renjana dimulai dari satu mesin espresso secondhand di garasi.",
  },
  {
    token: "body",
    cls: "font-body text-body",
    spec: "Plus Jakarta Sans · 16px",
    sample: "WiFi 100 Mbps, colokan tiap meja, dan area quiet buat ngejar deadline.",
  },
  {
    token: "label",
    cls: "font-mono text-label uppercase",
    spec: "Fragment Mono · 12–13px · tracking +0.08em",
    sample: "Seasonal · Manual brew",
  },
  { token: "price", cls: "font-mono text-price", spec: "Fragment Mono · 14–16px", sample: "Rp28.000" },
];

const contrastChecks = [
  { pair: "Espresso di atas Cream", ratio: "13:1", ok: true, note: "Teks utama — aman semua ukuran" },
  { pair: "Ink-soft di atas Cream", ratio: "7:1", ok: true, note: "Caption & teks sekunder" },
  { pair: "Toffee sebagai teks kecil", ratio: "3:1", ok: false, note: "Jangan. Toffee hanya untuk teks besar atau background" },
  { pair: "Espresso di atas Toffee", ratio: "4.5:1", ok: true, note: "Pola tombol CTA yang dipakai" },
];

const wfcBadges = ["Colokan tiap meja", "WiFi 100 Mbps", "Area quiet", "Parkir motor & mobil", "Non-smoking"];

function Section({
  no,
  title,
  note,
  children,
}: {
  no: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8">
      {/* Nomor selalu di atas judul, satu kolom. Varian tag-kiri/judul-kanan
          terbaca sebagai editorial template, bukan spec yang ditulis orang. */}
      <div className="mb-8">
        <span className="font-mono text-label uppercase text-ink-soft">{no}</span>
        <h2 className="mt-2 font-display text-display-2">{title}</h2>
        {note ? <p className="mt-2 max-w-prose text-ink-soft">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <main className="paper-grain mx-auto w-full max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      <header className="mb-16">
        <p className="font-mono text-label uppercase text-ink-soft">Kopi Renjana · Spesimen desain</p>
        <h1 className="mt-4 font-display text-display-1">Warm Editorial</h1>
        <p className="mt-6 max-w-prose text-body-lg text-ink-soft">
          Majalah kopi independen, bukan toko online. Halaman ini jangkar semua keputusan UI
          berikutnya — kalau ada yang terasa meleset, betulkan di sini dulu, bukan di halaman jadi.
        </p>
        <p className="mt-3 font-mono text-label uppercase text-ink-soft">roast · paper · hands</p>
      </header>

      <div className="flex flex-col gap-20">
        <Section no="01" title="Palet" note="Enam warna inti. Satu aksen saja — Toffee. Sisanya netral hangat.">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreSwatches.map((s) => (
              <li key={s.name} className="overflow-hidden rounded-card border border-line bg-paper-deep">
                <div className={`h-24 w-full ${s.chip}`} />
                <div className="border-t border-line p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-h3">{s.name}</span>
                    <span className="font-mono text-price text-ink-soft">{s.hex}</span>
                  </div>
                  <p className="mt-1 text-ink-soft">{s.role}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 mb-4 font-mono text-label uppercase text-ink-soft">Token semantik</h3>
          <ul className="divide-y divide-line rounded-card border border-line">
            {semanticSwatches.map((s) => (
              <li key={s.token} className="flex items-center gap-4 p-4">
                <span className={`h-10 w-10 shrink-0 rounded-card border border-line ${s.chip}`} />
                <span className="font-mono text-price">{s.token}</span>
                <span className="font-mono text-price text-ink-soft">{s.hex}</span>
                <span className="ml-auto text-right text-ink-soft">{s.role}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 mb-4 font-mono text-label uppercase text-ink-soft">Rasio pemakaian 60 · 25 · 10 · 5</h3>
          <div className="flex h-12 overflow-hidden rounded-card border border-line">
            <div className="w-[60%] bg-paper" />
            <div className="w-[25%] bg-ink" />
            <div className="w-[10%] bg-accent" />
            <div className="w-[3%] bg-rust" />
            <div className="w-[2%] bg-sage" />
          </div>
          <p className="mt-3 text-ink-soft">
            Kalau satu section mulai terasa &ldquo;terlalu ramai&rdquo;, hampir selalu penyebabnya Toffee
            lewat dari 10%.
          </p>
        </Section>

        <Section
          no="02"
          title="Tipografi"
          note="Fraunces untuk suara, Plus Jakarta Sans untuk keterbacaan, Fragment Mono untuk angka & tag — nuansa struk."
        >
          <ul className="flex flex-col divide-y divide-line">
            {typeRamp.map((t) => (
              <li key={t.token} className="py-8 first:pt-0">
                <div className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-label uppercase text-accent-deep">{t.token}</span>
                  <span className="font-mono text-price text-ink-soft">{t.spec}</span>
                </div>
                <p className={t.cls}>{t.sample}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose text-ink-soft">
            Bukan Inter (wajah default AI slop), bukan Playfair (klise mewah palsu). Plus Jakarta Sans
            buatan Tokotype — kebetulan yang enak: font Indonesia untuk kopi Indonesia.
          </p>
        </Section>

        <Section no="03" title="Kontras" note="Angka dari riset 08 §1. Satu baris gagal, dan itu disengaja dicatat.">
          <ul className="divide-y divide-line rounded-card border border-line">
            {contrastChecks.map((c) => (
              <li key={c.pair} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 p-4">
                <span aria-hidden className={c.ok ? "text-sage" : "text-rust"}>
                  {c.ok ? "✓" : "✕"}
                </span>
                <span className="font-medium">{c.pair}</span>
                <span className="font-mono text-price text-ink-soft">{c.ratio}</span>
                <span className="ml-auto text-ink-soft">{c.note}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          no="04"
          title="Tombol"
          note="Tekan tombolnya. Umpan baliknya menekan ke dalam (scale 0.97), bukan mengambang atau menyala."
        >
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="rounded-card bg-accent px-6 py-3 font-medium text-on-accent shadow-card transition duration-[120ms] ease-tactile hover:bg-accent-deep hover:text-paper active:scale-[0.97]"
            >
              Pesan Sekarang
            </button>
            <button
              type="button"
              className="rounded-card border border-coffee text-coffee px-6 py-3 font-medium text-ink transition duration-[120ms] ease-tactile hover:bg-coffee hover:text-paper active:scale-[0.97]"
            >
              Lihat Menu
            </button>
            <button
              type="button"
              className="rounded-card px-6 py-3 font-medium text-ink-soft underline decoration-line underline-offset-4 transition duration-[120ms] ease-tactile hover:text-accent-deep hover:decoration-accent active:scale-[0.97]"
            >
              Males keluar? Kita anter.
            </button>
          </div>

          <h3 className="mt-12 mb-4 font-mono text-label uppercase text-ink-soft">Badge work-friendly</h3>
          <ul className="flex flex-wrap gap-3">
            {wfcBadges.map((b) => (
              <li
                key={b}
                className="rounded-full border border-line bg-paper-deep px-4 py-2 font-mono text-label uppercase text-ink-soft"
              >
                {b}
              </li>
            ))}
          </ul>
        </Section>

        <Section
          no="05"
          title="Permukaan"
          note="Radius 6px, border hairline hangat, bayangan bernada cokelat. Tanpa blur, tanpa translucency."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <article className="rounded-card border border-line bg-paper-deep p-6 shadow-card">
              <p className="font-mono text-label uppercase text-accent-deep">Signature</p>
              <h3 className="mt-2 font-display text-h3">Kopi Susu Renjana</h3>
              <p className="mt-2 text-ink-soft">
                Espresso, susu segar, gula aren dari Ciamis. Manisnya berhenti sebelum bikin eneg.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-price">Rp28.000</span>
                <button
                  type="button"
                  className="rounded-card bg-accent px-4 py-2 font-mono text-label uppercase text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
                >
                  Pesan
                </button>
              </div>
            </article>

            <article className="rounded-card border border-line bg-paper p-6 shadow-lift">
              <p className="font-mono text-label uppercase text-rust">Seasonal</p>
              <h3 className="mt-2 font-display text-h3">Es Kopi Pandan</h3>
              <p className="mt-2 text-ink-soft">
                Cuma sampai akhir bulan. Pandan asli diseduh, bukan sirup.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-price">Rp32.000</span>
                <button
                  type="button"
                  className="rounded-card border border-ink px-4 py-2 font-mono text-label uppercase transition duration-[120ms] ease-tactile active:scale-[0.97]"
                >
                  Pesan
                </button>
              </div>
            </article>
          </div>
          <p className="mt-4 text-ink-soft">
            Kiri pakai <span className="font-mono text-price">shadow-card</span>, kanan{" "}
            <span className="font-mono text-price">shadow-lift</span> — keduanya bernada{" "}
            <span className="font-mono text-price">rgb(42 32 25)</span>, jadi tak pernah terlihat abu-abu
            dingin di atas kertas cream.
          </p>
        </Section>

        <Section
          no="06"
          title="Roast mode"
          note="Hanya untuk /order — layar HP di meja saat sore. Token yang sama, nilai berbeda; komponen tak perlu tahu."
        >
          <div className="theme-roast rounded-card border border-line bg-paper p-8 text-ink">
            <p className="font-mono text-label uppercase text-ink-soft">Meja 12</p>
            <h3 className="mt-2 font-display text-h3">Pesanan kamu</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              <li className="flex items-baseline justify-between py-3">
                <span>1× Kopi Susu Renjana</span>
                <span className="font-mono text-price text-ink-soft">Rp28.000</span>
              </li>
              <li className="flex items-baseline justify-between py-3">
                <span>2× Croissant Butter</span>
                <span className="font-mono text-price text-ink-soft">Rp36.000</span>
              </li>
            </ul>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-mono text-label uppercase text-ink-soft">Total</span>
              <span className="font-mono text-price">Rp64.000</span>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-card bg-accent px-6 py-3 font-medium text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
            >
              Kirim Pesanan
            </button>
          </div>
        </Section>

        <Section no="07" title="Motion" note="Fisik, pendek, dan berhenti. Tak ada yang bergerak selamanya.">
          <ul className="divide-y divide-line rounded-card border border-line">
            {[
              ["Tombol press", "scale(0.97) · 120ms · ease-tactile"],
              ["Reveal on scroll", "fade-up 12px · 400ms · ease-out · stagger 60ms"],
              ["Hover kartu menu", "image scale(1.03) 500ms · judul jadi Toffee"],
              ["Marquee menu hari ini", "60s loop · pause on hover"],
              ["Dilarang", "parallax scroll-jacking · glow gradient · animasi tanpa henti"],
            ].map(([k, v]) => (
              <li key={k} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 p-4">
                <span className="font-medium">{k}</span>
                <span className="ml-auto font-mono text-price text-ink-soft">{v}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-ink-soft">
            Semua transisi mati otomatis saat <span className="font-mono text-price">prefers-reduced-motion</span>{" "}
            aktif.
          </p>
        </Section>
      </div>
    </main>
  );
}
