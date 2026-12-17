import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";

// Fraunces dipilih justru karena axis SOFT/WONK — itu yang bikin serif ini
// punya kepribadian, bukan "serif mewah generik" (riset 08 §2).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kopi Renjana — Kopi serius, suasana santai.",
  description:
    "Specialty coffee buat kamu yang kerja, nongkrong, atau sekadar butuh alasan keluar rumah.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  applicationName: "Kopi Renjana",
  appleWebApp: { capable: true, title: "Kopi Renjana", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

/** Warna bilah status ikut halaman: kertas di situs, roast di layar meja. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5EFE5" },
    { media: "(prefers-color-scheme: dark)", color: "#221914" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${jakarta.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
