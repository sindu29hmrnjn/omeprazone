/**
 * Peta gabungan: dua ruangan yang bisa dijelajahi, dihubungkan satu pintu. Kasir adalah ruang
 * utama tempat pemain bertugas; Lab Racik adalah ruang pendukung di sebelah kanannya. Modul murni
 * (tanpa DOM) agar bisa diuji unit.
 *
 * Koordinat: ruang Kasir selalu berada di tile (0,0), sehingga logika peran tidak berubah. Lab
 * Racik diletakkan relatif terhadapnya.
 */
import { CANVAS_BALANCE } from "./balance";
import { findPathAStar, isWalkableTile, type GridPoint } from "./pathfinding";
import { buildWalkableMatrix, getRoleRoomLayout } from "./roles";
import { LAB_RACIK_ROOM_LAYOUT } from "./roles/lab-racik";
import type { RoleRoomLayout, RoomStation, RuangId } from "./roles/types";

export type { RuangId } from "./roles/types";

/** Ruangan tempat pemain bertugas. */
export const RUANG_UTAMA = "kasir" satisfies RuangId;

/** Denah: posisi tile kiri-atas tiap ruangan (satu ruangan = 20×11 tile). */
export const DENAH_GABUNGAN: Readonly<Partial<Record<RuangId, GridPoint>>> = {
  kasir: { col: 0, row: 0 },
  lab_racik: { col: 20, row: 0 },
};

/** Ruangan yang ada di denah, urut kiri ke kanan. */
export const RUANG_DENAH: readonly RuangId[] = ["kasir", "lab_racik"];

/**
 * Ruang pendukung: stasiun dan perabotnya digabung ke denah ruang utama (koordinat digeser),
 * sehingga dipakai, disorot, dan ditunjuk panah pemandu seperti stasiun Kasir sendiri.
 */
export const RUANG_PENDUKUNG: readonly RuangId[] = ["lab_racik"];

export function asalRuang(role: RuangId): GridPoint {
  return DENAH_GABUNGAN[role] ?? { col: 0, row: 0 };
}

export function layoutRuang(role: RuangId): RoleRoomLayout {
  return role === "lab_racik" ? LAB_RACIK_ROOM_LAYOUT : getRoleRoomLayout(role);
}

export interface PintuPenghubung {
  /** `datar`: a di kiri b (posisi = baris). `tegak`: a di atas b (posisi = kolom). */
  a: RuangId;
  b: RuangId;
  arah: "datar" | "tegak";
  posisi: readonly number[];
}

/** Pintu dipilih di tile yang bisa dilalui di kedua sisi (diuji di tes unit). */
export const PINTU_GABUNGAN: readonly PintuPenghubung[] = [
  { a: "kasir", b: "lab_racik", arah: "datar", posisi: [3, 4] },
];

/**
 * Pintu masuk gedung dari luar: di dinding selatan Kasir, tepat di bawah ruang tunggu.
 * Pasien Kasir datang dari luar lewat pintu ini lalu duduk di ruang tunggu, dan pulang lewat pintu
 * yang sama. Pemain tidak bisa keluar lewat pintu ini (hanya rute pasien yang membukanya).
 */
export const PINTU_LUAR: {
  role: RuangId;
  /** Kolom celah pintu di dinding selatan (2 tile, dua daun). */
  posisi: readonly number[];
  /** Tile lokal ruangan pintu yang dihindari rute pasien. */
  hindari: readonly GridPoint[];
} = {
  role: "kasir",
  posisi: [12, 13],
  hindari: [],
};

/**
 * Rute pasien dari luar gedung ke `tujuan` (koordinat ruangan aktif): mulai dua tile di luar
 * dinding selatan, lewat pintu luar kolom `kolomPintu` (kolom lokal ruangan pintu), lalu A*
 * di peta gabungan. Titik pertama adalah titik muncul di luar gedung. `hindariTambahan` (koordinat
 * ruangan aktif) ikut diblokir. Kosong bila tak terjangkau.
 */
