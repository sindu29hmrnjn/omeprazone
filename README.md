# OmepraZone

**Mainkan Langsung (Live):** https://www.dakusaido.web.id  
*(Domain cadangan Vercel: https://omeprazone.vercel.app)*

> **Pernyataan Edukasi**: Seluruh nama sediaan obat, aturan pakai (*Signa*), skenario *Look-Alike Sound-Alike (LASA)*, dan kuis *Patient Counseling* di dalam aplikasi ini disusun semata-mata untuk tujuan edukasi & simulasi permainan, bukan pedoman klinis maupun nasihat medis.

Game web simulasi pelayanan instalasi farmasi rumah sakit 2D *top-down pixel-art* (`08:00–17:00` waktu game) yang dapat dimainkan di PC maupun perangkat seluler (*landscape*). Permainan berlangsung di dua ruangan: **Kasir** (ruang utama) dan **Lab Racik** (ruang pendukung di sebelahnya).

---

## Dokumentasi Rekayasa Perangkat Lunak

Dokumen lengkap ada di folder [`docs/rpl/`](docs/rpl/). Semua isi diambil dari kode, tes, dan migrasi pada commit `cdcb38c` (15 Desember 2026 WITA). Diagram ditulis dalam Mermaid sehingga tampil langsung di GitHub.

> **Catatan:** tampilan (UI) masih bisa berubah. Bagian tentang layar, wireframe, dan mockup mengikuti kode saat dokumen ditulis.

| No | Dokumen | Ringkasan |
|---|---|---|
| 1 | [Model pengembangan](docs/rpl/01-model-pengembangan.md) | Iterative & Incremental: 5 fase awal, fase perbaikan A–G dan tiga iterasi lanjutan (peta gabungan dan NPC, perbaikan lanjutan, Mode 7 Hari dan HP), alasan memilih model ini dan bukan Waterfall, Scrum, atau Prototyping |
| 2 | [SRS](docs/rpl/02-SRS.md) (ISO/IEC/IEEE 29148) | 4 jenis pengguna (tamu, pemain, admin, pemilik), 68 kebutuhan fungsional (FR-01 s.d. FR-67, ditambah FR-28a), 20 kebutuhan non-fungsional yang dipetakan ke ISO/IEC 25010, matriks keterlacakan ke tes |
| 3 | [SDD](docs/rpl/03-SDD.md) (IEEE 1016) | arsitektur berlapis, API engine, modul domain, desain data dan RLS, cookie, tabel API dan kode status, desain keamanan, desain antarmuka |
| 4 | [Diagram](docs/rpl/04-diagram.md) | 25 diagram: ERD, Use Case, Activity, Sequence, State Machine, Flowchart (termasuk masuk ruang Lab Racik dan cara staf NPC menghubungi karakter), Class, Component, Deployment, User Flow, DFD level 0 dan 1 |
| 5 | [STD](docs/rpl/05-STD.md) (ISO/IEC/IEEE 29119) | rencana uji, 74 kasus black box, white box (cakupan kode dan uji jalur dasar), unit, integrasi, E2E, keamanan, kinerja, bot, laporan insiden, evaluasi ISO/IEC 25010 |
| 6 | [Panduan Pengguna](docs/rpl/06-panduan-pengguna.md) | cara membuka game, menu, Pemilihan Materi (Atur Permainan, Materi Terpilih, Mulai Level), Buku Saku Golongan Obat, Mode 7 Hari (disembunyikan) dan simpan progres, HP dalam game, kontrol keyboard dan sentuh, peta gabungan, rekan kerja NPC, bantuan Mudah, ruang Lab Racik, akun dan hapus akun, mode admin, masalah umum |
| 7 | [Wireframe dan Mockup](docs/rpl/07-wireframe-mockup.md) | 8 layar dalam versi low-fi dan piksel berwarna di Figma (dibuat sebelum peta gabungan; layar baru seperti langkah atur shift, HP, dan kampanye belum digambar) |

**Wireframe dan mockup (Figma):** [OmepraZone - Wireframe & Mockup](https://www.figma.com/design/YW8wMzk0rNxUUY33CWeWwq)

### Ringkasan hasil pengujian (commit `cdcb38c`, 15 Desember 2026 WITA)

Dijalankan di GitHub Actions run [49391044000](https://github.com/mechimechirimechi/omeprazone/actions/runs/49391044000) (Ubuntu, Node.js 24, Chromium) pada `main` `cdcb38c`, dan tes Vitest diulang secara lokal (Node.js 22, tanpa browser). Rincian di [STD](docs/rpl/05-STD.md).

| Pengujian | Hasil |
|---|---|
| Lint, typecheck, build | lulus |
| Tes Vitest (unit, integrasi, keamanan) | 283 dari 283 lulus (174 unit, 109 keamanan) |
| Cakupan kode (pernyataan / cabang) | 70,92 % / 58,56 % |
| Keamanan (API, admin, RLS, header, statis, browser, pemindai rahasia) | 109 + 2 tes lulus, 0 rahasia bocor, 0 kerentanan dependensi |
| E2E di 6 ukuran layar | 56 lulus, 16 dilewati karena tidak berlaku, 0 gagal |
| Tata letak dan aksesibilitas | 35 lulus, 1 dilewati, 0 gagal |
| Kinerja | 11 dari 11 target terpenuhi. Waktu sampai interaktif di simulasi 4G median 3 run 625 ms (target 1000 ms; run 16 Des di PR #22) setelah layar pembuka dibuat tanpa React. JS sampai menu 175,7 KB gzip (pembuka 8,6 KB + game 167,1 KB) |

---|---|
| Lint, typecheck, build | lulus |
| Tes Vitest (unit, integrasi, keamanan) | 227 dari 227 lulus (127 unit, 100 keamanan) |
| Cakupan kode (pernyataan / cabang) | 70,86 % / 58,74 % |
| Keamanan (API, admin, RLS, header, statis, browser, pemindai rahasia) | 100 + 2 tes lulus, 0 rahasia bocor, 0 kerentanan dependensi |
| E2E di 6 ukuran layar | 56 lulus, 16 dilewati karena tidak berlaku, 0 gagal |
| Tata letak dan aksesibilitas | 35 lulus, 1 dilewati, 0 gagal. Catatan: di run CI berikutnya pada kode yang sama (`main` `4ae6dd7` dan `92250dd`), cek kontras modal event gagal sekali di satu ukuran layar (INC-08) |
| Kinerja | 10 dari 11 target terpenuhi (Lighthouse ponsel 100, TBT 52 ms, unduhan awal 916 KB, JS awal 162,6 KB). Belum terpenuhi: waktu sampai interaktif di simulasi 4G 3510 ms (target 2500 ms); run CI sebelumnya pada kode yang sama mendapat 3037 ms |

---

## 1. Teknologi, Bahasa Pemrograman, & Database

| Lapisan | Teknologi yang Digunakan | Keterangan |
|---|---|---|
| **Bahasa Pemrograman** | **TypeScript `6.0.3`** (`strict` mode), **SQL (PostgreSQL)**, **CSS3 / HTML5** | Tipe data ketat di seluruh engine kanvas, state UI, dan API server |
| **Framework Web** | **Next.js `16.5.1`** (App Router & Route Handlers) + **React `19.3.1`** | SSR/static shell untuk UI + endpoint server `/api/scores` (`runtime = "nodejs"`) |
| **Engine Grafis & Audio** | **HTML5 Canvas 2D** + **Web Audio API** | Loop `requestAnimationFrame` *pixel-perfect* (`imageSmoothingEnabled = false`), *A\* pathfinding*, sintesis BGM & SFX |
| **Styling & Animasi UI** | **Tailwind CSS `v4`** (`@tailwindcss/postcss`) + **Framer Motion `^15.0.2`** | Panel & tombol 9-slice pixel-art kustom + transisi stepped & buku panduan 3D |
| **State Management** | **Zustand `^5.1.0`** | Sinkronisasi *snapshot* HUD ter-*throttle* tanpa `setState` per frame |
| **Database & Keamanan** | **Supabase (PostgreSQL + RLS)** via `@supabase/supabase-js ^2.120.0` | Papan Peringkat Top 20 daring dengan *fallback* otomatis ke `localStorage` |
| **Hosting & PWA** | **Vercel** + **Web App Manifest & Service Worker** (`public/sw.js`) | *Auto-deploy* dari GitHub, sertifikat HTTPS, dan cache aset offline |

---

## 2. Metode Pengembangan

Proyek ini dikembangkan menggunakan pendekatan **Iterative & Incremental Phased Development** (pengembangan bertahap dan berulang):

1. **Fase 1 — Fondasi Engine & Art Direction**: Perancangan *game loop* terpisah (*decoupled*) dengan `requestAnimationFrame` + *clamped delta-time*, pra-pemuatan aset 2-tahap, *pathfinding* `A*`, dan sistem UI 9-slice terpadu.
2. **Fase 2 — Mekanik Inti (*Kasir / Outpatient Dispensing*)**: Implementasi penuh antrean pasien dengan mesin status duduk 8-fase, pembacaan *Rx*, rak obat 3×3 + *Cold Chain*, jebakan **LASA**, dan *Patient Counseling*.
3. **Fase 3 — Ekspansi Modular 4 Unit Lain**: Pembangunan unit *Gudang*, *Rawat Inap*, *Unit VAS*, dan *Ruang Packing* yang memakai ulang engine, sistem stat, event acak, dan rumus skor yang sama (**Data-Driven Design** lewat `balance.ts`, `drugs.ts`, dan `events.ts`). Pada iterasi **Dua Ruangan** keempat unit ini dihapus lagi; game kini berfokus pada Kasir dan ruang Lab Racik.
4. **Fase 4 — Persistensi & Keamanan Papan Peringkat**: Integrasi PostgreSQL Supabase dengan validasi batas kewajaran skor di server, token sesi bertanda tangan **HMAC-SHA256**, dan pembatas laju berbasis database.
5. **Fase 5 — Polish, Audio, Kontrol Ganda, & Rilis Produksi**: Dukungan penuh keyboard PC + sentuh mobile, sintesis Web Audio, optimasi kompresi PNG, dan deploy Vercel + custom domain.

Setelah rilis, pengembangan dilanjutkan dengan perbaikan bertahap (Fase A–G): kontrol ponsel, Lab Racik, akun username dan password, mode admin, kamera dan garis bantu, serta perbaikan tata letak. Iterasi terbaru (**Dua Ruangan**) menyederhanakan peta menjadi Kasir + Lab Racik. Penjelasan lengkap dan alasannya ada di [Model pengembangan](docs/rpl/01-model-pengembangan.md).

---

## 3. Arsitektur Sistem & Entity Relationship Diagram (ERD)

### 3.1 Alur Data & Arsitektur Aplikasi

```mermaid
flowchart LR
  Player["Pemain (PC / Mobile)"] -->|"Input Keyboard & Sentuh"| Engine["Canvas 2D Engine (lib/game/engine.ts)"]
  Engine -->|"Snapshot HUD (~6.6 Hz)"| Store["Zustand Store (lib/store/game-store.ts)"]
  Store -->|"Render HUD & Modal"| UI["React + Tailwind 9-Slice UI"]
  UI -->|"/api/auth/* (cookie HttpOnly)"| Auth["Rute akun (lib/auth/rute.ts)"]
  UI -->|"GET /api/scores?session=1 & POST /api/scores"| API["Rute skor (lib/skor/rute.ts)"]
  Auth -->|"Supabase Auth + profiles/player_progress"| DB["Supabase PostgreSQL (RLS)"]
  API -->|"Sesi akun, HMAC, Plausibility, Rate Limit di DB"| DB
  UI -.->|"Fallback Offline / Tanpa Env"| Local["Browser localStorage"]
```

### 3.2 ERD Database Supabase (`public.scores`)

Database menggunakan **PostgreSQL (Supabase)** dengan tabel utama `public.scores` yang diproteksi **Row Level Security (RLS)**: publik hanya memiliki izin `SELECT` melalui policy `"public read scores"`, sedangkan operasi `INSERT` hanya diizinkan dari sisi server Next.js memakai `SUPABASE_SERVICE_ROLE_KEY`.

```mermaid
erDiagram
  PUBLIC_SCORES {
    uuid id PK "gen_random_uuid()"
    text player_name "NOT NULL, 1..20 chars"
    text character_id "NOT NULL (e.g. susi)"
    text role "CHECK: kasir | gudang | rawat_inap | vas | packing"
    text difficulty "CHECK: mudah | sedang | sulit"
    text shift_length "CHECK: pendek | sedang | penuh"
    integer score "NOT NULL, CHECK: 0..1000000"
    integer served "NOT NULL, DEFAULT 0, >= 0"
    integer mistakes "NOT NULL, DEFAULT 0, >= 0"
    timestamptz created_at "NOT NULL, DEFAULT now()"
  }
```

- **Indeks Komposit**: `(role, difficulty, shift_length, score DESC)` untuk pengambilan Top 20 tercepat per kategori shift.
- **Kolom `role`**: skema tidak berubah. Game sekarang selalu mengirim `kasir`; server dan admin tetap menerima empat nilai lama agar skor lama tetap sah.

ERD di atas hanya tabel skor awal. Sejak migrasi `0002` sampai `0005`, database juga punya `profiles`, `player_progress`, `auth_rate_limits`, `admin_users`, `admin_audit_log`, dan `campaign_saves` (simpanan Mode 7 Hari), serta kolom `scores.user_id` dan `scores.shift_nonce`. ERD lengkapnya ada di [Diagram](docs/rpl/04-diagram.md).

---

## 4. Fitur Utama

- **Dua ruangan (`08:00–17:00` Waktu Game)**:
  1. **Kasir (pelayanan resep rawat jalan)**, ruang utama: antrean pasien & kursi tunggu, **LOKET 1/2**, **CEK RESEP**, rak obat 3×3 (**RAK OBAT** & **KULKAS OBAT 2–8°C**) dengan jebakan obat nama/kemasan mirip (**LASA**), penyerahan obat, kuis konseling pasien 3 pilihan berbatas waktu, **TELEPON**, dan **RUANG ISTIRAHAT**. Pasien datang dan pulang lewat pintu luar di dinding bawah Kasir.
  2. **Lab Racik**, ruang pendukung di sebelah kanan Kasir (satu pintu di dinding kanan Kasir): meja **LAB RACIK** untuk membuat racikan pesanan pasien Kasir, dan rak **PERPUSTAKAAN** berisi buku resep lengkap.
- **Pemilihan Materi penggolongan obat**: **MULAI MAIN → Atur Permainan → Materi Terpilih → Mulai Level → bermain di ruang Kasir**. Ada 6 materi, dan setiap materi dimainkan sebagai satu level (Materi 1 = Level 1, dan seterusnya):
  1. Tanda Khusus Golongan Obat (Mudah)
  2. Obat Tanpa Resep (Mudah)
  3. Tanda Peringatan P No. 1–6 (Sedang)
  4. Obat Keras dan Obat Wajib Apotek (Sedang)
  5. Gabungan Tanda dan Peringatan (Sulit)
  6. Resep, Psikotropika, dan Narkotika (Sulit)

  Layar **Atur Permainan** berisi Pilih Karakter (Doc Susi atau Doc Sensei) dan Pilih Materi (6 kartu dengan label tingkat dan bintang terbaik atau "Belum dimainkan"). Layar **Materi Terpilih** menampilkan tujuan, pengertian, tanda khusus berlogo, contoh obat, tanda peringatan, dan "Ingat saat melayani" sebelum tombol **Mulai Level N**. Nama diambil dari akun yang masuk (tamu mengisi nama di rekap). Semua level memakai tingkat tetap Mudah dan durasi Penuh (`LEVEL_MATERI_BALANCE`), dan HUD menampilkan **Level N** beserta judul materi. Teks materi ada di satu berkas data `lib/data/materi.ts`; kasus pelanggan dan skor per materi dikerjakan terpisah.
- **Bahasa Indonesia sehari-hari**: nama tempat, judul jendela, lencana, golongan obat, bahan racikan, dan teks kejadian memakai bahasa Indonesia (misalnya *Drug Shelf* menjadi **RAK OBAT**, *Pantri* menjadi **RUANG ISTIRAHAT**, *Dispensing 1* menjadi **LOKET 1**, kode resep *Rx-101* menjadi **Resep 101**). Nama obat tetap nama aslinya; istilah farmasi penting tetap disebut dalam kurung, misalnya obat mirip (LASA).
- **Buku Saku Golongan Obat**: enam golongan (bebas, bebas terbatas, keras, OWA, psikotropika, narkotika) dengan logo piksel, daftar tanda peringatan P No. 1–6, dan 14 sumber materi. Dibuka dari menu utama, layar materi, tombol HUD **Buku Saku (R)**, atau tombol `R`. Saat bermain, permainan benar-benar dijeda selama Buku Saku terbuka.
- **Manajemen 5 Indikator & Game Over Dini**: `Tenaga`, `Stamina`, `Moral`, `Uang`, dan `Kacau` (*Game Over* dini aktif bila `Tenaga = 0`, `Moral = 0`, atau `Kacau = 100`).
- **Staf NPC yang bekerja dan sadar**: Doc Towa bekerja di Kasir sesuai tupoksinya (melayani pasien di loket 2 saat antrean ramai, mengambil stok). Saat butuh karaktermu ia datang lewat cutscene, termasuk menyusul ke ruang Lab Racik; keluhan pasien saat kamu di Lab Racik juga dibawakan Doc Towa. Doc Don menjadi pemandu prolog dan tutorial.
- **24 Data Obat Nyata (12 Pasangan LASA)** di `lib/game/drugs.ts` & **10 Event Random Rumah Sakit** di `lib/game/events.ts` (ditambah event khusus kampanye).
- **7 Lencana Pencapaian**, **Rincian Skor & Bintang (0–3)**, **Tutorial Interaktif**, **Buku Panduan Cara Main**, serta **Papan Peringkat Top 20**.
- **Lab Racik**: resep racikan datang dari pasien di loket Kasir; karakter membuatnya di ruang Lab Racik dalam 4 tahap (ambil, takar, aduk, kemas) dengan 8 resep yang terbuka bertahap dan dinilai 1–3 bintang, lalu menyerahkannya ke pasien di loket.
- **Peta gabungan, kamera, dan garis bantu**: Kasir dan Lab Racik terhubung lewat satu pintu dalam satu peta, dengan notifikasi saat masuk ruang Lab Racik. Kamera mengikuti karakter, titik cahaya menunjukkan jalan ke tujuan, dan HUD ponsel dirapatkan jadi satu baris di layar di bawah 1024 px.
- **Akun pemain** (username + password, tanpa email): daftar, masuk, ganti password, dan hapus akun sendiri (butuh password + ketik `HAPUS`; skor di papan peringkat ikut terhapus). Skor global dihitung ulang server dari rincian dan log aksi shift sebelum disimpan. Tamu tetap bisa bermain dengan papan peringkat lokal.
- **Mode admin** di `/admin`: blokir dan buka blokir akun, ganti username, reset password sementara, hapus skor, ekspor CSV skor, dan log aksi admin. Hanya untuk akun yang terdaftar di tabel `admin_users`.
- **Kontrol PC & Mobile**: Gerak `W/A/S/D` atau `Panah`, interaksi `E`/`Spasi`/`Enter`, navigasi modal `1–9`/`Panah`, jeda `Esc`/`P`, buku panduan `H`, suara `M`, buka/tutup HP `Q`, Buku Saku Golongan Obat `R`, buku resep racikan `F` (hanya di ruang Lab Racik), serta ketuk layar sentuh di mode *landscape*.
- **Mode 7 Hari di Apotek (kampanye), disembunyikan**: sejak iterasi Pemilihan Materi, mode Shift Bebas dan 7 Hari (termasuk pilihan Lanjutkan Game / Game Baru dan Simpan progres kampanye) tidak tampil di menu. Kodenya tetap ada dan bisa dimunculkan lagi dengan `TAMPILKAN_MODE_LAMA = true` di `lib/config.ts`. Bila dinyalakan: pilih mode **7 Hari di Apotek** di langkah Pilih Tingkat Kesulitan. Kamu bekerja 7 hari berturut-turut. Tiap hari punya satu event khusus yang pasti terjadi di jam tertentu, event acak datang makin rapat, dan waktu memilih jawaban makin singkat. Tingkat kesulitan di lobi menjadi titik awal: mulai hari ke-5, kesulitan naik satu tingkat (Mudah menjadi Sedang, Sedang menjadi Sulit; Sulit tetap Sulit tapi event makin padat). Hari yang gagal (game over dini) diulang; hari yang selesai membuka hari berikutnya. Skor papan peringkat dicatat dengan kesulitan yang benar-benar dihadapi hari itu.

  | Hari | Tema dan event khusus | Kesulitan (mulai Mudah / Sedang / Sulit) |
  |---|---|---|
  | 1 | Hari Pertama Bertugas: event lebih jarang, waktu memilih lebih longgar | Mudah / Sedang / Sulit |
  | 2 | Kiriman Distributor Datang: stok depan dan obat rantai dingin | Mudah / Sedang / Sulit |
  | 3 | Inspeksi Mutu Mendadak: penandaan LASA, kartu stok, kelengkapan resep | Mudah / Sedang / Sulit |
  | 4 | Listrik Padam Sebagian: jaga suhu kulkas obat | Mudah / Sedang / Sulit |
  | 5 | Jumat Ramai: rombongan pasien kontrol rutin | Sedang / Sulit / Sulit |
  | 6 | Rekan Izin Sakit: staf berkurang, event lebih sering | Sedang / Sulit / Sulit |
  | 7 | Kejadian Luar Biasa: KLB diare, order cito bertubi-tubi | Sedang / Sulit / Sulit |

- **Event mengubah suasana ruangan**: event tertentu benar-benar terasa di ruangan, lalu kembali normal beberapa saat setelah kamu memutuskan.
  - **Listrik padam**: seluruh ruangan gelap, karaktermu memakai senter kecil dengan sorot pendek ke arah hadap. Lampu meja dan layar komputer mati, lemari pendingin tetap menyala dari genset.
  - **Alarm lemari pendingin**: lampu merah berdenyut di lemari pendingin dan rona merah tipis di tepi layar.
  - **Komputer lambat**: layar komputer berkedip jingga tidak teratur.
  - **Pasien marah dan rombongan pasien**: rona waspada merah tipis di tepi layar. **KLB diare**: rona waspada lebih kuat.
  - **Inspeksi mutu**: ruangan lebih terang dan dingin. **Hari pertama**: cahaya hangat.
- **Simpan progres kampanye**: khusus pemain yang sudah masuk akun. Setelah satu hari selesai, progres bisa disimpan manual (tombol di rekap hari atau di HP) atau otomatis bila **Simpan Otomatis** dinyalakan. Saat masuk lagi di perangkat lain, progres diambil dari server. Tamu tetap bisa memainkan kampanye, tetapi progresnya hilang saat halaman ditutup.
- **HP dalam game**: tombol HP di HUD atau tombol `Q` membuat karakter mengangkat HP (game berhenti sementara selama HP terbuka). Semua fitur ada di satu layar ikon:
  - **Catatan**: catatan bebas yang tersimpan di perangkat.
  - **Resep Aktif**: resep atau pesanan yang sedang dikerjakan, dan **Buku Racik**.
  - **Agenda 7 Hari**: peta 7 hari kampanye, kesulitan tiap hari, jam event khusus, dan bintang yang sudah didapat (hanya tampil bila mode lama dinyalakan).
  - **Simpan**: simpan manual dan saklar simpan otomatis kampanye (hanya tampil bila mode lama dinyalakan).
  - **Peringkat**, **Panduan**, **Tutorial**, **Lencana**, **Akun**, dan **Status** (indikator shift saat ini).
  - Bilah bawah: **Pengaturan**, **Jeda**, **Keluar** ke menu, dan **Tutup**. Profil di atas menampilkan nama dan **ID pemain** (9 digit) yang bisa disalin.
- **Ruangan bertembok dan berpintu**: sekat antara Kasir dan Lab Racik digambar sebagai tembok bergaya 3/4 dengan bayangan, dan pintu kayu terbuka sendiri saat karakter atau staf mendekat lalu menutup kembali.
- **Kahoca selalu ceria**: pasien Kahoca tidak pernah marah atau sedih. Pada event pasien marah, telepon soal insulin pen, dan resep tanpa tanda tangan, teksnya diganti versi Kahoca yang penasaran dan senang, sedangkan efek pilihannya sama.
- **Aset ringan**: sprite dan potret dikompres dengan palet warna terbatas, total sekitar 2.000 KB (batas uji 3.600 KB).

---

## 5. Persiapan Lokal

Prasyarat: **Node.js `>= 20.9`**.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

> **Tanpa Supabase tetap langsung jalan**: Jika file `.env.local` belum diisi, game secara otomatis menjalankan Papan Peringkat dalam **Mode Lokal (`localStorage`)** tanpa error.

Perintah verifikasi kualitas kode:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Perintah pengujian (cara membaca hasilnya ada di [STD](docs/rpl/05-STD.md)):

```bash
npm run test:unit       # Vitest + cakupan kode
npm run test:security   # tes keamanan, tes browser, pemindai rahasia
npx playwright install --with-deps chromium   # sekali saja, untuk tes browser
npm run test:e2e        # alur bermain di 6 ukuran layar
npm run test:layout     # tata letak dan aksesibilitas
npm run test:perf       # kinerja
npm run test:all        # semuanya, lalu menulis laporan
```

---

## 6. Konfigurasi Database Supabase

### Yang wajib dijalankan manual oleh pemilik

Kode tidak menjalankan migrasi ke database produksi. Migrasi dijalankan sendiri di **Supabase Dashboard → SQL Editor**, berurutan, dan setiap skrip aman dijalankan ulang:

- [ ] `supabase/migrations/0001_scores.sql`: tabel skor (Bagian 6.1). Biasanya sudah ada sejak rilis pertama.
- [ ] `supabase/migrations/0002_auth_progress.sql`: akun, progres resep, batas laju (Bagian 6.0). Fitur akun dan papan peringkat online membutuhkan tabel dari migrasi ini.
- [ ] `supabase/migrations/0003_admin.sql`: mode admin dan blokir akun (Bagian 6.0b). Sebelum migrasi ini dijalankan, masuk akun tetap berjalan, tetapi mode admin belum bisa dipakai.
- [ ] `supabase/migrations/0004_admin_lanjutan.sql`: ganti username, reset password, dan ekspor CSV di mode admin (Bagian 6.0b langkah 1b). Tanpa migrasi ini, reset password ditolak dengan aman.
- [ ] `supabase/migrations/0005_kampanye.sql`: simpan progres Mode 7 Hari untuk akun (Bagian 6.0c). Tanpa migrasi ini, kampanye tetap bisa dimainkan, tetapi simpan progres gagal.
- [ ] Jadikan akunmu admin dengan perintah SQL di Bagian 6.0b langkah 3.
- [ ] Opsional: jalankan `supabase/tests/rls_check.sql` di Supabase lokal atau staging untuk memeriksa RLS.

Env Vercel tidak berubah: tetap hanya `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY`.

### 6.0 Langkah manual pemilik untuk akun (username + password)

Kode tidak pernah menjalankan migrasi ke database produksi dan tidak mengubah env Vercel. Lakukan sendiri:

1. Buka **Supabase Dashboard → SQL Editor**, tempel isi `supabase/migrations/0002_auth_progress.sql`, jalankan. Skrip aman dijalankan ulang. Ia membuat `profiles`, `player_progress`, `auth_rate_limits`, fungsi batas laju, kolom `scores.user_id` dan `scores.shift_nonce`, serta RLS di semua tabel. Data skor lama tetap ada.
2. **Authentication → Providers → Email**: biarkan provider Email aktif (akun memakai email sintetis `<username>@users.omeprazone.invalid` yang tidak pernah ditampilkan). Konfirmasi email tidak perlu dimatikan karena server membuat akun dengan status terkonfirmasi.
3. **Authentication → Rate Limits**: semua login lewat server Vercel, jadi batas per IP bawaan Supabase dihitung per IP Vercel. Bila banyak pemain login bersamaan dan muncul "Layanan akun sedang tidak bisa dihubungi", naikkan batas "sign-in/sign-up". Batas per pemain tetap ditegakkan aplikasi di tabel `auth_rate_limits`.
4. **Authentication → Sign In / Providers → "Allow new users to sign up"**: matikan. Akun game dibuat server lewat API admin, jadi pendaftaran publik Supabase tidak dipakai. Mematikannya menutup jalan membuat akun langsung ke Supabase tanpa melewati batas akun baru game (100 akun per jam untuk seluruh server; sengaja tanpa batas per jaringan agar satu kelas di jaringan sekolah yang sama bisa mendaftar bersamaan).
5. **Env Vercel tidak berubah**: tetap `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` (lihat `.env.example`). Jangan set `E2E_ALLOW` di Vercel (diabaikan juga oleh kode).
6. Opsional, di Supabase lokal/staging: jalankan `supabase/tests/rls_check.sql` untuk memeriksa RLS. Tes otomatis yang sama berjalan di `npm run test:security` memakai PGlite.

Catatan: setelah migrasi, skor global hanya bisa dikirim akun yang masuk. Tamu tetap bisa bermain dan skornya tersimpan di papan peringkat lokal perangkat.

### 6.0b Langkah manual pemilik untuk mode admin

Mode admin ada di `/admin`. Izin admin diperiksa di server pada setiap permintaan: peran disimpan di tabel `admin_users` (bukan di kode, env, atau metadata akun), lalu admin wajib mengetik ulang password-nya untuk membuka mode admin selama 30 menit. Tidak ada username atau password admin di repo.

1. **Supabase Dashboard → SQL Editor**: tempel isi `supabase/migrations/0003_admin.sql`, jalankan (aman dijalankan ulang). Ia membuat `admin_users`, `admin_audit_log`, kolom `profiles.blocked_at`, dan fungsi `omz_is_admin`. Semua dengan RLS aktif dan tanpa akses untuk `anon`/`authenticated`.
1b. Lalu jalankan `supabase/migrations/0004_admin_lanjutan.sql` (aman dijalankan ulang). Ia menambah aksi log baru (ganti username, reset password, ekspor CSV) dan fungsi `omz_cabut_sesi` yang dipakai reset password. Tanpa migrasi ini, reset password menolak dengan aman.
2. Daftar akun biasa di game dengan username pilihanmu (password hanya kamu yang tahu; jangan dibagikan ke siapa pun, termasuk ke chat).
3. Di **SQL Editor** yang sama, jadikan akun itu admin. Ganti `USERNAME_KAMU` dengan username tadi (huruf kecil):

   ```sql
   insert into public.admin_users (user_id, catatan)
   select id, 'pemilik' from public.profiles where username_lower = 'USERNAME_KAMU'
   on conflict (user_id) do nothing;
   ```

   Cek hasilnya: `select p.username from public.admin_users a join public.profiles p on p.id = a.user_id;`
4. Masuk ke game dengan akun itu, buka **Akun → Buka Mode Admin** (atau langsung `/admin`), ketik ulang password.
5. Mencabut admin: `delete from public.admin_users where user_id = (select id from public.profiles where username_lower = 'USERNAME_KAMU');`. Akses langsung hilang di permintaan berikutnya.

Isi mode admin: ringkasan (jumlah akun, akun diblokir, skor), daftar akun dengan pencarian serta blokir/buka blokir (akun diblokir langsung keluar dan tidak bisa masuk atau mengirim skor), papan peringkat dengan filter dan hapus skor, serta log aksi admin. Akun admin tidak bisa diblokir lewat UI dan admin tidak bisa memblokir dirinya sendiri. **Env Vercel tidak berubah.**

### 6.0c Langkah manual pemilik untuk simpan kampanye

Fitur simpan progres Mode 7 Hari memakai tabel baru. Jalankan sendiri:

1. **Supabase Dashboard → SQL Editor**: tempel isi `supabase/migrations/0005_kampanye.sql`, jalankan (aman dijalankan ulang). Ia membuat tabel `campaign_saves` (satu baris per akun, ukuran data dibatasi) dengan RLS aktif: pemain hanya bisa membaca simpanannya sendiri, dan penulisan hanya lewat server.
2. **Env Vercel tidak berubah.** Tanpa migrasi ini, kampanye tetap bisa dimainkan, tetapi tombol simpan menampilkan pesan gagal menyimpan.

### 6.1 Jalankan Migrasi SQL
Buat proyek baru di [Supabase](https://supabase.com/), buka **SQL Editor**, lalu jalankan skrip dari `supabase/migrations/0001_scores.sql`, lalu `0002_auth_progress.sql` (Bagian 6.0), lalu `0003_admin.sql` dan `0004_admin_lanjutan.sql` (Bagian 6.0b), lalu `0005_kampanye.sql` (Bagian 6.0c):

```sql
create table public.scores (
  id uuid primary key default gen_random_uuid(),
  player_name text not null check (char_length(player_name) between 1 and 20),
  character_id text not null,
  role text not null check (role in ('kasir','gudang','rawat_inap','vas','packing')),
  difficulty text not null check (difficulty in ('mudah','sedang','sulit')),
  shift_length text not null check (shift_length in ('pendek','sedang','penuh')),
  score integer not null check (score between 0 and 1000000),
  served integer not null default 0 check (served >= 0),
  mistakes integer not null default 0 check (mistakes >= 0),
  created_at timestamptz not null default now()
);
create index on public.scores (role, difficulty, shift_length, score desc);
alter table public.scores enable row level security;
create policy "public read scores" on public.scores for select using (true);
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.scores to anon, authenticated, service_role;
grant all on table public.scores to service_role;
```

### 6.2 Variabel Lingkungan (`.env.local`)
Salin `.env.example` menjadi `.env.local` dan isi kredensial dari **Supabase Dashboard -> Project Settings -> API**:

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
```

**Catatan Keamanan**:
1. **Jangan pernah** menambahkan awalan `NEXT_PUBLIC_` pada `SUPABASE_SERVICE_ROLE_KEY`. Kunci ini hanya dibaca di sisi server (`lib/supabase/server.ts`, `lib/auth/*`).
2. `POST /api/scores` hanya menerima akun yang masuk (nama di papan = username), memvalidasi dengan zod, mewajibkan token shift HMAC sekali pakai dan durasi minimal, memeriksa batas kewajaran `computeMaxPlausibleMetrics`, dan membatasi laju per akun di database.

---

## 7. Langkah Deploy ke Vercel

1. Buat project di **Supabase** dan jalankan kelima migrasi secara berurutan di **SQL Editor**: `0001` (Bagian 6.1), `0002` (Bagian 6.0), `0003` dan `0004` (Bagian 6.0b), lalu `0005` (Bagian 6.0c).
2. Uji terlebih dahulu secara lokal dengan mengisi `.env.local` lalu memastikan `npm run build` lulus tanpa error maupun warning.
3. *Push* repositori proyek ke **GitHub** (pastikan `.env*` tercantum di `.gitignore`).
4. Masuk ke [Vercel](https://vercel.com/), klik **Add New... -> Project**, lalu **Import** repositori GitHub tersebut.
5. Pada halaman **Project Settings -> Environment Variables**, tambahkan `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY`.
6. Klik **Deploy**. Aplikasi aktif otomatis lengkap dengan dukungan **PWA Landscape** dan *Service Worker* berversi (`public/sw.js`).

---

## 8. Struktur Folder

```text
app/
  layout.tsx  manifest.ts             # kerangka halaman, PWA
  route.ts                             # layar pembuka (/) berupa HTML statis tanpa React
  main/page.tsx                        # halaman game (/main)
  admin/page.tsx                       # halaman mode admin
  api/scores/  api/progress/           # skor (token shift HMAC) dan progres resep
  api/auth/  api/admin/                # akun dan mode admin
  api/kampanye/                        # muat dan simpan progres Mode 7 Hari (akun)
components/                            # UI React: menu, Atur Permainan, Materi Terpilih, Buku Saku, HUD, HP, Lab Racik, Akun, Admin, kontrol sentuh, dll.
lib/
  data/        # materi.ts: data materi penggolongan obat, golongan Buku Saku, tanda P No. 1–6, sumber
  game/        # engine kanvas, kamera, garis bantu, A*, stat, skor, racik, resep, kampanye, suasana, tembok & pintu, potret, input, audio, data obat & event
  game/roles/  # denah & aturan ruangan: kasir (utama) dan lab-racik (ruang pendukung)
  auth/        # aturan username/password, sesi cookie, rute akun, penyedia Supabase & memori
  admin/       # rute dan token mode admin
  skor/        # rute skor dan token shift
  keamanan/    # CSP
  pembuka/     # skrip layar pembuka (diorama, tips, tombol SIAP), dibangun ke public/pembuka/
  store/       # state UI (Zustand), kampanye, dan penyimpanan lokal
  i18n/  teks.ts  config.ts
proxy.ts       # CSP ber-nonce per permintaan
public/        # aset, ikon, service worker (sw.js)
supabase/
  migrations/  # 0001_scores, 0002_auth_progress, 0003_admin, 0004_admin_lanjutan, 0005_kampanye
  tests/       # rls_check.sql
scripts/       # perf, pemindai rahasia, ukuran bundle, laporan tes, build skrip pembuka
tests/         # unit, security, e2e, layout
docs/
  rpl/         # dokumentasi rekayasa perangkat lunak (lihat daftar di atas)
```
