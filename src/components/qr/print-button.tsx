"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="mt-6 rounded-card bg-accent px-6 py-3 font-medium text-on-accent transition duration-[120ms] ease-tactile active:scale-[0.97]"
    >
      Cetak lembar ini
    </button>
  );
}
