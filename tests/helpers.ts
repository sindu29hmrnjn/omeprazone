import { expect, type Page } from "@playwright/test";

export interface OmzState {
  x: number; y: number; moving: boolean; analog: boolean; clock: number;
  stats: { tenaga: number; stamina: number; moral: number; uang: number; kacau: number };
  served: number; mistakes: number; queued: number; ended: boolean; paused: boolean;
  modal: string; task: string; score: number | null; earlyReason: string | null;
  kamera: { x: number; y: number; skala: number; lebar: number; tinggi: number };
  pemandu: number;
  ruang: string;
  /** Materi & level yang dimainkan (null di tutorial). */
  materi: number | null;
  level: number | null;
}

/** Siapkan localStorage: lewati tawaran tutorial & bisukan suara agar tes deterministik. */
export async function siapkanPenyimpanan(page: Page, extra: Record<string, string> = {}) {
  await page.addInitScript((kv) => {
    try {
      if (!sessionStorage.getItem("__omz_init")) {
        sessionStorage.setItem("__omz_init", "1");
        localStorage.setItem("fc_tutorial_status_v1", "dilewati");
        localStorage.setItem("fc_muted_v1", "1");
        for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v);
      }
    } catch {}
  }, extra);
}

/**
 * Buka pembuka statis lalu tekan SAYA SUDAH SIAP; halaman game (/main) langsung masuk menu
 * setelah aset siap tanpa menekan SIAP kedua kali.
 */
export async function bukaMenu(page: Page, query = "e2e=1&events=0") {
  await page.goto(`/?${query}`);
  const siap = page.getByRole("link", { name: /SAYA SUDAH SIAP/i });
  await expect(siap).toBeVisible();
  await siap.click();
  await page.waitForURL(/\/main/);
  await expect(page.getByRole("button", { name: /MULAI MAIN/i })).toBeVisible({ timeout: 80_000 });
}

/**
 * Alur Pemilihan Materi: MULAI MAIN → Atur Permainan (karakter & materi) → Baca Materi →
 * Materi Terpilih → Mulai Level N → stage Kasir.
 */
export async function mulaiShift(
  page: Page,
  opsi: { karakter?: "susi" | "sensei"; materi?: 1 | 2 | 3 | 4 | 5 | 6 } = {},
) {
  await page.getByRole("button", { name: /MULAI MAIN/i }).click();
  await expect(page.locator('[data-ui="atur-permainan"]')).toBeVisible();
  if (opsi.karakter) await page.locator(`[data-karakter="${opsi.karakter}"]`).click();
  if (opsi.materi) await page.locator(`[data-ui="pilih-materi"] [data-materi="${opsi.materi}"]`).click();
  await page.locator('[data-ui="tombol-baca-materi"]').click();
  await expect(page.locator('[data-ui="materi-terpilih"]')).toBeVisible();
  await page.locator('[data-ui="tombol-mulai-level"]').click();
  await page.waitForFunction(() => Boolean((window as unknown as { __omz?: unknown }).__omz));
}

export function state(page: Page): Promise<OmzState> {
  return page.evaluate(() => (window as unknown as { __omz: { state: () => OmzState } }).__omz.state());
}
