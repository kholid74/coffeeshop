# Kopi Renjana — Ringkasan untuk Review

Dokumen ini merangkum apa yang sudah dibangun, dengan apa, dan dengan keputusan desain
seperti apa. Ditujukan untuk keperluan review — jadi bagian **Batasan & Utang** di
bawah ditulis sama seriusnya dengan bagian fiturnya.

> **Situs ini showcase.** Kopi Renjana adalah brand fiktif; tidak ada bisnis yang
> beroperasi di baliknya. Setiap fitur yang butuh operasi nyata (WhatsApp, delivery,
> data keramaian) ditandai **demo** secara eksplisit di UI — tidak ada yang dipalsukan
> supaya terlihat hidup. Ini keputusan sadar, bukan pekerjaan yang belum selesai.

Repo: https://github.com/kholid74/coffeeshop

---

## 1. Stack

| Lapis | Pilihan | Versi |
|---|---|---|
| Framework | Next.js App Router (Turbopack) | 16.3.0 |
| UI runtime | React | 19.2.8 |
| Bahasa | TypeScript (strict) | ^5 |
| Styling | Tailwind CSS v4 (`@theme`, `@utility`) | ^4 |
| Font | `next/font/google` — Fraunces, Plus Jakarta Sans, Fragment Mono | — |
| QR | `qrcode` (render SVG di server) | ^1.5.4 |
| Ikon PWA | `sharp` (skrip manual, bukan langkah build) | ^0.35.3 |
| Lint | ESLint 9 + `eslint-config-next` | 16.3.0 |

**Dependensi runtime cuma tiga**: `next`, `react`, `react-dom`, plus `qrcode`. Tidak ada
UI library, tidak ada state manager, tidak ada CMS, tidak ada SDK analitik.

Ukuran: ~2.970 baris TypeScript/TSX di `src/`, 16 komponen. Aset gambar 2,9 MB
(menu 1,3 MB · suasana 1,6 MB · ikon 52 KB).

### Kenapa tanpa library UI

Palet, ramp tipografi, dan bentuk komponen semuanya datang dari riset visual yang
spesifik. Component library apa pun akan melawan itu — dan melawan default library
biasanya lebih mahal daripada menulis komponennya langsung. Tailwind v4 dipakai karena
`@theme` mengeluarkan CSS custom property, yang justru jadi tumpuan mekanisme dark mode
di §5.

---

## 2. Rute

| Rute | Render | Isi |
|---|---|---|
| `/` | Statis | Beranda: hero, cerita, preview menu, area kerja, suasana, lokasi, playlist |
| `/menu` | Statis | Katalog lengkap 16 item + keranjang |
| `/order` | **Dinamis** | Layar pesan dine-in, dibuka dari QR meja (`?table=N`) |
| `/qr` | Statis | Perkakas internal: lembar cetak 20 QR meja |
| `/styleguide` | Statis | Spesimen design token |
| `/manifest.webmanifest` | Statis | Manifest PWA |

`/order` dinamis karena membaca `searchParams`. `/order` dan `/qr` sama-sama
`robots: { index: false }` — dua-duanya bukan halaman untuk publik.

### Struktur folder rute

```
src/app/
├── layout.tsx           # font, metadata, viewport theme-color
├── globals.css          # seluruh design token
├── (site)/              # route group: chrome situs publik
│   ├── layout.tsx       #   header + footer + sticky bar + CartProvider
│   ├── page.tsx
│   └── menu/page.tsx
├── order/page.tsx       # SENGAJA di luar (site) — tanpa nav
├── qr/page.tsx + print.css
├── styleguide/page.tsx
└── manifest.ts
```

`/order` ditaruh di luar grup `(site)` bukan karena kebetulan: layar meja tidak boleh
punya nav dan bar bawah yang mengajak pengunjung pergi dari halaman pesan.

---

## 3. Fitur

### 3.1 Beranda

- **Hero asimetris** 12 kolom (7 teks / 5 foto), satu foto `priority`, tanpa slider.
- **Baris pemicu konversi** di atas lipatan: WiFi · colokan · area quiet · jam buka.
  Ini yang paling dicari persona "kerja", jadi tidak dikubur di FAQ.
