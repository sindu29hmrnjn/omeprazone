import { describe, expect, it } from "vitest";
import { CANVAS_BALANCE } from "@/lib/game/balance";
import { batasKamera } from "@/lib/game/kamera";
import { isWalkableTile } from "@/lib/game/pathfinding";
import {
  asalRuang,
  bangunPetaDunia,
  bisaDipijakDunia,
  cariJalurDunia,
  denahDenganRuangPendukung,
  layoutRuang,
  PINTU_GABUNGAN,
  PINTU_LUAR,
  RUANG_DENAH,
  ruangDiTile,
} from "@/lib/game/peta-dunia";
import { buildWalkableMatrix, getRoleRoomLayout } from "@/lib/game/roles";
import { celahPintuLuarPx } from "@/lib/game/tembok-ruang";

const { gridCols, gridRows, tileSize } = CANVAS_BALANCE;

describe("peta gabungan dua ruangan", () => {
  it("denah hanya memuat Kasir (di tile 0,0) dan Lab Racik di sebelah kanannya", () => {
    const peta = bangunPetaDunia();
    expect(RUANG_DENAH).toEqual(["kasir", "lab_racik"]);
    expect(peta.aktif).toBe("kasir");
    expect(peta.ruang.map((r) => r.role)).toEqual(["kasir", "lab_racik"]);
    const kasir = peta.ruang.find((r) => r.role === "kasir");
    const lab = peta.ruang.find((r) => r.role === "lab_racik");
    expect(kasir).toMatchObject({ ox: 0, oy: 0, aktif: true });
    expect(lab).toMatchObject({ ox: gridCols, oy: 0, aktif: false });
    expect(peta.col0).toBe(0);
    expect(peta.row0).toBe(0);
    expect(peta.cols).toBe(2 * gridCols);
    expect(peta.rows).toBe(gridRows);
  });

  it("hanya ada satu pintu antar ruangan: Kasir ↔ Lab Racik", () => {
    expect(PINTU_GABUNGAN).toHaveLength(1);
    expect(PINTU_GABUNGAN[0]).toMatchObject({ a: "kasir", b: "lab_racik", arah: "datar" });
  });

  it("pintu bisa dilalui di kedua sisinya", () => {
    for (const p of PINTU_GABUNGAN) {
      const a = buildWalkableMatrix(layoutRuang(p.a));
      const b = buildWalkableMatrix(layoutRuang(p.b));
      for (const v of p.posisi) {
        expect(isWalkableTile(a, gridCols - 2, v), `${p.a} sisi kanan baris ${v}`).toBe(true);
        expect(isWalkableTile(b, 1, v), `${p.b} sisi kiri baris ${v}`).toBe(true);
      }
    }
  });

  it("dari titik awal Kasir pemain bisa berjalan ke stasiun Lab Racik dan buku resep", () => {
    const peta = bangunPetaDunia();
    const awal = getRoleRoomLayout("kasir").spawn;
    const lab = layoutRuang("lab_racik");
    const ox = asalRuang("lab_racik").col;
    for (const st of lab.stations) {
      const tujuan = { col: st.interactTile.col + ox, row: st.interactTile.row };
      const jalur = cariJalurDunia(peta, awal, tujuan);
      expect(jalur.length, st.id).toBeGreaterThan(0);
      expect(jalur.at(-1)).toEqual(tujuan);
      for (const t of jalur) expect(bisaDipijakDunia(peta, t.col, t.row)).toBe(true);
    }
  });

  it("pintu tidak mengubah matriks NPC Kasir (pasien tetap di ruang Kasir)", () => {
    const peta = bangunPetaDunia();
    const lokal = buildWalkableMatrix(getRoleRoomLayout("kasir"));
    expect(isWalkableTile(lokal, gridCols - 1, 3)).toBe(false);
    expect(bisaDipijakDunia(peta, gridCols - 1, 3)).toBe(true);
  });

  it("ruangDiTile mengenali Kasir, Lab Racik, dan area di luar denah", () => {
    const peta = bangunPetaDunia();
    expect(ruangDiTile(peta, 5, 5)?.role).toBe("kasir");
    expect(ruangDiTile(peta, 25, 5)?.role).toBe("lab_racik");
    expect(ruangDiTile(peta, -5, 5)).toBeNull();
    expect(ruangDiTile(peta, 5, 15)).toBeNull();
  });
});

