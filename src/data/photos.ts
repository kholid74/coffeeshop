/**
 * Shot list riset 08 §3, diisi foto Unsplash yang dikurasi manual.
 * Semua lewat komponen Photo supaya kena grading yang sama — itu yang menyatukan
 * foto dari tujuh fotografer berbeda jadi satu bahasa visual.
 * `focus` dipakai kalau titik penting foto tidak di tengah bingkai.
 */
export type Shot = {
  shot: string;
  alt: string;
  src?: string;
  /** CSS object-position. Default center. */
  focus?: string;
  credit?: { author: string; url?: string };
};

const shots = {
  hero: {
    shot: "Barista menarik shot, uap backlit jendela",
    alt: "Barista meracik kopi di balik meja bar, di depan jendela tinggi",
    src: "/photos/hero.jpg",
    credit: {
      author: "Palina Kharlanovich",
      url: "https://unsplash.com/photos/barista-working-at-a-counter-with-coffee-machines--TdblSFFK40",
    },
  },
  crema: {
    shot: "Es kopi susu, cahaya sore",
    alt: "Es kopi susu dalam gelas tinggi di atas meja gelap",
    src: "/photos/crema.jpg",
    focus: "center 72%",
    credit: { author: "pariwat pannium" },
  },
  hands: {
    shot: "Tangan menuang latte art",
    alt: "Tangan menuang susu ke cangkir keramik hijau membentuk latte art",
    src: "/photos/hands.jpg",
    credit: {
      author: "Louis Hansel",
      url: "https://unsplash.com/photos/person-pouring-coffee-on-cup-vD9gZXbmRP4",
    },
  },
  workspace: {
    shot: "Space bisa kerja — meja panjang, cahaya jendela",
    alt: "Meja panjang menghadap jendela dengan kursi kayu dan tumpukan buku",
    src: "/photos/workspace.jpg",
    credit: { author: "Di_An_h", url: "https://unsplash.com/@di_an_h" },
  },
  texture: {
    shot: "Sudut ruangan — kayu, dinding krem, lantai tegel",
    alt: "Sudut ruangan hangat dengan kursi kayu, dinding krem, dan lantai tegel",
    src: "/photos/texture.jpg",
    credit: { author: "Finn", url: "https://unsplash.com/@finn_staygold" },
  },
  community: {
    shot: "Orang asli, candid, dari atas",
    alt: "Dua orang mengobrol di meja kayu dilihat dari atas, lantai tegel bermotif",
    src: "/photos/community.jpg",
    credit: {
      author: "Johan Mouchet",
      url: "https://unsplash.com/photos/two-people-sitting-at-a-cafe-table-5ZiegzbHGak",
    },
  },
  beans: {
    shot: "Biji kopi & kertas di atas kayu",
    alt: "Karung biji kopi dan lembar kertas di atas meja kayu gelap, dilihat dari atas",
    src: "/photos/beans.jpg",
    credit: {
      author: "Sergey Kotenev",
      url: "https://unsplash.com/photos/a-wooden-table-topped-with-two-bags-of-coffee-beans-ChfwQsp_JBA",
    },
  },
} satisfies Record<string, Shot>;

/** Nama key tetap terjaga, tapi tiap entri bertipe Shot penuh — `src` dan
 *  `credit` boleh diisi belakangan tanpa mengubah pemanggilnya. */
export const photos: Record<keyof typeof shots, Shot> = shots;