- **Preview menu** grid 2+1 asimetris — satu kartu besar, dua kartu kecil.
  Grid tiga kolom seragam sengaja dihindari karena itu ciri template.
- **Tabel pola keramaian** — 5 slot waktu × weekday/weekend, 3 level.
  **Bukan status real-time**; disebut apa adanya di UI sebagai pola rata-rata.
- **Peta gambar tangan (SVG)** — bukan embed Google. Dua alasan: alamatnya fiktif
  (pin di peta asli akan menunjuk rumah orang), dan kotak abu-abu Google merusak palet
  cream. Patokan ditulis seperti orang Indonesia memberi arah: apotek, taman, gang.
- **Kartu playlist bergaya struk** — 7 lagu, bukan iframe Spotify hijau 352px.
- Anchor `#kerja`, `#suasana`, `#lokasi` pakai `scroll-mt-[var(--nav-h)]` supaya
  judul section tidak tertutup nav yang menempel.

### 3.2 Menu & keranjang

- **16 item**, 5 kategori: Kopi (6) · Non-Kopi (3) · Pastry (3) · Makanan (2) · Beans (2).
  Rentang harga Rp15.000–Rp120.000. 4 item `featured` naik ke beranda.
- **Thumbnail per item** — 16 foto, satu per menu.
- Tata letak **baris ala menu cetak**, bukan kartu seragam: thumbnail | judul + tag +
  deskripsi + harga + stepper.
- **Filter kategori menempel** di bawah header, offset lewat `--sticky-offset` supaya
  tidak pernah tertutup chrome halaman.
- **Keranjang**: tambah, stepper qty, hapus, kosongkan. Bertahan di `localStorage`
  (kunci `renjana-cart-v1`) dan **sinkron antar-tab**.
- **Satu keranjang, dua konteks**: pickup di `/menu`, dine-in di `/order`. Yang berbeda
  hanya cara pesanan diambil — item dan template pesannya identik.

### 3.3 Alur pesan WhatsApp (mode demo)

Sheet pesanan menampilkan **teks pesan yang akan terkirim, apa adanya**, di dalam
`<pre>` — tidak ada yang disembunyikan di balik tombol.

```
Halo Kopi Renjana! Pesan dari meja 12 ☕

• 2x Kopi Susu Renjana — Rp56.000
• 1x Croissant Butter — Rp18.000

Jenis: Dine-in
Meja: 12
Nama: [isi nama]

Total: Rp74.000
```

`WHATSAPP_NUMBER` di `src/data/shop.ts` sengaja dikosongkan. Selama kosong,
`buildWhatsAppUrl()` mengembalikan `null` dan tombol berubah jadi **Salin pesan**,
disertai keterangan bahwa nomornya belum aktif dan menyebut persis satu variabel yang
perlu diisi untuk mengaktifkannya.

Nomor asli tidak dipakai karena situs publik akan mengundang spam; nomor karangan juga
tidak, karena akan mendarat di HP orang yang tidak tahu apa-apa.

### 3.4 QR dine-in

- `/qr` merender **20 QR SVG di server**, satu per meja, siap cetak.
- Level koreksi kesalahan **M** — stiker meja kena tumpahan dan gesekan; margin
  kesalahan lebih berharga daripada modul yang lebih besar.
- **CSS cetak**: instruksi staf hilang saat dicetak, grid jadi 3 kolom, garis gunting
  putus-putus, `break-inside: avoid` supaya tidak ada QR terbelah dua halaman.
- **Peringatan localhost**: kalau `NEXT_PUBLIC_SITE_URL` belum diset, halaman
  memperingatkan sebelum tinta keluar — stiker yang sudah tertempel tidak bisa
  diperbaiki dari jauh.
- `/order` memvalidasi nomor meja dengan `/^\d{1,3}$/`; di luar itu diperlakukan sebagai
  QR tak terbaca, dengan halaman jelasnya sendiri.

### 3.5 PWA

- Manifest `standalone`, `start_url: "/order"` — yang dipasang ke home screen mendarat
  di halaman pesan, bukan beranda pemasaran.
- `theme_color` roast (`#221914`) supaya menyatu dengan `/order`.
- Ikon 192/512/apple-touch + **maskable 512** dengan safe zone 10% dan latar
  di-*flatten* (transparansi di area aman muncul sebagai lubang saat Android
  menerapkan mask-nya).
