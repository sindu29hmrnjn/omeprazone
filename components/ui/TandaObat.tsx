import type { LogoGolonganId, TandaPeringatanP } from "@/lib/data/materi";
import { pecahBunyiTandaP } from "@/lib/data/materi";
import { TEKS } from "@/lib/teks";

/**
 * Tanda khusus golongan obat bergaya piksel (dipakai ulang di Atur Permainan, Materi Terpilih,
 * dan Buku Saku). Digambar sebagai kisi 20×20 piksel dengan `crispEdges` agar tetap tajam
 * di ukuran berapa pun.
 */

const KISI = 20;
const PUSAT = (KISI - 1) / 2;
/** Jari-jari luar lingkaran (sel di dalamnya termasuk logo). */
const R_LUAR = 9.9;
/** Jari-jari isi; sel antara R_ISI dan R_LUAR menjadi garis tepi (±2 piksel). */
const R_ISI = 8.1;

const WARNA = {
  hitam: "#141414",
  putih: "#ffffff",
  hijau: "#2fa043",
  biru: "#2563d1",
  merah: "#d62a2a",
} as const;

type Piksel = { x: number; y: number; warna: string };

function jarak(x: number, y: number): number {
  return Math.hypot(x - PUSAT, y - PUSAT);
}

/** Huruf K hitam: batang tegak dan dua lengan miring, semuanya menyentuh garis tepi. */
function bagianK(x: number, y: number): boolean {
  if (x === 6 || x === 7) return true;
  // Lengan atas: dari tengah batang naik ke kanan atas; lengan bawah turun ke kanan bawah.
  const atas = y <= 9 && (x === 8 + (9 - y) || x === 9 + (9 - y));
  const bawah = y >= 10 && (x === 8 + (y - 10) || x === 9 + (y - 10));
  return atas || bawah;
}

/** Palang medali (cross pattée): lengan menyempit di tengah dan melebar ke ujung. */
function bagianPalang(x: number, y: number): boolean {
  const dx = Math.abs(x - PUSAT);
  const dy = Math.abs(y - PUSAT);
  // Ujung lengan berhenti sebelum garis tepi sehingga ada cincin putih di sekeliling palang.
  const panjang = 5.6;
  const tegak = dy <= panjang && dx <= 0.6 + dy * 0.5;
  const datar = dx <= panjang && dy <= 0.6 + dx * 0.5;
  return tegak || datar;
}

function bangunPiksel(logo: LogoGolonganId): Piksel[] {
  const hasil: Piksel[] = [];
  for (let y = 0; y < KISI; y += 1) {
    for (let x = 0; x < KISI; x += 1) {
      const d = jarak(x, y);
      if (d > R_LUAR) continue;
      const tepi = d > R_ISI;
      let warna: string;
      if (logo === "narkotika") {
        warna = tepi ? WARNA.merah : bagianPalang(x, y) ? WARNA.merah : WARNA.putih;
      } else if (tepi) {
        warna = WARNA.hitam;
      } else if (logo === "keras" && bagianK(x, y)) {
        warna = WARNA.hitam;
      } else {
        warna = logo === "bebas" ? WARNA.hijau : logo === "bebas_terbatas" ? WARNA.biru : WARNA.merah;
      }
      hasil.push({ x, y, warna });
    }
  }
  return hasil;
}

/** Gabungkan piksel sewarna yang berderet dalam satu baris menjadi satu persegi panjang. */
function bangunPersegi(logo: LogoGolonganId): { x: number; y: number; w: number; warna: string }[] {
  const piksel = bangunPiksel(logo);
  const hasil: { x: number; y: number; w: number; warna: string }[] = [];
  for (const p of piksel) {
    const akhir = hasil[hasil.length - 1];
    if (akhir && akhir.y === p.y && akhir.warna === p.warna && akhir.x + akhir.w === p.x) {
      akhir.w += 1;
    } else {
      hasil.push({ x: p.x, y: p.y, w: 1, warna: p.warna });
    }
  }
  return hasil;
}

const PERSEGI_LOGO: Record<LogoGolonganId, { x: number; y: number; w: number; warna: string }[]> = {
  bebas: bangunPersegi("bebas"),
  bebas_terbatas: bangunPersegi("bebas_terbatas"),
  keras: bangunPersegi("keras"),
  narkotika: bangunPersegi("narkotika"),
};

export function LogoGolongan({
  logo,
  size = 32,
  className = "",
  hiasan = false,
}: {
  logo: LogoGolonganId;
  size?: number;
  className?: string;
  /** true bila teks di sebelahnya sudah menjelaskan logo (pembaca layar melewatinya). */
  hiasan?: boolean;
}) {
  const label = TEKS.materi.logoAria[logo];
  return (
    <svg
      viewBox={`0 0 ${KISI} ${KISI}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role={hiasan ? undefined : "img"}
      aria-label={hiasan ? undefined : label}
      aria-hidden={hiasan ? true : undefined}
      data-logo={logo}
      className={`inline-block shrink-0 ${className}`}
    >
      {hiasan ? null : <title>{label}</title>}
      {PERSEGI_LOGO[logo].map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.warna} />
      ))}
    </svg>
  );
}

/**
 * Kotak tanda peringatan P: persegi panjang hitam bertulisan putih. Memakai huruf biasa
 * (bukan huruf piksel) agar angka 2, 5, dan 8 tidak tertukar di ukuran kecil.
 */
export function KotakTandaP({
  tanda,
  ringkas = false,
  className = "",
}: {
  tanda: TandaPeringatanP;
  ringkas?: boolean;
  className?: string;
}) {
  const { kepala, isi } = pecahBunyiTandaP(tanda.bunyi);
  return (
    <div
      data-tanda-p={tanda.nomor}
      role="img"
      aria-label={`P No. ${tanda.nomor}. ${tanda.bunyi}`}
      className={`font-huruf-biasa flex flex-col items-center justify-center gap-0.5 border-2 border-[var(--px-ink)] bg-[#111111] text-center text-white shadow-[inset_0_0_0_2px_#111111,inset_0_0_0_3px_#ffffff] ${
        ringkas ? "px-2 py-1.5" : "px-3 py-2"
      } ${className}`}
    >
      <span className={`font-bold ${ringkas ? "text-xs" : "text-sm"}`}>P No. {tanda.nomor}</span>
      {kepala ? <span className={`font-bold ${ringkas ? "text-xs" : "text-sm"}`}>{kepala}</span> : null}
      <span className={`leading-snug ${ringkas ? "text-xs" : "text-sm"}`}>{isi}</span>
    </div>
  );
}
