/**
 * Potongan teks Bahasa Indonesia khusus layar pembuka & penjaga orientasi agar bundel JS awal
 * tidak memuat seluruh kamus gameplay (`id.ts`, ~59 KB) sebelum pemain masuk ke lobi (D-40).
 * Diimpor ulang oleh `lib/i18n/id.ts` sehingga seluruh teks pemain tetap bersumber satu.
 */
export const pembukaOrientation = {
  title: "Putar ponsel ke mode landscape",
  description:
    "Area farmasi dan panel HUD dirancang melebar agar rak obat serta antrean pasien nyaman disentuh.",
  continueAnyway: "Tetap lanjutkan",
} as const;

export const pembukaLoading = {
  loadingAssets: "Memuat aset... {percent}%",
  preparingShift: "Menyiapkan shift...",
  memuatGame: "Memuat game...",
  readyButton: "SAYA SUDAH SIAP!",
  pressEnterHint: "Tekan ENTER / SPASI atau klik tombol untuk masuk",
  nextTipButton: "Tip Berikutnya",
  castStripLabel: "Tim Klinis & Pasien Hari Ini",
  stageReadyTag: "INSTALASI SIAP · 08:00",
  tipsLabel: "Tips Farmasi",
  tips: [
    "Waspadai obat LASA, yaitu obat yang nama atau kemasannya mirip, seperti Amlodipine 5mg dan Amiloride 5mg atau Losec dan Lasix, sebelum menyerahkan obat.",
    "Terapkan prinsip FEFO (yang kedaluwarsa duluan, keluar duluan) di gudang obat: keluarkan obat dengan tanggal kedaluwarsa terdekat yang masih berlaku, dan jangan pernah menyerahkan obat kedaluwarsa.",
    "Obat yang harus disimpan dingin, seperti Insulin Glargine, wajib disimpan pada suhu 2–8°C dan tidak boleh dikirim lewat paket biasa.",
    "Saat konseling pasien pengguna inhaler Budesonide (obat hirup kortikosteroid), ingatkan untuk berkumur dengan air bersih setelah menghirup obat agar tidak timbul sariawan jamur di mulut (kandidiasis oral).",
  ],
} as const;

export const pembukaMenuControl = {
  fullscreenAria: "Layar Penuh",
  muteAria: "Suara (M)",
  susiName: "Doc Susi",
  menuUtamaAria: "Menu Utama",
} as const;

export const pembukaRoleDefaultTasks = {
  kasir: "Menunggu pasien rawat jalan berikutnya tiba di loket...",
} as const;

export function formatPembuka(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`,
  );
}

/** Tirai transisi antar layar (mis. akhir tutorial ke pemilihan shift). */
export const pembukaTransisi = {
  tutorialSelesai: "Tutorial selesai!",
  tutorialDilewati: "Tutorial dilewati",
  menyiapkanShift: "Menyiapkan pilihan shift...",
} as const;