- Shortcut: Menu, Lokasi & jam.

### 3.6 Delivery

Section tersendiri (`#delivery`) tepat di atas footer, tampil di `/` dan `/menu`.
Eyebrow "Tersedia di", judul "Nggak sempat mampir?".

Sebelumnya isi ini tersebar di dua tempat — pill kecil di footer dan sheet mobile dari
bar bawah — yang keduanya menaruh delivery sebagai catatan kaki, padahal riset 03
menandainya sebagai jalur konversi tersendiri. Sekarang **satu permukaan kanonik**:
footer menaut ke situ, dan tombol Delivery di bar bawah mobile juga.

Mark-nya **satu tinta, digambar ulang, bukan logo resmi**. Dua alasan:

1. Warna resmi ketiga platform (hijau, hijau, oranye) menabrak palet cream yang dijaga
   di seluruh situs — deret logo satu tinta justru cara majalah mencetak daftar
   penjualnya.
2. Artwork asli pada bisnis fiktif menyiratkan kemitraan yang tidak ada.

Ketiganya bercerita satu hal: **motor · rute · tas belanja**. Mark tidak memikul beban
pengenalan merek karena nama platformnya tercetak di bawahnya dengan huruf display.
Semuanya `currentColor`, jadi ikut warna teks induknya. `platform-mark.tsx` mencatat
persis di mana SVG resmi ditukar kalau situs ini dipakai toko sungguhan — satu file,
bentuk komponennya tidak berubah.

`url` kosong → kartu bukan tautan (jadi tidak terlihat bisa diklik) dengan status
**Demo**, plus satu baris fine print yang menyatakan belum ada toko di platform mana pun.

Di bawah breakpoint `sm` kartunya jadi baris: tiga kolom menyisakan ~106px pada layar
390px, sementara nama platform dicetak `text-h3` yang minimumnya 24px.

---

## 4. Arsitektur

### Data

Tiga file typed, satu sumber kebenaran, tanpa CMS:

| File | Isi |
|---|---|
| `src/data/shop.ts` | Profil, jadwal, pola keramaian, fasilitas, platform delivery, playlist, `WHATSAPP_NUMBER`, `SITE_URL`, `TABLE_COUNT` |
| `src/data/menu.ts` | 16 item + kategori + tag + gambar + kredit; `featuredMenu`, `itemsByCategory()`, `menuPhotoCredits` |
| `src/data/photos.ts` | 7 foto suasana + shot list + kredit fotografer |

### Server vs client

7 komponen client dari 16, sisanya server. Semua komponen ornamen —
`dinkus`, `cut-v60`, `cut-cassette`, `facility-icon`, `platform-mark`,
`location-map` — adalah **SVG inline server-rendered** dengan `currentColor`,
bukan aset raster. Artinya nol permintaan jaringan, dan semuanya ikut berganti
warna sendiri di roast mode.

Yang `"use client"`:

```
cart/cart-bar.tsx · cart/order-sheet.tsx · menu/menu-catalog.tsx
order/order-screen.tsx · qr/print-button.tsx · sticky-order-bar.tsx · lib/cart.tsx
```

Beranda, footer, header, peta, dan lembar QR seluruhnya server component.

### Keranjang — store eksternal, bukan efek

`localStorage` adalah sumber data eksternal. Membacanya lewat `useEffect` berarti render
klien pertama **sengaja salah** lalu dikoreksi — itu bukan sekadar pelanggaran aturan
lint, itu hydration mismatch yang dibayar tiap muat halaman.

```
src/lib/cart-store.ts   state di luar React: subscribe / getSnapshot / getServerSnapshot
src/lib/cart-types.ts   tipe dipisah supaya store tak mengimpor modul client
src/lib/cart.tsx        provider tipis: useSyncExternalStore, nol useEffect
```

`getServerSnapshot()` melayani server **dan** proses hidrasi, jadi markup keduanya tidak
pernah berselisih; `getSnapshot()` baru mengambil alih setelahnya. Snapshot di-cache
karena React membandingkannya secara referensi.