describe("Lab Racik sebagai ruang pendukung Kasir", () => {
  it("stasiun Lab Racik dan buku resep tidak lagi ada di ruang Kasir", () => {
    const kinds = getRoleRoomLayout("kasir").stations.map((s) => s.kind);
    expect(kinds).not.toContain("lab");
    expect(kinds).not.toContain("library");
    const labKinds = layoutRuang("lab_racik").stations.map((s) => s.kind);
    expect(labKinds).toEqual(expect.arrayContaining(["lab", "library"]));
  });

  it("denah aktif memuat stasiun Lab Racik dengan koordinat digeser ke kanan Kasir", () => {
    const peta = bangunPetaDunia();
    const dasar = getRoleRoomLayout("kasir");
    const gabung = denahDenganRuangPendukung(dasar, peta);
    const lab = gabung.stations.find((s) => s.kind === "lab");
    const asli = layoutRuang("lab_racik").stations.find((s) => s.kind === "lab");
    expect(lab && asli).toBeTruthy();
    expect(lab!.col).toBe(asli!.col + gridCols);
    expect(lab!.interactTile).toEqual({ col: asli!.interactTile.col + gridCols, row: asli!.interactTile.row });
    expect(gabung.stations).toHaveLength(dasar.stations.length + layoutRuang("lab_racik").stations.length);
    expect(gabung.props).toHaveLength(dasar.props.length + layoutRuang("lab_racik").props.length);
  });

  it("menggabung Lab Racik tidak mengubah lantai yang bisa dipijak di ruang Kasir", () => {
    const dasar = getRoleRoomLayout("kasir");
    const gabung = denahDenganRuangPendukung(dasar, bangunPetaDunia());
    expect(buildWalkableMatrix(gabung)).toEqual(buildWalkableMatrix(dasar));
  });

  it("tanpa peta gabungan (tutorial) denah Kasir dipakai apa adanya", () => {
    const dasar = getRoleRoomLayout("kasir");
    const peta = { ...bangunPetaDunia(), ruang: bangunPetaDunia().ruang.filter((r) => r.aktif) };
    expect(denahDenganRuangPendukung(dasar, peta)).toBe(dasar);
  });
});

describe("pintu luar gedung", () => {
  it("berada di dinding selatan ruang Kasir, kolom 12–13", () => {
    expect(PINTU_LUAR.role).toBe("kasir");
    expect([...PINTU_LUAR.posisi]).toEqual([12, 13]);
    const celah = celahPintuLuarPx();
    expect(celah.x0).toBe(12 * tileSize);
    expect(celah.x1).toBe(14 * tileSize);
  });

  it("tile tepat di dalam pintu luar bisa dipijak di ruang Kasir", () => {
    const lokal = buildWalkableMatrix(getRoleRoomLayout("kasir"));
    for (const col of PINTU_LUAR.posisi) {
      expect(isWalkableTile(lokal, col, gridRows - 2), `kolom ${col}`).toBe(true);
    }
  });
});

describe("kamera di peta gabungan", () => {
  it("batas kamera meluas ke seluruh denah", () => {
    const pandang = { skala: 1, lebar: 800, tinggi: 432 };
    const dunia = { x0: -960, y0: 0, x1: 1920, y1: 1062 };
    const b = batasKamera(pandang, { atas: 0, bawah: 0 }, dunia);
    expect(b.x).toEqual([-960, 1120]);
    expect(b.y).toEqual([0, 630]);
  });
});
