import type { FacilityIconName } from "@/components/facility-icon";

/**
 * Profil toko. Semua fiktif — ini showcase, bukan bisnis yang berdiri.
 * Nomor WA sengaja kosong: tombol pesan masuk mode demo selama nilainya "".
 * Isi satu baris ini dan seluruh alur pesan langsung jadi nyata.
 */
export const WHATSAPP_NUMBER = "";

/**
 * Alamat situs yang ditanam ke QR meja. QR dicetak sekali dan menempel berbulan-bulan,
 * jadi nilainya harus URL produksi — bukan localhost yang mati begitu dev server berhenti.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Jumlah meja yang dicetak QR-nya. */
export const TABLE_COUNT = 20;

export const shop = {
  name: "Kopi Renjana",
  tagline: "Kopi serius, suasana santai.",
  subTagline:
    "Specialty coffee buat kamu yang kerja, nongkrong, atau sekadar butuh alasan keluar rumah.",
  address: {
    street: "Jl. Cimanuk No. 14",
    area: "Citarum, Bandung Wetan",
    city: "Bandung 40115",
  },
  parking: "Motor muat belasan di halaman. Mobil 4 slot, sisanya on-street depan gang.",
  instagram: "@kopirenjana",
} as const;

export type DaySchedule = {
  day: string;
  short: string;
  open: string;
  close: string;
};

export const schedule: DaySchedule[] = [
  { day: "Senin", short: "Sen", open: "07:00", close: "22:00" },
  { day: "Selasa", short: "Sel", open: "07:00", close: "22:00" },
  { day: "Rabu", short: "Rab", open: "07:00", close: "22:00" },
  { day: "Kamis", short: "Kam", open: "07:00", close: "22:00" },
  { day: "Jumat", short: "Jum", open: "07:00", close: "23:00" },
  { day: "Sabtu", short: "Sab", open: "08:00", close: "23:00" },
  { day: "Minggu", short: "Min", open: "08:00", close: "21:00" },
];

/**
 * Pola keramaian indikatif — bukan status real-time.
 * Riset 02 menolak angka occupancy palsu; ini pola tetap, dan memang begitu adanya.
 * level: 1 lega · 2 sedang · 3 ramai
 */
export type CrowdSlot = { label: string; weekday: 1 | 2 | 3; weekend: 1 | 2 | 3 };

export const crowdPattern: CrowdSlot[] = [
  { label: "07–10", weekday: 1, weekend: 1 },
  { label: "10–14", weekday: 1, weekend: 2 },
  { label: "14–17", weekday: 2, weekend: 3 },
  { label: "17–20", weekday: 3, weekend: 3 },
  { label: "20–tutup", weekday: 2, weekend: 3 },
];

export const crowdLegend: Record<1 | 2 | 3, string> = {
  1: "Lega",
  2: "Sedang",
  3: "Ramai",
};

export type Facility = {
  label: string;
  detail: string;
  /** Kunci ikon — riset 02 meminta badge ikon, bukan daftar teks polos. */
  icon: FacilityIconName;
};

export const facilities: Facility[] = [
  { icon: "wifi", label: "WiFi 100 Mbps", detail: "Dua router, satu khusus area kerja. SSID: renjana-kerja" },
  { icon: "power", label: "Colokan tiap meja", detail: "Termasuk meja komunal. Bawa adaptor sendiri kalau kepala colokannya besar" },
  { icon: "quiet", label: "Area quiet", detail: "Lantai dua, tanpa musik keras. Telepon dialihkan ke teras" },
  { icon: "table", label: "Meja komunal 8 kursi", detail: "Buat kerja bareng atau meeting kecil" },
  { icon: "smoke", label: "Non-smoking di dalam", detail: "Smoking area di teras belakang" },
  { icon: "parking", label: "Parkir motor & mobil", detail: shop.parking },
];

export type DeliveryPlatform = {
  name: string;
  /** Kosong = belum ada toko. Tombol jadi demo, bukan tautan mati. */
  url: string;
};

export const deliveryPlatforms: DeliveryPlatform[] = [
  { name: "GoFood", url: "" },
  { name: "GrabFood", url: "" },
  { name: "ShopeeFood", url: "" },
];

export type Track = {
  title: string;
  artist: string;
  duration: string;
};

/** Playlist nyata, kurasi nyata — cuma tokonya yang fiktif. */
export const playlist = {
  title: "Renjana — Senin Pagi",
  note: "Yang kami putar sebelum jam sepuluh, waktu mesin masih panas dan tamu masih sedikit.",
  spotifyUrl: "https://open.spotify.com/genre/coffee-page",
  tracks: [
    { title: "Sunset Lover", artist: "Petit Biscuit", duration: "3:57" },
    { title: "Ikson — Anywhere", artist: "Ikson", duration: "3:22" },
    { title: "Sedih Tak Berujung", artist: "Fourtwnty", duration: "4:12" },
    { title: "Coffee", artist: "beabadoobee", duration: "3:09" },
    { title: "Kepada Hati", artist: "Yura Yunita", duration: "4:01" },
    { title: "Blue in Green", artist: "Miles Davis", duration: "5:37" },
    { title: "Pulang", artist: "Float", duration: "4:28" },
  ] satisfies Track[],
};
