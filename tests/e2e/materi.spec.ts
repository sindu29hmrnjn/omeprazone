import { expect, type Page, test } from "@playwright/test";
import { DAFTAR_GOLONGAN, DAFTAR_MATERI, DAFTAR_SUMBER, DAFTAR_TANDA_P } from "../../lib/data/materi";
import { bukaMenu, siapkanPenyimpanan, state } from "../helpers";

type Omz = { advance: (s: number) => void; state: () => { clock: number; stats: { tenaga: number } } };

test.beforeEach(async ({ page }) => {
  await siapkanPenyimpanan(page);
});

const omzState = (page: Page) =>
  page.evaluate(() => (window as unknown as { __omz: Omz }).__omz.state());
const omzMaju = (page: Page, detik: number) =>
  page.evaluate((d) => (window as unknown as { __omz: Omz }).__omz.advance(d), detik);

test("keenam materi bisa dipilih, dibaca, lalu dimulai sebagai level yang sesuai", async ({ page }) => {
  test.setTimeout(240_000);
  await bukaMenu(page);
  await page.getByRole("button", { name: /MULAI MAIN/i }).click();

  for (const materi of DAFTAR_MATERI) {
    const n = materi.nomor;
    const atur = page.locator('[data-ui="atur-permainan"]');
    await expect(atur).toBeVisible();
    await expect(atur.locator('[data-ui="pilih-materi"] [data-materi]')).toHaveCount(6);
    // Semua kartu "Belum dimainkan" (skor per materi dikerjakan terpisah)
    await expect(atur.locator('[data-ui="status-materi"]', { hasText: "Belum dimainkan" })).toHaveCount(6);

    const kartu = atur.locator(`[data-ui="pilih-materi"] [data-materi="${n}"]`);
    await kartu.click();
    await expect(kartu).toHaveAttribute("data-selected", "true");
    await expect(kartu).toContainText(`Materi ${n} · Level ${n}`);
    await expect(page.locator('[data-ui="ringkasan-materi"]')).toHaveText(
      `Materi ${n} · ${materi.judul} · Level ${n}`,
    );

    await page.locator('[data-ui="tombol-baca-materi"]').click();
    const layar = page.locator('[data-ui="materi-terpilih"]');
    await expect(layar).toHaveAttribute("data-materi", String(n));
    await expect(layar.getByRole("heading", { level: 1 })).toHaveText(`Materi ${n}: ${materi.judul}`);
    await expect(layar).toContainText("BACA MATERI SEBELUM MELAYANI PELANGGAN");
    await expect(layar).toContainText(materi.tujuan);
    await expect(layar).toContainText(materi.pengertian);
    for (const t of materi.tandaKhusus) await expect(layar).toContainText(t.teks);
    await expect(layar).toContainText(materi.tandaPeringatan);
    for (const c of materi.contohObat) await expect(layar).toContainText(c);
    for (const x of materi.ingatSaatMelayani) {
      await expect(layar.locator('[data-ui="ingat-saat-melayani"]')).toContainText(x);
    }
    await expect(layar.locator("[data-logo]")).toHaveCount(materi.tandaKhusus.length);
    // Materi 3: keenam kotak P No. 1–6 dalam grid
    await expect(layar.locator("[data-tanda-p]")).toHaveCount(n === 3 ? 6 : 0);

    const mulai = page.locator('[data-ui="tombol-mulai-level"]');
    await expect(mulai).toHaveText(`Mulai Level ${n}`);
    await mulai.click();
    await page.waitForFunction(() => Boolean((window as unknown as { __omz?: unknown }).__omz));
    await expect.poll(async () => {
      const s = await state(page);
      return [s.materi, s.level, s.ruang];
    }).toEqual([n, n, "kasir"]);
    await expect(page.locator('[data-ui="hud-level"]')).toContainText(`Level ${n}`);

    // Kembali ke Atur Permainan lewat menu jeda → "Ganti Materi"
    await page.locator('[data-ui="tombol-jeda"]').click();
    await page.locator('[data-ui="tombol-ganti-materi-jeda"]').click();
  }
  await expect(page.locator('[data-ui="atur-permainan"]')).toBeVisible();
});

