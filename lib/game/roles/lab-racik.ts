import type { RoleRoomLayout } from "./types";

/**
 * Ruang Lab Racik: ruang pendukung di sebelah kanan Kasir, tersambung lewat satu pintu di dinding
 * kiri (baris 3–4). Isinya stasiun Lab Racik (rak bahan + meja racik) dan buku resep
 * (perpustakaan). Ruangan ini tidak punya pengendali peran sendiri: stasiunnya dipakai oleh
 * pengendali Kasir (pesanan racikan datang dari pasien Kasir). Semua perabot memakai sprite atlas
 * yang sudah ada.
 */
export const LAB_RACIK_ROOM_LAYOUT: RoleRoomLayout = {
  role: "lab_racik",
  spawn: { col: 9, row: 5 },
  defaultFloor: "sterile",
  wallStyle: "roomSlate",
  // Pojok baca berlantai kayu di sekitar rak buku resep
  zones: [{ col: 13, row: 2, widthTiles: 5, heightTiles: 3, theme: "wood" }],
  stations: [
    {
      id: "labRacik",
      labelKey: "labRacik",
      kind: "lab",
      col: 3,
      row: 2,
      widthTiles: 3,
      heightTiles: 1,
      interactTile: { col: 4, row: 3 },
      solid: true,
      accentHex: "#7A5BA0",
    },
    {
      id: "perpustakaan",
      labelKey: "perpustakaan",
      kind: "library",
      col: 14,
      row: 2,
      widthTiles: 1,
      heightTiles: 1,
      interactTile: { col: 14, row: 3 },
      solid: true,
      accentHex: "#8A5A3C",
    },
  ],
  // Perabot tinggi diletakkan satu baris lebih atas lalu digeser turun (offsetY) sehingga kakinya
  // tepat di tepi bawah baris berikutnya: tampak tinggi, tetapi tidak memblokir lorong di depannya.
  // Rumus (tile 48 px): offsetY = 96 − tinggi piksel.
  props: [
    {
      id: "lab-loker",
      sprite: "lockersWhite",
      col: 1,
      row: 1,
      widthTiles: 1,
      heightTiles: 1.75,
      solid: true,
      offsetY: 12,
    },
    {
      // Rak bahan racik (laci apotek) di samping meja racik
      id: "lab-rak-bahan",
      sprite: "apothecaryDrawers",
      col: 7,
      row: 1,
      widthTiles: 3,
      heightTiles: 1.3125,
      solid: true,
      offsetY: 33,
    },
    {
      // Di kanan papan nama ruangan (papan nama di tengah dinding, kolom 9–11)
      id: "lab-lemari-kaca",
      sprite: "cabinetMedicineGlass",
      col: 12,
      row: 1,
      widthTiles: 1,
      heightTiles: 2,
      solid: true,
      offsetY: 0,
    },
    {
      // Rak buku di samping perpustakaan (tinggi sama dengan rak buku resep)
      id: "lab-rak-buku-2",
      sprite: "shelfStockedWoodB",
      col: 15,
      row: 1,
      widthTiles: 1,
      heightTiles: 1.625,
      solid: true,
      offsetY: 18,
    },
    {
      id: "lab-rak-buku-3",
      sprite: "shelfStockedWoodC",
      col: 16,
      row: 1,
      widthTiles: 1,
      heightTiles: 1.625,
      solid: true,
      offsetY: 18,
    },
    {
      id: "lab-tanaman-1",
      sprite: "plantTall",
      col: 18,
      row: 2,
      widthTiles: 0.85,
      heightTiles: 0.9,
      solid: true,
      offsetY: 2,
    },
    {
      // Meja kerja tengah untuk menimbang & mencatat
      id: "lab-meja-kerja",
      sprite: "deskBlueClinical",
      col: 7,
      row: 6,
      widthTiles: 3,
      heightTiles: 1,
      solid: true,
      offsetY: 4,
    },
    {
      id: "lab-kursi-1",
      sprite: "chairSwivelBlack",
      col: 8,
      row: 7,
      widthTiles: 0.75,
      heightTiles: 0.75,
      solid: false,
      offsetY: 8,
    },
    {
      id: "lab-troli",
      sprite: "cartMedicineBlue",
      col: 15,
      row: 5,
      widthTiles: 1,
      heightTiles: 1.75,
      solid: true,
      offsetY: 12,
    },
    {
      id: "lab-tanaman-2",
      sprite: "plantBonsai",
      col: 2,
      row: 9,
      widthTiles: 0.85,
      heightTiles: 0.9,
      solid: true,
      offsetY: 2,
    },
    {
      id: "lab-tanaman-3",
      sprite: "plantFlowers",
      col: 17,
      row: 9,
      widthTiles: 0.75,
      heightTiles: 0.8,
      solid: true,
      offsetY: 6,
    },
  ],
  patients: [],
  staffAndVehicles: [],
};
