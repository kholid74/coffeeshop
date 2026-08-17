import type { CartLine } from "@/lib/cart-types";

const STORAGE_KEY = "renjana-cart-v1";

export type CartSnapshot = {
  lines: CartLine[];
  customerName: string;
  pickupTime: string;
};

/** Dipakai di server dan saat hidrasi — keduanya harus melihat hal yang sama. */
const EMPTY: CartSnapshot = { lines: [], customerName: "", pickupTime: "" };

/**
 * Store keranjang di luar React.
 *
 * localStorage adalah sumber data eksternal, dan membacanya lewat useEffect
 * berarti render pertama selalu salah lalu dikoreksi. useSyncExternalStore
 * menangani itu secara langsung: getServerSnapshot dipakai di server dan saat
 * hidrasi, getSnapshot setelahnya — jadi markup server dan klien tak pernah
 * berselisih, tanpa satu pun efek.
 *
 * Snapshot di-cache karena React membandingkannya secara referensi; mengembalikan
 * objek baru tiap panggilan akan memicu render tanpa henti.
 */
let snapshot: CartSnapshot = EMPTY;
let loaded = false;

const listeners = new Set<() => void>();

function readStorage(): CartSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CartSnapshot>;
    if (!Array.isArray(parsed.lines)) return null;
    return {
      lines: parsed.lines.filter((l) => typeof l?.id === "string" && typeof l?.qty === "number"),
      customerName: typeof parsed.customerName === "string" ? parsed.customerName : "",
      pickupTime: typeof parsed.pickupTime === "string" ? parsed.pickupTime : "",
    };
  } catch {
    // Storage rusak atau diblokir — keranjang kosong lebih baik daripada halaman mati.
    return null;
  }
}

export function getSnapshot(): CartSnapshot {
  if (!loaded) {
    snapshot = readStorage() ?? EMPTY;
    loaded = true;
  }
  return snapshot;
}

export function getServerSnapshot(): CartSnapshot {
  return EMPTY;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  // Tab lain mengubah keranjang di perangkat yang sama — ikut menyesuaikan.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    snapshot = readStorage() ?? EMPTY;
    loaded = true;
    listeners.forEach((l) => l());
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function commit(next: CartSnapshot): void {
  snapshot = next;
  loaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Mode privat memblokir penulisan — keranjang tetap jalan selama sesi ini.
  }
  listeners.forEach((l) => l());
}

export function addLine(id: string): void {
  const { lines } = getSnapshot();
  const found = lines.find((l) => l.id === id);
  commit({
    ...getSnapshot(),
    lines: found
      ? lines.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
      : [...lines, { id, qty: 1 }],
  });
}

export function setLineQty(id: string, qty: number): void {
  const { lines } = getSnapshot();
  commit({
    ...getSnapshot(),
    lines: qty <= 0 ? lines.filter((l) => l.id !== id) : lines.map((l) => (l.id === id ? { ...l, qty } : l)),
  });
}

export function removeLine(id: string): void {
  const current = getSnapshot();
  commit({ ...current, lines: current.lines.filter((l) => l.id !== id) });
}

export function clearLines(): void {
  commit({ ...getSnapshot(), lines: [] });
}

export function setCustomerName(value: string): void {
  commit({ ...getSnapshot(), customerName: value });
}

export function setPickupTime(value: string): void {
  commit({ ...getSnapshot(), pickupTime: value });
}