test("Buku Saku: menu, layar materi, dan saat bermain (tombol & R); permainan berhenti", async ({ page }) => {
  test.setTimeout(120_000);
  await bukaMenu(page);
  const buku = page.locator('[data-ui="buku-saku"]');

  // 1) Menu utama: tombol
  await page.locator('[data-ui="tombol-buku-saku-menu"]').click();
  await expect(buku).toBeVisible();
  await expect(buku).toHaveAttribute("data-dijeda", "false");
  await expect(page.locator('[data-ui="label-dijeda"]')).toHaveCount(0);
  await expect(buku.locator("nav [data-golongan]")).toHaveCount(DAFTAR_GOLONGAN.length + 2);
  for (const g of DAFTAR_GOLONGAN) {
    await buku.locator(`nav [data-golongan="${g.id}"]`).click();
    const isi = buku.locator(`[data-halaman="${g.id}"]`);
    await expect(isi.getByRole("heading", { level: 3 })).toHaveText(g.nama);
    await expect(isi).toContainText(g.pengertian);
    await expect(isi).toContainText(g.perluResep.teks);
    await expect(isi).toContainText(g.tempatMemperoleh);
    await expect(isi.locator(`[data-logo="${g.logo}"]`)).toHaveCount(1);
  }
  await buku.locator('nav [data-golongan="tanda_p"]').click();
  await expect(buku.locator('[data-halaman="tanda_p"] [data-tanda-p]')).toHaveCount(DAFTAR_TANDA_P.length);
  for (const p of DAFTAR_TANDA_P) await expect(buku).toContainText(p.arti);
  await buku.locator('nav [data-golongan="sumber"]').click();
  await expect(buku.locator('[data-halaman="sumber"] li')).toHaveCount(DAFTAR_SUMBER.length);
  await page.locator('[data-ui="tombol-tutup-buku-saku"]').click();
  await expect(buku).toHaveCount(0);

  // 2) Menu utama: R membuka, Esc menutup
  await page.keyboard.press("KeyR");
  await expect(buku).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(buku).toHaveCount(0);

  // 3) Layar materi: tombol "Buka Buku Saku", R menutup, tetap di layar materi
  await page.getByRole("button", { name: /MULAI MAIN/i }).click();
  await page.locator('[data-ui="tombol-baca-materi"]').click();
  await page.locator('[data-ui="tombol-buka-buku-saku"]').click();
  await expect(buku).toBeVisible();
  await page.keyboard.press("KeyR");
  await expect(buku).toHaveCount(0);
  await expect(page.locator('[data-ui="materi-terpilih"]')).toBeVisible();

  // 4) Saat bermain: tombol HUD → "PERMAINAN DIJEDA", engine berhenti total
  await page.locator('[data-ui="tombol-mulai-level"]').click();
  await page.waitForFunction(() => Boolean((window as unknown as { __omz?: unknown }).__omz));
  const awal = (await omzState(page)).clock;
  await expect.poll(async () => {
    await omzMaju(page, 2);
    return (await omzState(page)).clock;
  }).toBeGreaterThan(awal);

  await page.locator('[data-ui="tombol-buku-saku"]').click();
  await expect(buku).toBeVisible();
  await expect(buku).toHaveAttribute("data-dijeda", "true");
  await expect(page.locator('[data-ui="label-dijeda"]')).toHaveText("PERMAINAN DIJEDA");
  const beku = await omzState(page);
  await omzMaju(page, 5);
  await page.waitForTimeout(1200);
  const masihBeku = await omzState(page);
  expect(masihBeku.clock).toBe(beku.clock);
  expect(masihBeku.stats.tenaga).toBe(beku.stats.tenaga);
  await page.keyboard.press("Escape");
  await expect(buku).toHaveCount(0);
  await omzMaju(page, 2);
  expect((await omzState(page)).clock).toBeGreaterThan(beku.clock);

  // 5) Saat bermain: R membuka & menutup
  await page.keyboard.press("KeyR");
  await expect(buku).toBeVisible();
  const beku2 = (await omzState(page)).clock;
  await omzMaju(page, 5);
  expect((await omzState(page)).clock).toBe(beku2);
  await page.keyboard.press("KeyR");
  await expect(buku).toHaveCount(0);
  expect((await state(page)).paused).toBe(false);
});