export function ruteDariLuarGedung(
  peta: PetaDunia,
  kolomPintu: number,
  tujuan: GridPoint,
  hindariTambahan: readonly GridPoint[] = [],
): GridPoint[] {
  const { gridRows } = CANVAS_BALANCE;
  const r = peta.ruang.find((x) => x.role === PINTU_LUAR.role);
  if (!r || !PINTU_LUAR.posisi.includes(kolomPintu)) return [];
  const walk = peta.walkable.map((baris) => [...baris]);
  const set = (col: number, row: number, nilai: boolean) => {
    const baris = walk[row - peta.row0];
    if (baris && col - peta.col0 >= 0 && col - peta.col0 < baris.length) baris[col - peta.col0] = nilai;
  };
  for (const t of PINTU_LUAR.hindari) set(t.col + r.ox, t.row + r.oy, false);
  for (const t of hindariTambahan) set(t.col, t.row, false);
  const col = kolomPintu + r.ox;
  const barisPintu = r.oy + gridRows - 1;
  for (const k of PINTU_LUAR.posisi) set(k + r.ox, barisPintu, true);
  const dalam = findPathAStar(
    walk,
    { col: col - peta.col0, row: barisPintu - peta.row0 },
    { col: tujuan.col - peta.col0, row: tujuan.row - peta.row0 },
  ).map((p) => ({ col: p.col + peta.col0, row: p.row + peta.row0 }));
  const akhir = dalam.at(-1);
  if (!akhir || akhir.col !== tujuan.col || akhir.row !== tujuan.row) return [];
  return [
    { col, row: barisPintu + 2 },
    { col, row: barisPintu + 1 },
    { col, row: barisPintu },
    ...dalam,
  ];
}

export interface RuangDunia {
  role: RuangId;
  layout: RoleRoomLayout;
  /** Geser tile relatif terhadap ruangan aktif. */
  ox: number;
  oy: number;
  aktif: boolean;
}

export interface PetaDunia {
  aktif: RuangId;
  ruang: readonly RuangDunia[];
  /** Batas dunia dalam tile (koordinat ruangan aktif). */
  col0: number;
  row0: number;
  cols: number;
  rows: number;
  /** walkable[row - row0][col - col0], pintu sudah terbuka. */
  walkable: boolean[][];
}

export type SisiRuang = "kiri" | "kanan" | "atas" | "bawah";

/** Tile pintu di sisi ruangan `role` (koordinat lokal ruangan itu). */
export function tilePintuRuang(role: RuangId): Array<GridPoint & { sisi: SisiRuang }> {
  const { gridCols, gridRows } = CANVAS_BALANCE;
  const hasil: Array<GridPoint & { sisi: SisiRuang }> = [];
  for (const p of PINTU_GABUNGAN) {
    for (const v of p.posisi) {
      if (p.arah === "datar") {
        if (p.a === role) hasil.push({ col: gridCols - 1, row: v, sisi: "kanan" });
        if (p.b === role) hasil.push({ col: 0, row: v, sisi: "kiri" });
      } else {
        if (p.a === role) hasil.push({ col: v, row: gridRows - 1, sisi: "bawah" });
        if (p.b === role) {
          hasil.push({ col: v, row: 0, sisi: "atas" });
          hasil.push({ col: v, row: 1, sisi: "atas" });
        }
      }
    }
  }
  return hasil;
}

/** Apakah sisi ruangan berbatasan langsung dengan ruangan lain di denah. */
export function adaTetangga(role: RuangId, sisi: SisiRuang): boolean {
  const { gridCols, gridRows } = CANVAS_BALANCE;
  const asal = asalRuang(role);
  const dcol = sisi === "kiri" ? -gridCols : sisi === "kanan" ? gridCols : 0;
  const drow = sisi === "atas" ? -gridRows : sisi === "bawah" ? gridRows : 0;
  return RUANG_DENAH.some((r) => {
    const p = asalRuang(r);
    return p.col === asal.col + dcol && p.row === asal.row + drow;
  });
}

