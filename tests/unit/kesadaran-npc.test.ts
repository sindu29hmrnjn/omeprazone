import { beforeAll, describe, expect, it } from "vitest";
import {
  arahHadap,
  caraNpcMenghubungi,
  PengaturStaf,
  perantaraKeluhanPasien,
  sudahSampai,
  unitAsalPenelepon,
  UNIT_TUGAS_STAF,
} from "@/lib/game/kesadaran-npc";
import { buildWalkableMatrix, type RoleRoomLayout } from "@/lib/game/roles/types";
import { RANDOM_EVENTS, PEMBICARA_EVENT } from "@/lib/game/events";
import { KASIR_ROOM_LAYOUT as kasirLayout } from "@/lib/game/roles/kasir";
import { bangunPetaDunia } from "@/lib/game/peta-dunia";
import { pasangWindowPalsu } from "../support/headless";

beforeAll(() => {
  pasangWindowPalsu("?e2e=1&events=0");
});

const dasar = { pembicara: "towa" as const, stafDiTempatKerja: true, adaTelepon: true };

describe("kesadaran NPC", () => {
  it("staf Kasir mendatangi karakter, termasuk saat karakter di Lab Racik", () => {
    expect(caraNpcMenghubungi({}, dasar)).toBe("datang");
  });
  it("staf yang tidak bekerja di Kasir menelepon bila ada telepon, selain itu langsung", () => {
    expect(caraNpcMenghubungi({}, { ...dasar, pembicara: "don", stafDiTempatKerja: false })).toBe("telepon");
    expect(caraNpcMenghubungi({}, { ...dasar, stafDiTempatKerja: false, adaTelepon: false })).toBe("langsung");
  });
  it("keluhan pasien: langsung di Kasir, dibawa Doc Towa saat karakter di Lab Racik (D-48)", () => {
    expect(perantaraKeluhanPasien()).toBeNull();
    expect(perantaraKeluhanPasien(false)).toBe("towa");
  });
  it("event telepon tetap lewat telepon; pasien tetap langsung", () => {
    expect(caraNpcMenghubungi({ viaTelepon: true }, dasar)).toBe("telepon");
    expect(caraNpcMenghubungi({ viaTelepon: true }, { ...dasar, adaTelepon: false })).toBe("langsung");
    expect(caraNpcMenghubungi({}, { ...dasar, pembicara: "pasien" })).toBe("langsung");
    expect(unitAsalPenelepon("pasien")).toBeNull();
    expect(unitAsalPenelepon("towa")).toBe("kasir");
    expect(unitAsalPenelepon("don")).toBeNull();
  });
  it("unit tugas staf cocok dengan penempatan staf di layout ruangan", () => {
    for (const [staf, unit] of Object.entries(UNIT_TUGAS_STAF)) {
      expect(unit).toBe("kasir");
      expect(kasirLayout.staffAndVehicles.some((sv) => sv.assetId === `npc-${staf}`), staf).toBe(true);
    }
  });
  it("setiap pembicara event punya cara yang terdefinisi", () => {
    for (const ev of RANDOM_EVENTS) expect(PEMBICARA_EVENT[ev.id], ev.id).toBeDefined();
  });
  it("jarak sampai dan arah hadap", () => {
    expect(sudahSampai(3, 3, 4, 3, 1.15)).toBe(true);
    expect(sudahSampai(3, 3, 5, 3, 1.15)).toBe(false);
    expect(arahHadap(3, 3, 5, 3)).toBe(2);
    expect(arahHadap(3, 3, 1, 3)).toBe(1);
    expect(arahHadap(3, 3, 3, 1)).toBe(3);
    expect(arahHadap(3, 3, 3, 6)).toBe(0);
  });
});


function pengatur(layout: RoleRoomLayout, acak = () => 0.3) {
  return new PengaturStaf(layout, buildWalkableMatrix(layout), acak);
}
const evStaf = RANDOM_EVENTS.find((e) => !e.viaTelepon)!;

function jalankan(p: PengaturStaf, detik: number, pemain: { x: number; y: number }) {
  for (let t = 0; t < detik; t += 1 / 60) {
    const h = p.update(1 / 60, pemain, true);
    if (h) return h;
  }
  return null;
}

