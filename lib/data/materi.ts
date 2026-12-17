/**
 * DATA MATERI penggolongan obat: satu-satunya sumber teks materi, Buku Saku Golongan Obat,
 * tanda peringatan P No. 1–6, dan daftar sumber.
 *
 * Teks disalin persis dari naskah pemilik proyek (sementara, disusun dari sumber internet dan
 * akan disesuaikan dengan modul ajar guru). Komponen layar TIDAK boleh menulis ulang teks ini:
 * ambil dari sini. Bila teks terlalu panjang untuk layar, beri tahu pemilik proyek; jangan dipotong.
 *
 * Kode logo: bebas = hijau, bebas_terbatas = biru, keras = merah huruf K,
 * narkotika = palang medali merah.
 */

export type NomorMateri = 1 | 2 | 3 | 4 | 5 | 6;
export type TingkatMateri = "mudah" | "sedang" | "sulit";
export type LogoGolonganId = "bebas" | "bebas_terbatas" | "keras" | "narkotika";
export type GolonganId =
  | "bebas"
  | "bebas_terbatas"
  | "keras"
  | "owa"
  | "psikotropika"
  | "narkotika";
export type NomorTandaP = 1 | 2 | 3 | 4 | 5 | 6;

/** Satu baris "Tanda khusus": teks persis + logo yang digambar di sampingnya. */
export interface BarisTandaKhusus {
  logo: LogoGolonganId;
  teks: string;
}

export interface Materi {
  nomor: NomorMateri;
  judul: string;
  /** Materi N dimainkan sebagai Level N. */
  level: number;
  tingkat: TingkatMateri;
  tujuan: string;
  pengertian: string;
  tandaKhusus: readonly BarisTandaKhusus[];
  tandaPeringatan: string;
  /** Tampilkan keenam kotak P No. 1–6 (grid 2 kolom) di bawah tanda peringatan. */
  tampilkanSemuaTandaP: boolean;
  contohObat: readonly string[];
  ingatSaatMelayani: readonly string[];
  golonganTerkait: readonly GolonganId[];
  /** Nomor pada DAFTAR_SUMBER. */
  sumber: readonly number[];
}

export interface Golongan {
  id: GolonganId;
  nama: string;
  logo: LogoGolonganId;
  pengertian: string;
  tandaKhusus: string;
  perluResep: { jawaban: "ya" | "tidak"; teks: string };
  tempatMemperoleh: string;
  tandaPeringatan: string;
  contohObat: readonly string[];
  saatMelayani: readonly string[];
  sumber: readonly number[];
}

export interface TandaPeringatanP {
  nomor: NomorTandaP;
  /** Bunyi lengkap pada kotak hitam. */
  bunyi: string;
  arti: string;
  contoh: string;
}

export interface Sumber {
  nomor: number;
  kutipan: string;
  url: string;
}

export const LABEL_TINGKAT_MATERI: Record<TingkatMateri, string> = {
  mudah: "Mudah",
  sedang: "Sedang",
  sulit: "Sulit",
};