Efek sampingnya: dua `CartProvider` (situs + `/order`) berbagi satu keranjang, dan
listener `storage` membuat tab lain ikut menyesuaikan.

### Komponen `Photo` — satu pintu masuk

Foto tidak pernah dipasang mentah. Dua alasan:

1. **Grading seragam** (`saturate .9 · contrast .96 · brightness 1.02 · sepia .1`) —
   ini yang menyatukan foto dari tujuh fotografer berbeda jadi satu bahasa visual.
2. Selama `src` kosong, yang tampil adalah **kartu shot list**, bukan gambar rusak.

Ditambah lapisan `bg-paper/[0.06]` untuk mengangkat blacks sedikit — kesan film, bukan
digital pekat.

---

## 5. Arah visual — "Warm Editorial"

Referensinya majalah kopi independen, bukan toko online.

### Palet

Diambil dari material kopi asli: roast, kertas, tanah. Rasio pemakaian
**60 paper / 25 ink / 10 accent / 5 penanda**.

| Token | Hex | Peran |
|---|---|---|
| `--color-paper` | `#F5EFE5` | Latar utama (cream) |
| `--color-paper-deep` | `#EDE4D3` | Permukaan sekunder |
| `--color-ink` | `#2A2019` | Teks utama |
| `--color-ink-soft` | `#5C4A3A` | Teks sekunder |
| `--color-coffee` | `#6F4E37` | Tombol sekunder |
| `--color-line` | `#D9CCB8` | Border hairline |
| `--color-accent` | `#C17A3F` | Aksen tunggal (Toffee) |
| `--color-accent-deep` | `#9A5B2A` | Hover / active |
| `--color-rust` | `#B0532F` | Penanda |
| `--color-sage` | `#6B7A52` | Penanda |
| `--color-scrim` | `#2A2019` | Lapisan di balik modal |
| `--color-focus` | `#9A5B2A` | Ring fokus keyboard |

Satu aksen saja. Sisanya netral hangat.

### Tipografi

| Peran | Font | Kenapa |
|---|---|---|
| Display | **Fraunces** | Dipilih justru karena axis `SOFT`/`WONK`/`opsz` — itu yang bikin serif ini punya kepribadian, bukan "serif mewah generik" |
| Body | **Plus Jakarta Sans** | Netral, enak dibaca panjang, punya karakter Indonesia |
| Mono | **Fragment Mono** | Harga, label, angka — memberi kesan tercetak |

Ramp fluid dengan `clamp()`, didefinisikan sebagai token Tailwind
(`text-display-1`, `text-display-2`, `text-h3`, `text-body-lg`, `text-body`,
`text-label`, `text-price`), lengkap dengan `line-height`, `font-weight`, dan
`letter-spacing`-nya masing-masing.

### Permukaan & motion

- Radius kartu **6px** — tegas, bukan pill.
- Bayangan **hangat** (`rgb(42 32 25 / .06)`), bukan abu-abu netral.
- `--ease-tactile: cubic-bezier(0.2, 0, 0, 1)`, durasi 120ms, `active:scale-[0.97]`.
  Terasa "ditekan", bukan mengambang. Tidak ada yang bergerak selamanya.
- **Butiran kertas** — noise SVG `feTurbulence` opacity 0.035, bukan gradient.

### Roast mode

Dark mode hanya hidup di `/order` — layar HP di meja, sore hari. Tidak ada toggle
global; ini bukan preferensi, ini konteks.

Mekanismenya: utility Tailwind v4 merujuk `var(--color-*)`, jadi kelas `.theme-roast`
cukup menimpa nilai tokennya. **Nol komponen yang perlu tahu** dark mode itu ada.

```css
.theme-roast {
  --color-paper: #221914;  --color-paper-deep: #2C2119;
  --color-ink:   #F0E8DA;  --color-ink-soft:   #B8A88F;
  --color-line:  #3A2C22;  --color-scrim:      #120C09;
  --color-focus: #C17A3F;
}
```

`--color-scrim` dipisah dari `--color-ink` justru karena ini: di roast mode `ink`
berubah jadi terang, sementara scrim harus tetap menggelapkan. `--color-on-accent`
ada karena alasan yang sama — lihat §6.

### Aksen — kosakata bengkel cetak

