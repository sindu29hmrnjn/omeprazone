import { describe, expect, it } from "vitest";
import {
  ambilMateri,
  DAFTAR_GOLONGAN,
  DAFTAR_MATERI,
  DAFTAR_SUMBER,
  DAFTAR_TANDA_P,
  NOMOR_MATERI,
  pecahBunyiTandaP,
} from "@/lib/data/materi";

describe("data materi penggolongan obat", () => {
  it("lengkap: 6 materi, 6 golongan, 6 tanda P, 14 sumber", () => {
    expect(DAFTAR_MATERI).toHaveLength(6);
    expect(DAFTAR_GOLONGAN).toHaveLength(6);
    expect(DAFTAR_TANDA_P).toHaveLength(6);
    expect(DAFTAR_SUMBER).toHaveLength(14);
    expect(DAFTAR_GOLONGAN.map((g) => g.id)).toEqual([
      "bebas",
      "bebas_terbatas",
      "keras",
      "owa",
      "psikotropika",
      "narkotika",
    ]);
    expect(DAFTAR_TANDA_P.map((p) => p.nomor)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("materi berurutan dan Materi N = Level N", () => {
    DAFTAR_MATERI.forEach((m, i) => {
      expect(m.nomor).toBe(i + 1);
      expect(m.level).toBe(m.nomor);
      expect(ambilMateri(m.nomor)).toBe(m);
    });
    expect(NOMOR_MATERI).toEqual([1, 2, 3, 4, 5, 6]);
    expect(DAFTAR_MATERI.map((m) => m.tingkat)).toEqual([
      "mudah",
      "mudah",
      "sedang",
      "sedang",
      "sulit",
      "sulit",
    ]);
  });

  it.each(DAFTAR_MATERI.map((m) => [m.nomor, m] as const))(
    "materi %i punya tujuan, pengertian, tanda khusus, tanda peringatan, contoh obat, dan hal yang diingat",
    (_n, m) => {
      expect(m.judul.trim()).not.toBe("");
      expect(m.tujuan.trim()).not.toBe("");
      expect(m.pengertian.trim()).not.toBe("");
      expect(m.tandaKhusus.length).toBeGreaterThan(0);
      for (const t of m.tandaKhusus) expect(t.teks.trim()).not.toBe("");
      expect(m.tandaPeringatan.trim()).not.toBe("");
      expect(m.contohObat.length).toBeGreaterThan(0);
      expect(m.ingatSaatMelayani.length).toBeGreaterThan(0);
      expect(m.golonganTerkait.length).toBeGreaterThan(0);
      expect(m.sumber.length).toBeGreaterThan(0);
    },
  );

  it("hanya Materi 3 menampilkan keenam kotak P", () => {
    expect(DAFTAR_MATERI.filter((m) => m.tampilkanSemuaTandaP).map((m) => m.nomor)).toEqual([3]);
  });

  it("rujukan golongan dan sumber selalu ada di daftarnya", () => {
    const idGolongan = new Set(DAFTAR_GOLONGAN.map((g) => g.id));
    const nomorSumber = new Set(DAFTAR_SUMBER.map((s) => s.nomor));
    for (const m of DAFTAR_MATERI) {
      for (const g of m.golonganTerkait) expect(idGolongan.has(g)).toBe(true);
      for (const s of m.sumber) expect(nomorSumber.has(s)).toBe(true);
    }
    for (const g of DAFTAR_GOLONGAN) {
      for (const s of g.sumber) expect(nomorSumber.has(s)).toBe(true);
    }
    DAFTAR_SUMBER.forEach((s, i) => {
      expect(s.nomor).toBe(i + 1);
      expect(s.url).toMatch(/^https:\/\//);
    });
  });

  it("setiap golongan lengkap untuk Buku Saku", () => {
    for (const g of DAFTAR_GOLONGAN) {
      expect(g.nama.trim()).not.toBe("");
      expect(g.pengertian.trim()).not.toBe("");
      expect(g.tandaKhusus.trim()).not.toBe("");
      expect(["ya", "tidak"]).toContain(g.perluResep.jawaban);
      expect(g.perluResep.teks.trim()).not.toBe("");
      expect(g.tempatMemperoleh.trim()).not.toBe("");
      expect(g.tandaPeringatan.trim()).not.toBe("");
      expect(g.contohObat.length).toBeGreaterThan(0);
      expect(g.saatMelayani.length).toBeGreaterThan(0);
    }
    // OWA dan psikotropika memakai logo obat keras; narkotika punya logonya sendiri
    expect(DAFTAR_GOLONGAN.find((g) => g.id === "owa")?.logo).toBe("keras");
    expect(DAFTAR_GOLONGAN.find((g) => g.id === "psikotropika")?.logo).toBe("keras");
    expect(DAFTAR_GOLONGAN.find((g) => g.id === "narkotika")?.logo).toBe("narkotika");
  });

  it("kotak P dipecah dua baris tanpa mengubah teks", () => {
    for (const p of DAFTAR_TANDA_P) {
      expect(p.arti.trim()).not.toBe("");
      expect(p.contoh.trim()).not.toBe("");
      const { kepala, isi } = pecahBunyiTandaP(p.bunyi);
      expect(kepala).toBe("Awas! Obat keras.");
      expect(isi.length).toBeGreaterThan(0);
      expect(`${kepala} ${isi}`).toBe(p.bunyi);
    }
  });
});