export const DAFTAR_MATERI: readonly Materi[] = [
  {
    nomor: 1,
    judul: "Tanda Khusus Golongan Obat",
    level: 1,
    tingkat: "mudah",
    tujuan: "Siswa dapat menentukan golongan obat dari tanda khusus pada kemasan.",
    pengertian:
      "Penggolongan obat dibuat agar obat dipakai secara tepat, aman, dan bertanggung jawab. Setiap golongan ditandai logo khusus pada kemasan, sehingga petugas apotek dapat mengenali golongan obat hanya dengan melihat kemasannya.",
    tandaKhusus: [
      { logo: "bebas", teks: "Obat bebas: lingkaran hijau dengan garis tepi hitam." },
      { logo: "bebas_terbatas", teks: "Obat bebas terbatas: lingkaran biru dengan garis tepi hitam." },
      {
        logo: "keras",
        teks: "Obat keras: lingkaran merah dengan garis tepi hitam dan huruf K yang menyentuh garis tepi.",
      },
    ],
    tandaPeringatan:
      "Obat bebas terbatas selalu disertai kotak peringatan hitam bertulisan putih, yaitu P No. 1 sampai P No. 6. Rinciannya dipelajari di Materi 3.",
    tampilkanSemuaTandaP: false,
    contohObat: [
      "Obat bebas: parasetamol, vitamin C, antasida.",
      "Obat bebas terbatas: CTM, dimenhidrinat, ibuprofen.",
      "Obat keras: amoksisilin, asam mefenamat.",
    ],
    ingatSaatMelayani: [
      "Lihat logo pada kemasan sebelum menentukan golongan.",
      "Logo hijau dan logo biru boleh tanpa resep; logo merah berhuruf K wajib dengan resep dokter.",
      "Jangan menebak golongan dari nama atau warna kemasan, tetapi dari logonya.",
    ],
    golonganTerkait: ["bebas", "bebas_terbatas", "keras"],
    sumber: [1, 9],
  },
  {
    nomor: 2,
    judul: "Obat Tanpa Resep",
    level: 2,
    tingkat: "mudah",
    tujuan: "Siswa dapat memilih obat bebas atau obat bebas terbatas yang sesuai untuk keluhan ringan.",
    pengertian:
      "Obat bebas dan obat bebas terbatas relatif aman dipakai untuk pengobatan sendiri (swamedikasi), misalnya untuk demam, nyeri, batuk, dan maag. Menurut Permenkes 919/1993, obat yang boleh diserahkan tanpa resep tidak dikontraindikasikan untuk ibu hamil, anak di bawah 2 tahun, dan orang tua di atas 65 tahun, serta manfaat dan keamanannya dapat dipertanggungjawabkan untuk pengobatan sendiri.",
    tandaKhusus: [
      { logo: "bebas", teks: "Obat bebas: lingkaran hijau dengan garis tepi hitam." },
      { logo: "bebas_terbatas", teks: "Obat bebas terbatas: lingkaran biru dengan garis tepi hitam." },
    ],
    tandaPeringatan:
      "Obat bebas terbatas boleh diserahkan tanpa resep, tetapi kemasannya memuat tanda peringatan yang harus dijelaskan kepada pelanggan.",
    tampilkanSemuaTandaP: false,
    contohObat: [
      "Demam atau nyeri: parasetamol (obat bebas).",
      "Maag: antasida (obat bebas).",
      "Mabuk perjalanan: dimenhidrinat (obat bebas terbatas).",
      "Alergi atau bersin-bersin: CTM (obat bebas terbatas).",
    ],
    ingatSaatMelayani: [
      "Tanyakan keluhan dan siapa yang akan memakai obat, terutama anak, ibu hamil, atau lansia.",
      "Pilih obat bebas atau obat bebas terbatas yang sesuai keluhan.",
      "Jelaskan dosis dan aturan pakai sesuai kemasan.",
      "Sarankan ke dokter bila keluhan tidak membaik.",
    ],
    golonganTerkait: ["bebas", "bebas_terbatas"],
    sumber: [8, 4, 1],
  },
  {
    nomor: 3,
    judul: "Tanda Peringatan P No. 1–6",
    level: 3,
    tingkat: "sedang",
    tujuan: "Siswa dapat memilih tanda peringatan yang sesuai dengan cara pakai suatu sediaan.",
    pengertian:
      "Obat bebas terbatas wajib mencantumkan tanda peringatan berupa persegi panjang hitam bertulisan putih. Ada enam tanda peringatan, dan setiap tanda menunjukkan cara pakai obat: diminum sesuai aturan, dikumur, dipakai di luar badan, dibakar, tidak boleh ditelan, atau supositoria wasir.",
    tandaKhusus: [
      {
        logo: "bebas_terbatas",
        teks: "Lingkaran biru dengan garis tepi hitam, ditambah satu kotak peringatan P.",
      },
    ],
    tandaPeringatan: "Lihat daftar P No. 1 sampai P No. 6 beserta artinya.",
    tampilkanSemuaTandaP: true,
    contohObat: [
      "P No. 1: tablet CTM, obat flu dan batuk.",
      "P No. 2: obat kumur povidon iodin.",
      "P No. 3: salep, krim, atau losion kulit.",
      "P No. 4: rokok atau serbuk asma (sekarang jarang).",
      "P No. 5: supositoria pencahar bisakodil.",
      "P No. 6: supositoria wasir.",
    ],
    ingatSaatMelayani: [
      "Baca nomor P pada kemasan sebelum menyerahkan obat.",
      "Jelaskan cara pakai sesuai tanda P kepada pelanggan.",
      "Tegaskan bahwa obat kumur, obat luar, dan supositoria tidak boleh ditelan.",
    ],
    golonganTerkait: ["bebas_terbatas"],
    sumber: [10, 12, 9],
  },
  {
    nomor: 4,
    judul: "Obat Keras dan Obat Wajib Apotek",
    level: 4,
    tingkat: "sedang",
    tujuan:
      "Siswa dapat menolak atau mengarahkan permintaan obat keras tanpa resep, dan mengenali obat wajib apotek.",
    pengertian:
      "Obat keras hanya boleh diserahkan dengan resep dokter. Pengecualiannya adalah obat wajib apotek (OWA), yaitu obat keras tertentu yang boleh diserahkan apoteker di apotek tanpa resep dokter, dengan batas jumlah per pasien.",
    tandaKhusus: [
      {
        logo: "keras",
        teks: 'Obat keras: lingkaran merah dengan garis tepi hitam dan huruf K, serta tulisan "Harus dengan resep dokter".',
      },
      { logo: "keras", teks: "OWA memakai tanda obat keras karena termasuk obat keras." },
    ],
    tandaPeringatan: "Obat keras dan OWA tidak memakai tanda peringatan P.",
    tampilkanSemuaTandaP: false,
    contohObat: [
      "Obat keras: amoksisilin, asam mefenamat, obat darah tinggi, obat diabetes.",
      "Obat wajib apotek: omeprazol.",
    ],
    ingatSaatMelayani: [
      "Pelanggan meminta obat keras tanpa resep: tolak dengan sopan dan sarankan ke dokter.",
      "Obat termasuk OWA: serahkan melalui apoteker sesuai batas jumlah.",
      "Untuk OWA, apoteker mencatat data pasien dan obat, lalu menjelaskan dosis, aturan pakai, kontraindikasi, dan efek samping.",
    ],
    golonganTerkait: ["keras", "owa"],
    sumber: [1, 3, 12, 11],
  },
  {
    nomor: 5,
    judul: "Gabungan Tanda dan Peringatan",
    level: 5,
    tingkat: "sulit",
    tujuan:
      "Siswa dapat menggolongkan beberapa obat sekaligus dan memilih tanda peringatan obat bebas terbatas.",
    pengertian:
      "Pelanggan dapat membawa beberapa obat sekaligus. Setiap obat digolongkan sendiri-sendiri dari logonya, lalu tanda peringatan dipilih untuk obat bebas terbatas. Golongan obat juga dapat berubah. Melalui Permenkes 28/2022, misalnya, beberapa obat keras menjadi obat bebas terbatas dengan batas kadar dan kemasan, seperti tablet setirizin paling banyak 10 mg dengan kemasan paling banyak 10 tablet, serta piroksikam untuk pemakaian luar dengan kadar paling banyak 0,5%.",
    tandaKhusus: [
      { logo: "bebas", teks: "Hijau: obat bebas." },
      { logo: "bebas_terbatas", teks: "Biru: obat bebas terbatas." },
      { logo: "keras", teks: "Merah berhuruf K: obat keras, termasuk OWA." },
    ],
    tandaPeringatan:
      "Untuk setiap obat bebas terbatas, pilih P No. 1 sampai P No. 6 sesuai cara pakainya.",
    tampilkanSemuaTandaP: false,
    contohObat: [
      "Parasetamol tablet: obat bebas.",
      "CTM tablet: obat bebas terbatas, P No. 1.",
      "Obat kumur povidon iodin: obat bebas terbatas, P No. 2.",
      "Amoksisilin: obat keras, wajib resep.",
    ],
    ingatSaatMelayani: [
      "Periksa obat satu per satu; jangan menyamaratakan golongan semua obat.",
      "Zat aktif yang sama dapat berbeda golongan bergantung pada kadar dan kemasannya, jadi selalu lihat logo pada kemasan.",
      "Pelayanan dianggap tepat hanya jika semua obat digolongkan dengan benar.",
    ],
    golonganTerkait: ["bebas", "bebas_terbatas", "keras", "owa"],
    sumber: [5, 1, 10],
  },
  {
    nomor: 6,
    judul: "Resep, Psikotropika, dan Narkotika",
    level: 6,
    tingkat: "sulit",
    tujuan: "Siswa dapat menelaah golongan setiap obat dalam resep, termasuk psikotropika dan narkotika.",
    pengertian:
      "Resep adalah permintaan tertulis dari dokter, dokter gigi, atau dokter hewan kepada apoteker untuk menyediakan dan menyerahkan obat bagi pasien. Sebelum dilayani, resep dikaji dari sisi administrasi, kesesuaian farmasetik, dan pertimbangan klinis. Dalam resep bisa terdapat obat keras, psikotropika, dan narkotika, yang ketiganya wajib dengan resep dokter.",
    tandaKhusus: [
      {
        logo: "keras",
        teks: "Psikotropika: sama dengan obat keras, yaitu lingkaran merah dengan garis tepi hitam dan huruf K.",
      },
      {
        logo: "narkotika",
        teks: "Narkotika: palang medali merah di dalam lingkaran putih bergaris tepi merah.",
      },
    ],
    tandaPeringatan:
      "Psikotropika dan narkotika tidak memakai tanda peringatan P, tetapi peredarannya diawasi ketat.",
    tampilkanSemuaTandaP: false,
    contohObat: [
      "Psikotropika golongan IV: diazepam, alprazolam, lorazepam, klobazam.",
      "Narkotika golongan III: kodein.",
      "Narkotika golongan II: morfin, fentanil.",
    ],
    ingatSaatMelayani: [
      "Telaah golongan setiap obat yang tertulis di resep.",
      "Psikotropika dan narkotika hanya dilayani dari resep asli, atau salinan resep buatan apotek itu sendiri yang obatnya belum diambil seluruhnya.",
      "Tolak pembelian psikotropika atau narkotika tanpa resep, juga pengulangan resep dari apotek lain.",
      "Penyerahan kepada pasien dilakukan oleh apoteker.",
    ],
    golonganTerkait: ["keras", "psikotropika", "narkotika"],
    sumber: [7, 4, 2, 6, 14],
  },
];