Strukturnya sudah koran; aksennya memperpanjang komitmen itu, bukan menambah
gagasan kedua. Tiap bagian mendapat **perangkat yang berbeda jenisnya**, bukan satu
motif yang diulang: ornamen di mana-mana adalah cara ornamen berhenti berarti —
argumen yang sama yang dulu memangkas eyebrow.

| Lokasi | Aksen | Jenis |
|---|---|---|
| Masthead | Rule ganda + misregistrasi 2px pada wordmark | CSS |
| Hero | 4 badge ikon fasilitas | Ikonografi |
| Cerita | Drop cap + dinkus tiga biji kopi | Tipografi |
| Preview menu | Rule ganda | Struktur |
| Bisa kerja | 6 badge ikon fasilitas | Ikonografi |
| Suasana | Kredit fotografer per foto, mono | Caption editorial |
| Lokasi | Ikon pin · jam · parkir di kolom kanan | Ikonografi |
| Playlist | Cut kaset | Ilustrasi |
| Menu (`/menu`) | Cut V60 di kepala halaman | Ilustrasi |
| Footer | Dinkus | Tipografi |

**Misregistrasi dipakai tepat satu kali** — plat aksen meleset 2px dari plat tinta,
seperti cetak dua warna yang platnya tak presisi. Kalau menyebar, ia berhenti
terbaca sebagai cetakan dan mulai terbaca sebagai bug rendering.

**Badge ikon adalah utang riset, bukan hiasan.** Riset 02 §1 meminta "blok
Work-Friendly dengan 4–6 badge ikon yang langsung terlihat di atas lipatan";
fasilitasnya sejak awal cuma daftar teks.

Dua tempat sengaja tidak diberi aksen baru. Peta sudah punya panah utara dan bar
skala, jadi mawar kompas hanya akan menyesakkan — yang polos adalah kolom
alamatnya, dan itu yang diberi ikon. Empat foto besar juga tidak sepi; yang kosong
adalah ruang di bawahnya, dan itu yang diisi kredit.

**Arsiran woodcut dicoba dan dibuang.** Cut V60 awalnya dirancang berarsir. Pada
ukuran terpasang, arsirannya terbaca sebagai motif pada permukaan corong dan
sebagai goresan pada badan server — bukan sebagai bayangan. Garis bersih juga
lebih jujur: `LocationMap`, mark delivery, dan dinkus semuanya SVG garis tipis,
jadi woodcut akan menjadi bahasa visual keempat. Alasannya dicatat di
`cut-v60.tsx` supaya tak dicoba ulang tanpa tahu.

Aturan yang lahir dari iterasi itu: **ikon yang berhasil punya 2–4 elemen dengan
siluet tegas.** Ikon meja komunal dan non-smoking masing-masing butuh tiga
percobaan sebelum turun ke jumlah itu; lima elemen menyatu jadi gumpalan pada
20px, dan ukuran ikon dinaikkan ke 24px.

### Keputusan anti-slop

Semua ini pilihan sadar untuk menghindari tampilan situs-yang-dibuat-generator:

- **Masthead koran**, bukan nav SaaS. Bentuk wordmark-kiri + link-tengah +
  tombol-kanan terbaca sama di situs apa pun — ia tidak memberi tahu kamu sedang di
  mana. Masthead menggulir pergi; baris tautan 44px yang menempel, dan itu yang membawa
  CTA "Pesan".
- **Eyebrow opsional dan jarang** — hanya 2 yang tersisa di beranda. Kalau tiap section
  berlabel, labelnya berhenti berarti.
- **Grid asimetris** di hero dan preview menu.
- **Peta gambar tangan**, kartu playlist bergaya struk, mark delivery digambar ulang —
  tidak ada embed pihak ketiga yang menyeret paletnya sendiri masuk.
- **Foto stock dikurasi manual**, bukan AI-generated, lalu disatukan lewat grading
  seragam. Kandidat yang menampilkan branding kompetitor, nada biru dingin, atau studio
  putih steril ditolak.

---

## 6. Aksesibilitas

- **Ring fokus** sebagai aturan dasar `:focus-visible`, bukan utility per komponen —
  elemen baru ikut terlindungi tanpa harus diingat. Tidak pernah ditransisikan: ring
  yang memudar berarti pengguna keyboard tidak punya penanda di awal transisi.
