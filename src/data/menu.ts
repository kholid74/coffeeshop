/**
 * Katalog menu. Satu sumber kebenaran untuk homepage, /menu, dan /order.
 * Kalau nanti pindah ke CMS, cukup jaga bentuk tipe ini dan komponen tak berubah.
 */
export const categories = ["Kopi", "Non-Kopi", "Pastry", "Makanan", "Beans"] as const;

export type Category = (typeof categories)[number];

export type MenuTag = "Signature" | "Seasonal" | "Manual Brew" | "Baru";

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  tag?: MenuTag;
  /** Path di /public. Kosong = kartu tampil tanpa foto, bukan foto rusak. */
  image?: string;
  /** Naik ke preview homepage. */
  featured?: boolean;
};

export const menu: MenuItem[] = [
  {
    id: "kopi-susu-renjana",
    name: "Kopi Susu Renjana",
    category: "Kopi",
    price: 28000,
    description:
      "Espresso, susu segar, gula aren dari Ciamis. Manisnya berhenti sebelum bikin eneg.",
    tag: "Signature",
    featured: true,
  },
  {
    id: "es-kopi-pandan",
    name: "Es Kopi Pandan",
    category: "Kopi",
    price: 32000,
    description: "Pandan asli diseduh, bukan sirup. Cuma sampai akhir bulan.",
    tag: "Seasonal",
    featured: true,
  },
  {
    id: "v60-gayo-wine",
    name: "V60 Gayo Wine",
    category: "Kopi",
    price: 38000,
    description:
      "Natural process dari Takengon. Rasanya memang seperti anggur — bukan istilah marketing, itu betulan buahnya.",
    tag: "Manual Brew",
    featured: true,
  },
  {
    id: "americano",
    name: "Americano",
    category: "Kopi",
    price: 22000,
    description: "Dua shot, air panas. Kalau mau dingin bilang saja, esnya kami pisah.",
  },
  {
    id: "latte",
    name: "Latte",
    category: "Kopi",
    price: 30000,
    description: "Susu full cream, latte art seadanya tapi rasanya konsisten.",
  },
  {
    id: "tubruk-rumahan",
    name: "Tubruk Rumahan",
    category: "Kopi",
    price: 18000,
    description: "Robusta digiling kasar, diseduh langsung di gelas. Kopi yang diminum ibu kami.",
  },
  {
    id: "cokelat-panas",
    name: "Cokelat Panas",
    category: "Non-Kopi",
    price: 28000,
    description: "Cokelat batang dari Glenmore dilelehkan, bukan bubuk instan.",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "Non-Kopi",
    price: 32000,
    description: "Ceremonial grade, tanpa tambahan gula. Manisnya dari susu saja.",
  },
  {
    id: "es-teh-melati",
    name: "Es Teh Melati",
    category: "Non-Kopi",
    price: 15000,
    description: "Teh melati diseduh pagi, didinginkan. Gratis refill kalau kamu kerja seharian.",
  },
  {
    id: "croissant-butter",
    name: "Croissant Butter",
    category: "Pastry",
    price: 18000,
    description: "Dipanggang ulang tiap pesanan, jadi tunggu lima menit. Sepadan.",
    featured: true,
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au Chocolat",
    category: "Pastry",
    price: 24000,
    description: "Dua batang cokelat di dalam. Habis sebelum jam dua, biasanya.",
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    category: "Pastry",
    price: 22000,
    description: "Pisang yang sudah kelewat matang — memang itu rahasianya.",
  },
  {
    id: "nasi-ayam-sambal-matah",
    name: "Nasi Ayam Sambal Matah",
    category: "Makanan",
    price: 45000,
    description: "Porsi orang kerja, bukan porsi foto. Pedasnya bisa diatur.",
  },
  {
    id: "toast-alpukat",
    name: "Toast Alpukat",
    category: "Makanan",
    price: 38000,
    description: "Roti sourdough, alpukat mentega, telur setengah matang.",
  },
  {
    id: "beans-gayo-wine-250",
    name: "Gayo Wine 250g",
    category: "Beans",
    price: 120000,
    description: "Natural, roast light. Kami tulis tanggal sangrainya di label, bukan tanggal kedaluwarsa.",
  },
  {
    id: "beans-toraja-sapan-250",
    name: "Toraja Sapan 250g",
    category: "Beans",
    price: 110000,
    description: "Washed, roast medium. Cocok buat tubruk dan V60 sekaligus.",
  },
];

export const featuredMenu = menu.filter((item) => item.featured);

export function itemsByCategory(category: Category): MenuItem[] {
  return menu.filter((item) => item.category === category);
}
