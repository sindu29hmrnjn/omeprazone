import { expect, test } from "@playwright/test";
import { bukaMenu, mulaiShift, siapkanPenyimpanan } from "../helpers";

test.beforeEach(async ({ page }) => {
  await siapkanPenyimpanan(page);
});

// Regresi: membuka aplikasi Status di HP dulu membuat halaman berhenti dengan
// "This page couldn't load" (render ulang tanpa henti) di mode "7 Hari di Apotek".
// Mode itu kini disembunyikan dari menu (TAMPILKAN_MODE_LAMA = false), jadi aplikasi Status
// diuji di level materi yang menjadi alur utama.
test("HP: aplikasi Status terbuka di level materi tanpa error", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await bukaMenu(page);
  await mulaiShift(page, { materi: 2 });

  await page.locator('[data-ui="tombol-ponsel"]').click();
  const ponsel = page.locator('[data-ui="ponsel"]');
  await expect(ponsel).toBeVisible();
  await ponsel.locator('[data-apl="status"]').click();
  await expect(ponsel.getByRole("heading", { name: "Status Shift" })).toBeVisible();
  await page.waitForTimeout(500);
  await expect(ponsel.getByRole("heading", { name: "Status Shift" })).toBeVisible();
  expect(errors).toEqual([]);
});