/** GOLONGAN UNTUK BUKU SAKU, urut seperti daftar di kolom kiri Buku Saku. */
export const DAFTAR_GOLONGAN: readonly Golongan[] = [
  {
    id: "bebas",
    nama: "Obat Bebas",
    logo: "bebas",
    pengertian:
      "Obat yang boleh dibeli tanpa resep dokter untuk mengatasi keluhan ringan secara mandiri (swamedikasi).",
    tandaKhusus: "Lingkaran hijau dengan garis tepi hitam.",
    perluResep: { jawaban: "tidak", teks: "Tidak perlu resep dokter." },
    tempatMemperoleh: "Apotek, toko obat berizin, hingga warung dan swalayan.",
    tandaPeringatan: "Tidak memakai tanda peringatan P.",
    contohObat: ["Parasetamol", "Vitamin C", "Antasida", "Oralit"],
    saatMelayani: [
      "Boleh diserahkan tanpa resep dokter.",
      "Tetap jelaskan dosis, aturan pakai, dan informasi pada kemasan.",
      "Sarankan ke dokter bila keluhan tidak membaik setelah waktu pemakaian yang dianjurkan.",
    ],
    sumber: [1, 13, 12],
  },
  {
    id: "bebas_terbatas",
    nama: "Obat Bebas Terbatas",
    logo: "bebas_terbatas",
    pengertian:
      "Obat yang sebenarnya termasuk obat keras, tetapi dalam batas tertentu masih boleh diserahkan tanpa resep dokter, dengan tanda peringatan pada kemasan.",
    tandaKhusus:
      "Lingkaran biru dengan garis tepi hitam, disertai kotak peringatan hitam bertulisan putih (P No. 1 sampai P No. 6).",
    perluResep: {
      jawaban: "tidak",
      teks: "Tidak perlu resep dokter, tetapi hanya dalam jumlah, kadar, atau kemasan tertentu.",
    },
    tempatMemperoleh: "Apotek dan toko obat berizin.",
    tandaPeringatan:
      "Wajib ada salah satu tanda peringatan P No. 1 sampai P No. 6 sesuai cara pakai obat.",
    contohObat: [
      "CTM (klorfeniramin maleat)",
      "Dimenhidrinat (antimabuk)",
      "Ibuprofen",
      "Obat kumur povidon iodin",
    ],
    saatMelayani: [
      "Boleh diserahkan tanpa resep dokter dalam jumlah terbatas.",
      "Baca tanda peringatan P pada kemasan, lalu jelaskan cara pakainya kepada pelanggan.",
      "Ingatkan bahwa obat luar, obat kumur, dan supositoria tidak boleh ditelan.",
    ],
    sumber: [1, 13, 10],
  },
  {
    id: "keras",
    nama: "Obat Keras",
    logo: "keras",
    pengertian:
      "Obat yang hanya boleh diserahkan berdasarkan resep dokter karena risiko efek sampingnya lebih besar dan dapat menimbulkan keracunan bila dosisnya salah.",
    tandaKhusus:
      'Lingkaran merah dengan garis tepi hitam dan huruf K hitam yang menyentuh garis tepi. Kemasan juga mencantumkan tulisan "Harus dengan resep dokter".',
    perluResep: { jawaban: "ya", teks: "Wajib dengan resep dokter." },
    tempatMemperoleh: "Apotek, dengan resep dokter.",
    tandaPeringatan: "Tidak memakai tanda peringatan P.",
    contohObat: ["Amoksisilin (antibiotik)", "Asam mefenamat", "Obat darah tinggi", "Obat diabetes"],
    saatMelayani: [
      "Minta resep dokter sebelum menyerahkan obat.",
      "Jika pelanggan tidak membawa resep, tolak dengan sopan dan sarankan memeriksakan diri ke dokter.",
      "Pengecualian hanya untuk obat yang termasuk obat wajib apotek dan diserahkan oleh apoteker.",
    ],
    sumber: [1, 12, 11],
  },
  {
    id: "owa",
    nama: "Obat Wajib Apotek (OWA)",
    logo: "keras",
    pengertian:
      "Obat keras tertentu yang boleh diserahkan apoteker kepada pasien di apotek tanpa resep dokter. Daftarnya ditetapkan dalam OWA No. 1 (Kepmenkes 347/1990), OWA No. 2 (Permenkes 924/1993), dan OWA No. 3 (Kepmenkes 1176/1999).",
    tandaKhusus:
      "Tanda obat keras (lingkaran merah dengan huruf K), karena OWA termasuk obat keras.",
    perluResep: {
      jawaban: "tidak",
      teks: "Boleh tanpa resep dokter, tetapi hanya diserahkan oleh apoteker di apotek dengan batas jumlah tertentu.",
    },
    tempatMemperoleh: "Hanya di apotek, diserahkan langsung oleh apoteker.",
    tandaPeringatan: "Tidak memakai tanda peringatan P.",
    contohObat: ["Omeprazol"],
    saatMelayani: [
      "Pastikan obat diserahkan oleh apoteker.",
      "Patuhi batas jumlah obat per pasien.",
      "Catat data pasien dan obat yang diserahkan.",
      "Beri informasi dosis, aturan pakai, kontraindikasi, efek samping, dan hal lain yang perlu diperhatikan.",
    ],
    sumber: [3, 1],
  },
  {
    id: "psikotropika",
    nama: "Psikotropika",
    logo: "keras",
    pengertian:
      "Zat atau obat, alami maupun sintetis, bukan narkotika, yang bekerja pada susunan saraf pusat dan mengubah aktivitas mental dan perilaku. Psikotropika dibagi menjadi golongan I sampai IV; golongan IV paling banyak dipakai untuk pengobatan dengan potensi ketergantungan paling ringan.",
    tandaKhusus: "Sama dengan tanda obat keras: lingkaran merah dengan garis tepi hitam dan huruf K.",
    perluResep: { jawaban: "ya", teks: "Wajib dengan resep dokter." },
    tempatMemperoleh:
      "Apotek dan fasilitas pelayanan kefarmasian lain, hanya berdasarkan resep dokter.",
    tandaPeringatan: "Tidak memakai tanda peringatan P.",
    contohObat: ["Diazepam", "Alprazolam", "Lorazepam", "Klobazam"],
    saatMelayani: [
      "Hanya dilayani dengan resep dokter.",
      "Layani resep asli, atau salinan resep buatan apotek itu sendiri yang obatnya belum diambil seluruhnya.",
      "Jangan melayani pembelian tanpa resep atau pengulangan resep dari apotek lain.",
      "Penyerahan kepada pasien dilakukan oleh apoteker.",
    ],
    sumber: [2, 6, 14],
  },
  {
    id: "narkotika",
    nama: "Narkotika",
    logo: "narkotika",
    pengertian:
      "Zat atau obat dari tanaman atau bukan tanaman, sintetis maupun semisintetis, yang dapat menurunkan atau mengubah kesadaran, menghilangkan rasa nyeri, dan menimbulkan ketergantungan. Narkotika golongan I tidak dipakai untuk pengobatan, golongan II dipakai sebagai pilihan terakhir, dan golongan III dipakai untuk pengobatan dengan risiko ketergantungan lebih rendah.",
    tandaKhusus: "Palang medali merah di dalam lingkaran putih bergaris tepi merah.",
    perluResep: { jawaban: "ya", teks: "Wajib dengan resep dokter." },
    tempatMemperoleh:
      "Apotek dan fasilitas pelayanan kefarmasian lain, hanya berdasarkan resep dokter.",
    tandaPeringatan: "Tidak memakai tanda peringatan P.",
    contohObat: ["Kodein (golongan III)", "Morfin (golongan II)", "Fentanil (golongan II)"],
    saatMelayani: [
      "Hanya dilayani dengan resep dokter.",
      "Layani resep asli, atau salinan resep buatan apotek itu sendiri yang obatnya belum diambil seluruhnya.",
      "Jangan melayani pembelian tanpa resep atau pengulangan resep dari apotek lain.",
      "Penyerahan kepada pasien dilakukan oleh apoteker.",
    ],
    sumber: [2, 6, 14],
  },
];

