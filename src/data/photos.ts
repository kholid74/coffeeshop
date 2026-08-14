/**
 * Shot list riset 08 §3. `src` diisi setelah foto masuk ke /public/photos;
 * selama kosong, komponen Photo menampilkan kartu shot list, bukan gambar rusak.
 * `credit` wajib diisi bersamaan dengan src — muncul di footer.
 */
export type Shot = {
  shot: string;
  alt: string;
  src?: string;
  credit?: { author: string; url: string };
};

const shots = {
  hero: {
    shot: "Barista menarik shot, uap backlit jendela",
    alt: "Barista menarik shot espresso di dekat jendela",
  },
  crema: {
    shot: "Crema macro, top-down",
    alt: "Permukaan crema espresso dari atas",
  },
  hands: {
    shot: "Tangan menuang latte art",
    alt: "Tangan barista menuang susu membentuk latte art",
  },
  workspace: {
    shot: "Space bisa kerja — meja kayu, cahaya jendela",
    alt: "Meja kayu dengan laptop dan kopi di dekat jendela",
  },
  texture: {
    shot: "Tekstur cup keramik & serat kayu",
    alt: "Cangkir keramik di atas meja kayu bertekstur",
  },
  community: {
    shot: "Orang asli tertawa candid",
    alt: "Beberapa orang mengobrol di meja komunal",
  },
  beans: {
    shot: "Bag beans kraft di atas kayu",
    alt: "Kemasan biji kopi kraft di atas meja kayu",
  },
} satisfies Record<string, Shot>;

/** Nama key tetap terjaga, tapi tiap entri bertipe Shot penuh — `src` dan
 *  `credit` boleh diisi belakangan tanpa mengubah pemanggilnya. */
export const photos: Record<keyof typeof shots, Shot> = shots;
