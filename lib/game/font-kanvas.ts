/**
 * Font teks kanvas = huruf biasa yang sama dengan teks isi (bawaan sistem, mudah dibaca).
 * Nama keluarga dibaca sekali dari variabel CSS `--font-teks`, lalu `document.fonts.load()`
 * ditunggu sebelum teks kanvas digambar (tanpa getComputedStyle per frame).
 */
let keluarga = "sans-serif";
let siap = false;
let janji: Promise<void> | null = null;

export function fontKanvas(ukuranPx: number, tebal: "bold" | "normal" = "bold"): string {
  return `${tebal} ${ukuranPx}px ${keluarga}`;
}

export function fontKanvasSiap(): boolean {
  return siap;
}

export function siapkanFontKanvas(): Promise<void> {
  if (janji) return janji;
  if (typeof document === "undefined") return Promise.resolve();
  const varCss = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-teks")
    .trim();
  const fam = varCss || getComputedStyle(document.body).fontFamily || "sans-serif";
  janji = (async () => {
    try {
      if (document.fonts?.load) {
        await Promise.race([
          document.fonts.load(`700 12px ${fam}`),
          new Promise((r) => setTimeout(r, 3000)),
        ]);
      }
    } catch {
      // gagal → tetap pakai fallback
    }
    keluarga = `${fam}, sans-serif`;
    siap = true;
  })();
  return janji;
}