/** TANDA PERINGATAN (kotak hitam, tulisan putih). */
export const DAFTAR_TANDA_P: readonly TandaPeringatanP[] = [
  {
    nomor: 1,
    bunyi: "Awas! Obat keras. Bacalah aturan pemakaian.",
    arti: "Obat diminum atau ditelan, tetapi dosis dan aturan pakainya harus diikuti dengan tepat.",
    contoh: "Tablet CTM (klorfeniramin maleat), obat flu dan batuk",
  },
  {
    nomor: 2,
    bunyi: "Awas! Obat keras. Hanya untuk kumur, jangan ditelan.",
    arti: "Obat hanya untuk berkumur dan tidak boleh ditelan.",
    contoh: "Obat kumur antiseptik povidon iodin",
  },
  {
    nomor: 3,
    bunyi: "Awas! Obat keras. Hanya untuk bagian luar dari badan.",
    arti: "Obat dioleskan atau dipakai di bagian luar tubuh, seperti salep, krim, dan losion kulit, dan berbahaya bila ditelan.",
    contoh: "Salep, krim, atau losion untuk kulit",
  },
  {
    nomor: 4,
    bunyi: "Awas! Obat keras. Hanya untuk dibakar.",
    arti: "Obat dibakar lalu asapnya dihirup. Sediaan seperti ini sekarang sudah jarang diproduksi.",
    contoh: "Rokok atau serbuk asma",
  },
  {
    nomor: 5,
    bunyi: "Awas! Obat keras. Tidak boleh ditelan.",
    arti: "Obat tidak boleh masuk ke saluran cerna karena dapat berbahaya bila tertelan.",
    contoh: "Supositoria pencahar bisakodil",
  },
  {
    nomor: 6,
    bunyi: "Awas! Obat keras. Obat wasir, jangan ditelan.",
    arti: "Obat wasir berbentuk supositoria yang dimasukkan melalui anus, bukan ditelan.",
    contoh: "Supositoria wasir",
  },
];