- **Kontras ring dihitung, bukan ditebak**: `accent-deep` ≈ 4,7:1 di atas cream, tapi
  cuma ≈ 3,2:1 di atas roast — jadi di roast mode tokennya ditukar ke `accent` (≈ 5:1).

### Tiga kegagalan kontras yang pernah lolos

Dokumen ini sebelumnya menulis "kontras dihitung, bukan ditebak". Untuk ring fokus
itu benar. Untuk tiga pasangan lain **tidak** — ketiganya tak pernah diukur, dan
ketiganya gagal. Ditemukan saat memverifikasi palet kandidat, lalu diperbaiki
(commit `3367ed9`):

| Token di roast | Sebelum | Sekarang | Dipakai sebagai |
|---|---|---|---|
| `accent-deep` | **3,21:1** | 5,99:1 | teks tag menu di `/order` |
| `coffee` | **2,32:1** | 5,48:1 | teks + border tombol sekunder |
| `ink` di atas `accent` | **2,82:1** | 4,64:1 | teks semua tombol utama |

Akarnya satu dan patut diingat: **tema roast menimpa sebagian token, dan token yang
tidak ikut ditimpa mewarisi nilai tema terang.** Yang ketiga paling halus — komponen
menulis `text-ink` di atas `bg-accent`, yang benar selama `ink` gelap; begitu roast
membalik `ink` jadi krem sementara `accent` tetap toffee terang, pasangannya
terbalik menjadi krem-di-atas-toffee.

Perbaikannya token `--color-on-accent`: warna teks untuk permukaan aksen kini
dinyatakan terpisah dari tinta badan, jadi ia ikut berpindah bersama tema alih-alih
diseret olehnya. Dua belas titik panggil berubah; tema terang tampil identik.

**Pelajaran yang berlaku ke depan:** tiap token baru yang dipakai sebagai teks harus
punya nilai roast-nya sendiri, atau diuji terhadap latar roast. Nilai di setiap
komentar `globals.css` adalah hasil hitungan, bukan perkiraan.
- `prefers-reduced-motion: reduce` meruntuhkan semua animasi dan transisi.
- Tabel keramaian memakai `<th scope="col">` / `<th scope="row">` yang benar.
- SVG peta: `role="img"` + `aria-labelledby` ke `<title>` dan `<desc>`.
- Modal: `role="dialog"`, `aria-modal`, tutup dengan Escape, scroll body dikunci.
- Tombol stepper punya `aria-label` bernama item ("Tambah Kopi Susu Renjana").
- Filter kategori pakai `aria-pressed`.
- `lang="id"` di root.

Belum diaudit dengan screen reader sungguhan — lihat §8.

---

## 7. Status kualitas

| Cek | Hasil |
|---|---|
| `npm run build` | ✅ Lolos — 7 rute, TypeScript bersih |
| `npx eslint .` | ✅ Nol issue |
| TypeScript strict | ✅ Nol `any`, nol `@ts-ignore` |
| Audit anti-slop | 0 critical · 0 major · 4 minor |
| Kontras WCAG AA | ✅ Lolos — 3 kegagalan lama diperbaiki, lihat §6 |
| Test otomatis | ❌ Tidak ada |

---

## 8. Batasan & utang

Ditulis terang-terangan supaya reviewer tidak perlu menemukannya sendiri.

### Sengaja demo (bukan bug)

| Hal | Keadaan |
|---|---|
| Nomor WhatsApp | Kosong. Tombol jadi "Salin pesan" + keterangan. Isi satu variabel untuk mengaktifkan. |
| Toko delivery | Tidak ada di platform mana pun. Pill jadi status Demo. |
| Data keramaian | Pola indikatif tetap, bukan real-time. Dinyatakan di UI. |
| Alamat & brand | Fiktif seluruhnya. |
| Mark delivery | Digambar ulang, bukan logo resmi. |

### Belum dikerjakan