/** Peta gabungan dengan Kasir sebagai ruangan aktif di tile (0,0). */
export function bangunPetaDunia(aktif: RuangId = RUANG_UTAMA): PetaDunia {
  const { gridCols, gridRows } = CANVAS_BALANCE;
  const pusat = asalRuang(aktif);
  const ruang: RuangDunia[] = RUANG_DENAH.map((role) => ({
    role,
    layout: layoutRuang(role),
    ox: asalRuang(role).col - pusat.col,
    oy: asalRuang(role).row - pusat.row,
    aktif: role === aktif,
  }));
  const col0 = Math.min(...ruang.map((r) => r.ox));
  const row0 = Math.min(...ruang.map((r) => r.oy));
  const cols = Math.max(...ruang.map((r) => r.ox)) + gridCols - col0;
  const rows = Math.max(...ruang.map((r) => r.oy)) + gridRows - row0;
  const walkable = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false));
  for (const r of ruang) {
    const m = buildWalkableMatrix(r.layout);
    for (let y = 0; y < gridRows; y += 1) {
      for (let x = 0; x < gridCols; x += 1) {
        walkable[r.oy + y - row0]![r.ox + x - col0] = Boolean(m[y]?.[x]);
      }
    }
    for (const t of tilePintuRuang(r.role)) {
      walkable[r.oy + t.row - row0]![r.ox + t.col - col0] = true;
    }
  }
  return { aktif, ruang, col0, row0, cols, rows, walkable };
}

export function bisaDipijakDunia(peta: PetaDunia, col: number, row: number): boolean {
  return isWalkableTile(peta.walkable, col - peta.col0, row - peta.row0);
}

/** A* di peta gabungan; titik masuk/keluar dalam koordinat ruangan aktif. */
export function cariJalurDunia(
  peta: PetaDunia,
  dari: GridPoint,
  ke: GridPoint,
): GridPoint[] {
  return findPathAStar(
    peta.walkable,
    { col: dari.col - peta.col0, row: dari.row - peta.row0 },
    { col: ke.col - peta.col0, row: ke.row - peta.row0 },
  ).map((p) => ({ col: p.col + peta.col0, row: p.row + peta.row0 }));
}

/** Ruangan yang memuat tile (koordinat ruangan aktif), atau null di luar denah. */
export function ruangDiTile(peta: PetaDunia, col: number, row: number): RuangDunia | null {
  const { gridCols, gridRows } = CANVAS_BALANCE;
  for (const r of peta.ruang) {
    if (col >= r.ox && col < r.ox + gridCols && row >= r.oy && row < r.oy + gridRows) {
      return r;
    }
  }
  return null;
}

/** Salinan stasiun ruangan lain dengan koordinat digeser ke ruangan aktif. */
export function geserStasiun(st: RoomStation, r: RuangDunia): RoomStation {
  return {
    ...st,
    col: st.col + r.ox,
    row: st.row + r.oy,
    interactTile: { col: st.interactTile.col + r.ox, row: st.interactTile.row + r.oy },
  };
}

/** Ruang pendukung yang stasiun & perabotnya digabung ke denah ruang aktif. */
export function adalahRuangPendukung(r: Pick<RuangDunia, "role" | "aktif">): boolean {
  return !r.aktif && RUANG_PENDUKUNG.includes(r.role);
}

/**
 * Denah ruang aktif ditambah stasiun & perabot ruang pendukung (koordinat digeser ke ruang aktif).
 * Dinding, lantai, dan bayangan ruang pendukung tetap digambar dari denahnya sendiri.
 */
export function denahDenganRuangPendukung(layout: RoleRoomLayout, peta: PetaDunia): RoleRoomLayout {
  const pendukung = peta.ruang.filter(adalahRuangPendukung);
  if (pendukung.length === 0) return layout;
  return {
    ...layout,
    stations: [
      ...layout.stations,
      ...pendukung.flatMap((r) => r.layout.stations.map((st) => geserStasiun(st, r))),
    ],
    props: [
      ...layout.props,
      ...pendukung.flatMap((r) =>
        r.layout.props.map((p) => ({ ...p, col: p.col + r.ox, row: p.row + r.oy })),
      ),
    ],
  };
}
