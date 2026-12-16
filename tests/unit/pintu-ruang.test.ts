import { describe, expect, it } from "vitest";
import { bangunPetaDunia } from "@/lib/game/peta-dunia";
import { bangunPintuDunia, perbaruiPintu, sudutDaun } from "@/lib/game/pintu-ruang";
import { segmenTembokGlobal } from "@/lib/game/tembok-ruang";

describe("pintu antar ruangan", () => {
  it("hanya ada pintu Kasir–Lab Racik dan pintu luar gedung", () => {
    const pintu = bangunPintuDunia(bangunPetaDunia());
    expect(pintu.map((p) => p.id).sort()).toEqual(["kasir-lab_racik", "luar-kasir"]);
    expect(pintu.filter((p) => p.luar)).toHaveLength(1);
    expect(pintu.every((p) => p.bukaan === 0)).toBe(true);
    const lab = pintu.find((p) => p.id === "kasir-lab_racik")!;
    expect(lab).toMatchObject({ arah: "datar", garis: 20, awal: 3, akhir: 5 });
  });

  it("membuka saat aktor mendekat dan menutup lagi setelah sepi", () => {
    const pintu = bangunPintuDunia(bangunPetaDunia());
    const lab = pintu.find((p) => p.id === "kasir-lab_racik")!;
    // Aktor di ruang Kasir tepat di sebelah barat pintu
    for (let i = 0; i < 10; i += 1) perbaruiPintu(pintu, [{ x: 18.5, y: 3 }], 0.05);
    expect(lab.bukaan).toBe(1);
    // Didorong dari barat, daun membuka ke timur (ke dalam Lab Racik)
    expect(lab.sisi).toBe(1);
    for (let i = 0; i < 40; i += 1) perbaruiPintu(pintu, [{ x: 10, y: 6 }], 0.05);
    expect(lab.bukaan).toBe(0);
  });

  it("aktor yang tidak sejajar celah tidak membuka pintu", () => {
    const pintu = bangunPintuDunia(bangunPetaDunia());
    perbaruiPintu(pintu, [{ x: 19, y: 9 }], 0.5);
    expect(pintu.find((p) => p.id === "kasir-lab_racik")!.bukaan).toBe(0);
  });

  it("sudut daun 0 saat tertutup dan tegak lurus saat terbuka penuh", () => {
    expect(sudutDaun(0)).toBe(0);
    expect(sudutDaun(1)).toBeCloseTo(Math.PI / 2);
  });
});

describe("tembok sekat", () => {
  it("tidak menutup celah pintu dan punya tinggi positif", () => {
    const segmen = segmenTembokGlobal();
    expect(segmen.length).toBeGreaterThan(5);
    for (const s of segmen) {
      expect(s.x1).toBeGreaterThan(s.x0);
      expect(s.y1).toBeGreaterThan(s.y0);
    }
    // Sekat Kasir|Lab Racik terpotong di baris pintu (3–4): ada dua segmen tegak di x = 960
    const sekat = segmen.filter((s) => s.arah === "tegak" && s.x0 < 960 && s.x1 > 960 && s.y1 <= 534);
    expect(sekat).toHaveLength(2);
  });
});
