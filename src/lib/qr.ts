import QRCode from "qrcode";
import { SITE_URL } from "@/data/shop";

export function orderUrlFor(table: number): string {
  return `${SITE_URL.replace(/\/$/, "")}/order?table=${table}`;
}

/**
 * SVG mentah tanpa atribut ukuran, supaya CSS yang menentukan besarnya.
 * Level koreksi M: stiker meja kena tumpahan kopi dan gesekan, margin kesalahan
 * lebih berharga daripada modul yang lebih besar.
 */
export async function qrSvgFor(table: number): Promise<string> {
  const svg = await QRCode.toString(orderUrlFor(table), {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 0,
    color: { dark: "#2A2019", light: "#0000" },
  });

  return svg.replace(/<svg([^>]*)width="[^"]*"\s*height="[^"]*"/, "<svg$1");
}
