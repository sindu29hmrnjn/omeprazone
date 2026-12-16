/**
 * Potret bicara setengah badan milik pemilik, plus dukungan potret ekspresi (wajah kesal/lelah).
 * Saat ini tidak ada karakter aktif yang punya varian ekspresi, jadi semua potret memakai wajah biasa;
 * tambahkan id ke `POTRET_BEREKSPRESI` bila berkas `<id>-talk-emotion.webp` untuk karakter aktif tersedia.
 */
export type EkspresiPotret = "biasa" | "kesal";

/** Potret yang punya varian `<id>-talk-emotion.webp` (8 frame @ 176×176). */
export const POTRET_BEREKSPRESI: ReadonlySet<string> = new Set<string>();

/** Berkas potret bicara; Kahoca tidak pernah memakai ekspresi kesal. */
export function srcPotret(id: string, ekspresi: EkspresiPotret = "biasa"): string {
  const pakaiEkspresi = ekspresi === "kesal" && id !== "kahoca" && POTRET_BEREKSPRESI.has(id);
  return `/assets/portraits/${id}-talk${pakaiEkspresi ? "-emotion" : ""}.webp`;
}