export const DAFTAR_SUMBER: readonly Sumber[] = [
  {
    nomor: 1,
    kutipan:
      "Direktorat Jenderal Kesehatan Lanjutan, Kementerian Kesehatan RI (Erni Bachran, apt.) (2026). Kenali Penggolongan Obat di Indonesia, Jangan Salah Pilih, Gunakan Obat secara Bijak.",
    url: "https://keslan.kemkes.go.id/view_artikel/4482/kenali-penggolongan-obat-di-indonesia-jangan-salah-pilih-gunakan-obat-secara-bijak",
  },
  {
    nomor: 2,
    kutipan:
      "Direktorat Jenderal Kesehatan Lanjutan, Kementerian Kesehatan RI (Ananta Budi Wicaksono, apt.) (2022). Narkotika dan Psikotropika.",
    url: "https://keslan.kemkes.go.id/view_artikel/1479/narkotika-dan-psikotropika",
  },
  {
    nomor: 3,
    kutipan:
      "Kementerian Kesehatan RI (1990). Keputusan Menteri Kesehatan Nomor 347/MenKes/SK/VII/1990 tentang Obat Wajib Apotik.",
    url: "https://regulasi.bkpk.kemkes.go.id/detail/5ebbe165-65df-4800-895f-44610e4eba7b/unduh",
  },
  {
    nomor: 4,
    kutipan:
      "Kementerian Kesehatan RI (1993). Peraturan Menteri Kesehatan Nomor 919/MENKES/PER/X/1993 tentang Kriteria Obat yang Dapat Diserahkan tanpa Resep.",
    url: "https://jdih.kemkes.go.id/common/dokumen/1993Permenkes919.pdf",
  },
  {
    nomor: 5,
    kutipan:
      "Kementerian Kesehatan RI (2022). Peraturan Menteri Kesehatan Nomor 28 Tahun 2022 tentang Perubahan Penggolongan, Pembatasan, dan Kategori Obat.",
    url: "https://jdih.kemkes.go.id/common/dokumen/2022permenkes028.pdf",
  },
  {
    nomor: 6,
    kutipan:
      "Kementerian Kesehatan RI (2023). Peraturan Menteri Kesehatan Nomor 5 Tahun 2023 tentang Narkotika, Psikotropika, dan Prekursor Farmasi.",
    url: "https://e-pharm.kemkes.go.id/front/pdf/PMK052023.pdf",
  },
  {
    nomor: 7,
    kutipan:
      "Kementerian Kesehatan RI (2016). Peraturan Menteri Kesehatan Nomor 73 Tahun 2016 tentang Standar Pelayanan Kefarmasian di Apotek.",
    url: "https://regulasi.bkpk.kemkes.go.id/detail/7b76dd95-890b-48f0-aea3-8fea23d1b6de/unduh",
  },
  {
    nomor: 8,
    kutipan:
      "Direktorat Jenderal Kefarmasian dan Alat Kesehatan, Kementerian Kesehatan RI (2014). Pedoman Penggunaan Obat Bebas dan Bebas Terbatas.",
    url: "https://farmalkes.kemkes.go.id/2014/12/pedoman-penggunaan-obat-bebas-dan-bebas-terbatas/",
  },
  {
    nomor: 9,
    kutipan: "Badan Pengawas Obat dan Makanan RI. Cek Kemasan Obatmu Sekarang.",
    url: "https://www.pom.go.id/index.php/katabpom/cek-kemasan-obatmu-sekarang",
  },
  {
    nomor: 10,
    kutipan:
      "Halodoc (ditinjau Redaksi Halodoc) (2026). Kenali Makna Logo Biru pada Obat dan Aturan Pakainya.",
    url: "https://www.halodoc.com/artikel/kenali-makna-logo-biru-pada-obat-dan-aturan-pakainya",
  },
  {
    nomor: 11,
    kutipan:
      "Halodoc (ditinjau Redaksi Halodoc) (2026). Mengenal Penggolongan Obat agar Tidak Salah Konsumsi.",
    url: "https://www.halodoc.com/artikel/mengenal-penggolongan-obat-agar-tidak-salah-konsumsi",
  },
  {
    nomor: 12,
    kutipan: "Hello Sehat (ditinjau apt. Ambar Khaerinnisa) (2023). Golongan Obat.",
    url: "https://hellosehat.com/obat-suplemen/golongan-obat",
  },
  {
    nomor: 13,
    kutipan: "Alodokter. Agar Obat tanpa Resep Dokter Tidak Menjadi Berbahaya.",
    url: "https://www.alodokter.com/agar-obat-tanpa-resep-dokter-tidak-menjadi-berbahaya",
  },
  {
    nomor: 14,
    kutipan:
      "Repositori Universitas Padjadjaran (sumber sekunder). Laporan praktik kerja profesi apoteker (pelayanan resep narkotika dan psikotropika di apotek).",
    url: "https://repository.unpad.ac.id/server/api/core/bitstreams/9a56ec1f-2aa5-43f6-ad3e-00b800b86905/content",
  },
];