| Hal | Dampak |
|---|---|
| **Service worker** | Manifest sudah ada tapi tidak ada SW — klaim "cache menu offline" belum terpenuhi. Ini yang paling besar biayanya. |
| **README** | Masih boilerplate `create-next-app`. Di repo publik, ini hal pertama yang dibaca orang. |
| **`robots.txt` / `sitemap.xml`** | Belum ada. (`/qr` dan `/order` sudah `noindex` lewat metadata.) |
| **Tombol "Pesan" di beranda** | Masih menaut ke `/menu`, belum menambah ke keranjang — kartunya server component. |
| **Test otomatis** | Nol. Verifikasi selama ini manual + build + lint. |
| **Audit screen reader** | Markup-nya sudah disiapkan, tapi belum dijalankan dengan VoiceOver/NVDA sungguhan. |
| **Aksen di layar sempit** | Semua aksen diverifikasi di desktop saja. Cut V60 dan cut kaset disembunyikan di bawah `sm`; badge ikon, drop cap, dan kredit foto ikut tampil di mobile dan belum dilihat langsung. |

### 4 minor dari audit

1. Padding section belum seragam di 6 section.
2. `text-[11px]` / `text-[10px]` dipakai di luar ramp tipografi.
3. `rounded-t-[16px]` di luar token radius.
4. Shorthand `transition` telanjang di ~10 tempat.

### Catatan kecil

- Tipe `MenuTag` mendefinisikan `"Baru"` tapi belum dipakai satu item pun.
- `focus: "center 72%"` pada foto `crema` (sumber potret di bingkai 3/4) belum ditinjau
  visualnya.
- `next.config.ts` masih kosong — belum ada yang perlu dikonfigurasi.

---

## 9. Menjalankan

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run lint
npm run icons        # regenerasi ikon PWA dari public/icon.svg (butuh sharp)
```

### Variabel lingkungan

Satu-satunya. Lihat `.env.example`.

| Nama | Wajib | Guna |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Untuk produksi | Alamat yang ditanam ke QR meja. Default `http://localhost:3000`. |

**Dibaca saat build, bukan saat request** — `/qr` halaman statis, jadi URL-nya ikut
dipanggang ke tiap QR. Mengubah nilainya tidak berpengaruh sampai ada deploy ulang.

Harus domain produksi yang stabil, bukan URL preview per-deploy (URL itu mati begitu
ada deploy berikutnya). Tanpa slash di akhir.

Urutan deploy yang benar:

1. Deploy tanpa env — tidak ada yang rusak, hanya `/qr` yang menanam localhost dan
   halaman itu memperingatkan dirinya sendiri.
2. Catat domain produksi yang stabil.
3. Set `NEXT_PUBLIC_SITE_URL` ke domain itu (Production + Preview).
4. **Redeploy** supaya QR dipanggang ulang.
5. Buka `/qr`, pastikan peringatan merahnya hilang, **baru** cetak.

Langkah 5 bukan formalitas: QR yang salah baru ketahuan setelah 20 stiker tertempel di
meja, dan tidak bisa diperbaiki dari jauh.

### Mengaktifkan pesanan sungguhan

Isi `WHATSAPP_NUMBER` di `src/data/shop.ts` (format internasional tanpa `+`, mis.
`628123456789`). Seluruh alur pesan langsung jadi nyata — tombol "Salin pesan" berubah
jadi "Kirim via WhatsApp" di kedua konteks, tanpa perubahan lain.

---

## 10. Halaman yang perlu dilihat saat review

| URL | Yang diperiksa |
|---|---|
| `/` | Arah visual, hierarki, ritme section |
| `/#delivery` | Deret platform satu tinta di atas footer |
| `/#kerja` | Badge ikon fasilitas — utang riset 02 yang akhirnya dibayar |
| `/menu` | Cut V60 di kepala halaman |
| `/menu` | Katalog, filter menempel, keranjang, sheet pesanan |
| `/order?table=12` | Roast mode, konteks dine-in |
| `/order` | Penanganan QR tak terbaca |
| `/qr` | Lembar cetak — coba **Cmd+P** untuk lihat aturan cetaknya |
| `/styleguide` | Spesimen token: palet, ramp, kontras, tombol, permukaan, roast, motion |

Yang tidak bisa dicek lewat HTML statis dan perlu dicoba manual: keranjang bertahan
setelah refresh, dan keranjang yang sama muncul di tab lain.
