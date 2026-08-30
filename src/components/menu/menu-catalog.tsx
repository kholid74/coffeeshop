"use client";

import { useMemo, useState } from "react";
import { categories, menu, type Category } from "@/data/menu";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { Photo } from "@/components/photo";

type Filter = Category | "Semua";

const filters: Filter[] = ["Semua", ...categories];

/**
 * Filter menempel tepat di bawah chrome yang ada di atasnya, dan tiap halaman
 * mengumumkan tingginya sendiri lewat --sticky-offset. Sebelumnya angkanya
 * dititipkan lewat prop, jadi mengubah padding header diam-diam merusak
 * penjajaran di sini.
 */
export function MenuCatalog() {
  const [active, setActive] = useState<Filter>("Semua");
  const cart = useCart();

  const groups = useMemo(() => {
    const shown = active === "Semua" ? categories : [active];
    return shown.map((category) => ({
      category,
      items: menu.filter((item) => item.category === category),
    }));
  }, [active]);

  const qtyOf = (id: string) => cart.lines.find((l) => l.id === id)?.qty ?? 0;

  return (
    <div className="pb-28">
      {/* Filter menempel di bawah header supaya kategori tetap terjangkau
          sambil menggulir katalog panjang. */}
      <div className="sticky top-[var(--sticky-offset,0px)] z-30 -mx-6 border-b border-line bg-paper/95 px-6 py-3 sm:-mx-10 sm:px-10">
        <ul className="flex gap-2 overflow-x-auto">
          {filters.map((f) => {
            const isActive = f === active;
            return (
              <li key={f}>
                <button
                  type="button"
                  onClick={() => setActive(f)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 font-mono text-label uppercase whitespace-nowrap transition duration-[120ms] ease-tactile active:scale-[0.97] ${
                    isActive
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink-soft hover:border-accent hover:text-accent-deep"
                  }`}
                >
                  {f}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-12 flex flex-col gap-16">
        {groups.map(({ category, items }) => (
          <section key={category}>
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h2 className="font-display text-display-2">{category}</h2>
              <span className="font-mono text-label uppercase text-ink-soft">{items.length} item</span>
            </div>

            {/* Baris, bukan kartu seragam — terbaca seperti daftar menu cetak. */}
            <ul className="divide-y divide-line">
              {items.map((item) => {
                const qty = qtyOf(item.id);
                return (
                  <li key={item.id} className="flex items-start gap-4 py-6 sm:gap-5">
                    <Photo
                      src={item.image}
                      alt={item.name}
                      shot={item.name}
                      sizes="112px"
                      className="h-20 w-20 shrink-0 sm:h-28 sm:w-28"
                    />

                    {/* Harga & tombol tinggal di barisnya sendiri. Sebelumnya mereka berbagi
                        baris dengan judul yang boleh menyusut, jadi di layar sempit keduanya
                        saling tindih alih-alih membungkus. */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-h3">{item.name}</h3>
                        {item.tag ? (
                          <span className="font-mono text-label uppercase text-accent-deep">{item.tag}</span>
                        ) : null}
                      </div>
                      <p className="mt-2 max-w-prose text-ink-soft">{item.description}</p>

                      <div className="mt-3 flex items-center gap-4">
                        <span className="font-mono text-price">{formatRupiah(item.price)}</span>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => cart.add(item.id)}
                            className="ml-auto rounded-card bg-accent px-4 py-2 font-mono text-label uppercase text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
                          >
                            Pesan
                          </button>
                        ) : (
                          <span className="ml-auto flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Kurangi ${item.name}`}
                              onClick={() => cart.setQty(item.id, qty - 1)}
                              className="h-9 w-9 rounded-card border border-line font-mono transition duration-[120ms] ease-tactile active:scale-[0.97]"
                            >
                              −
                            </button>
                            <span className="w-6 text-center font-mono text-price">{qty}</span>
                            <button
                              type="button"
                              aria-label={`Tambah ${item.name}`}
                              onClick={() => cart.add(item.id)}
                              className="h-9 w-9 rounded-card border border-line font-mono transition duration-[120ms] ease-tactile active:scale-[0.97]"
                            >
                              +
                            </button>
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