describe("staf bekerja di ruangannya", () => {
  it("setiap titik kerja bisa dilalui dan staf tidak diam di meja", () => {
    const w = buildWalkableMatrix(kasirLayout);
    for (const [id, titik] of Object.entries(kasirLayout.rutinitasStaf ?? {})) {
      expect(kasirLayout.staffAndVehicles.some((sv) => sv.id === id), id).toBe(true);
      for (const t of titik) expect(w[t.row]?.[t.col], `${id} ${t.col},${t.row}`).toBe(true);
    }
    const p = pengatur(kasirLayout);
    const awal = p.staf.map((s) => `${s.sv.col},${s.sv.row}`).join("|");
    let pernahPindah = false;
    for (let t = 0; t < 30 && !pernahPindah; t += 1 / 60) {
      p.update(1 / 60, { x: 18, y: 9 }, true);
      pernahPindah = p.staf.map((s) => `${s.sv.col},${s.sv.row}`).join("|") !== awal;
    }
    expect(pernahPindah).toBe(true);
  });

  it("staf datang sendiri ke karakter lalu kembali bekerja setelah bicara", () => {
    const p = pengatur(kasirLayout);
    expect(p.mintaDatang(evStaf, "towa")).toBe(true);
    expect(p.adaTugasPesan()).toBe(true);
    const h = jalankan(p, 12, { x: 10, y: 4 });
    expect(h).toMatchObject({ pembawa: "towa", atasNama: "towa" });
    const towa = p.staf[0]!;
    expect(Math.hypot(towa.sv.col - 10, towa.sv.row - 4)).toBeLessThanOrEqual(1.2);
    p.selesaiBicara();
    expect(p.adaTugasPesan()).toBe(false);
  });

  it("staf yang sibuk melayani menitip pesan ke rekan yang senggang", () => {
    // Ruang Kasir hanya punya Doc Towa; mekanisme titip pesan diuji dengan rekan tambahan sementara.
    const denahDuaStaf: RoleRoomLayout = {
      ...kasirLayout,
      staffAndVehicles: [
        ...kasirLayout.staffAndVehicles,
        { id: "don", assetId: "npc-don", col: 14, row: 3, facingRow: 0 },
      ],
      rutinitasStaf: {
        ...kasirLayout.rutinitasStaf,
        don: [{ col: 14, row: 3, hadap: 3, aktivitas: "stok", sibuk: false }],
      },
    };
    const p = pengatur(denahDuaStaf);
    const towa = p.staf.find((s) => s.tokoh === "towa")!;
    const don = p.staf.find((s) => s.tokoh === "don")!;
    towa.sibuk = true;
    towa.aktivitas = "melayani";
    expect(p.mintaDatang(evStaf, "towa")).toBe(true);
    expect(don.tugas?.jenis).toBe("temui_rekan");
    const h = jalankan(p, 15, { x: 9, y: 4 });
    expect(h).toMatchObject({ pembawa: "don", atasNama: "towa", aktivitasAtasNama: "melayani" });
    expect(towa.tugas).toBeNull();
  });

  it("Doc Towa menyusul karakter ke Lab Racik lewat pintu (walkable peta gabungan)", () => {
    const p = new PengaturStaf(kasirLayout, bangunPetaDunia().walkable, () => 0.3);
    expect(p.mintaDatang(evStaf, "towa")).toBe(true);
    // Karakter berdiri di depan meja racik Lab Racik (kolom 20+ = ruang Lab Racik)
    const pemain = { x: 24, y: 3 };
    let h = null;
    for (let t = 0; t < 25 && !h; t += 1 / 60) h = p.update(1 / 60, pemain, true);
    expect(h).toMatchObject({ pembawa: "towa" });
    const towa = p.staf.find((s) => s.tokoh === "towa")!;
    expect(towa.sv.col).toBeGreaterThan(19);
    expect(Math.hypot(towa.sv.col - pemain.x, towa.sv.row - pemain.y)).toBeLessThanOrEqual(1.2);
  });

  it("staf yang tidak ada di ruangan tidak bisa datang", () => {
    expect(pengatur(kasirLayout).mintaDatang(evStaf, "don")).toBe(false);
  });
});

describe("staf menunggu saat karakter sibuk di layar lain", () => {
  it("tidak membuka cutscene sampai boleh bicara", () => {
    const p = pengatur(kasirLayout);
    p.mintaDatang(evStaf, "towa");
    let h = null;
    for (let t = 0; t < 15 && !h; t += 1 / 60) h = p.update(1 / 60, { x: 10, y: 4 }, true, false);
    expect(h).toBeNull();
    expect(p.update(1 / 60, { x: 10, y: 4 }, true, true)).toMatchObject({ pembawa: "towa" });
  });
});