export const NOMOR_MATERI: readonly NomorMateri[] = [1, 2, 3, 4, 5, 6];

export function ambilMateri(nomor: NomorMateri): Materi {
  const m = DAFTAR_MATERI.find((x) => x.nomor === nomor);
  if (!m) throw new Error(`Materi ${nomor} tidak ada`);
  return m;
}

export function ambilGolongan(id: GolonganId): Golongan {
  const g = DAFTAR_GOLONGAN.find((x) => x.id === id);
  if (!g) throw new Error(`Golongan ${id} tidak ada`);
  return g;
}

export function ambilTandaP(nomor: NomorTandaP): TandaPeringatanP {
  const p = DAFTAR_TANDA_P.find((x) => x.nomor === nomor);
  if (!p) throw new Error(`Tanda P No. ${nomor} tidak ada`);
  return p;
}

export function ambilSumber(nomor: number): Sumber | undefined {
  return DAFTAR_SUMBER.find((x) => x.nomor === nomor);
}

/**
 * Memecah bunyi kotak P menjadi dua baris tanpa mengubah teksnya:
 * "Awas! Obat keras." dan sisanya ("Bacalah aturan pemakaian.").
 */
export function pecahBunyiTandaP(bunyi: string): { kepala: string; isi: string } {
  const batas = "Awas! Obat keras.";
  if (bunyi.startsWith(batas)) {
    return { kepala: batas, isi: bunyi.slice(batas.length).trim() };
  }
  return { kepala: "", isi: bunyi };
}

export function apakahNomorMateri(n: unknown): n is NomorMateri {
  return typeof n === "number" && (NOMOR_MATERI as readonly number[]).includes(n);
}
