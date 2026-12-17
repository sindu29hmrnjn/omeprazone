"use client";

import { m } from "framer-motion";
import { useState } from "react";
import {
  ambilMateri,
  DAFTAR_MATERI,
  LABEL_TINGKAT_MATERI,
  type Materi,
  type TingkatMateri,
} from "@/lib/data/materi";
import { CHARACTER_IDS, JENIS_KELAMIN_KARAKTER, spritePemain } from "@/lib/game/balance";
import { enterGameFullscreen } from "@/lib/game/fullscreen";
import { getSavedPlayerName, sanitizeClientPlayerName } from "@/lib/game/leaderboard-client";
import { useGameStore } from "@/lib/store/game-store";
import { ambilTeks, formatTeks } from "@/lib/teks";
import { CharacterSpritePreview } from "./CharacterSpritePreview";
import { MateriTerpilih } from "./MateriTerpilih";
import { LayarBersiap } from "./ShiftSetup";
import { PIXEL_STEP_TRANSITION, PixelButton, PixelIcon } from "./ui/PixelUI";

type Tahap = "pilih" | "baca" | "bersiap";

/** Warna label tingkat: Mudah hijau, Sedang kuning, Sulit oranye. */
const WARNA_TINGKAT: Record<TingkatMateri, string> = {
  mudah: "bg-[var(--px-mint)]",
  sedang: "bg-[var(--px-gold)]",
  sulit: "bg-[var(--px-orange)]",
};

export function LabelTingkat({ tingkat, className = "" }: { tingkat: TingkatMateri; className?: string }) {
  return (
    <span
      data-tingkat={tingkat}
      className={`inline-block border-2 border-[var(--px-ink)] px-1 text-xs leading-tight font-bold text-[var(--px-ink)] ${WARNA_TINGKAT[tingkat]} ${className}`}
    >
      {LABEL_TINGKAT_MATERI[tingkat]}
    </span>
  );
}

/**
 * Alur sebelum level: (1) Atur Permainan: pilih karakter + pilih materi → (2) Materi Terpilih:
 * baca materi → (3) layar "Bersiap" → stage Kasir dengan level sesuai materi.
 * Nama pemain diambil dari akun yang masuk (tamu: nama terakhir di perangkat, diisi di rekap).
 */
export function AturPermainan() {
  const locale = useGameStore((s) => s.locale);
  const setScreen = useGameStore((s) => s.setScreen);
  const selectedCharacter = useGameStore((s) => s.selectedCharacter);
  const setSelectedCharacter = useGameStore((s) => s.setSelectedCharacter);
  const selectedMateri = useGameStore((s) => s.selectedMateri);
  const setSelectedMateri = useGameStore((s) => s.setSelectedMateri);
  const mulaiLevel = useGameStore((s) => s.mulaiLevel);
  const username = useGameStore((s) => (s.statusAkun === "masuk" ? s.username : null));
  const [tahap, setTahap] = useState<Tahap>("pilih");

  const dict = ambilTeks(locale);
  const t = dict.materi;
  const materi = ambilMateri(selectedMateri);

  if (tahap === "bersiap") {
    const nama =
      username ?? (sanitizeClientPlayerName(getSavedPlayerName()) || dict.characters[selectedCharacter].name);
    return (
      <LayarBersiap
        namaPemain={nama}
        spriteId={spritePemain(selectedCharacter)}
        unit={`${dict.roles.kasir.name} · ${formatTeks(t.hudLevel, { level: materi.level })}`}
        tugas={dict.setup.tugasPeran.kasir}
        teks={dict.setup}
        onSelesai={() => mulaiLevel(materi.level)}
      />
    );
  }

  if (tahap === "baca") {
    return (
      <MateriTerpilih
        materi={materi}
        onGantiMateri={() => setTahap("pilih")}
        onMulai={() => {
          // Layar penuh wajib diminta langsung di gestur klik
          enterGameFullscreen();
          setTahap("bersiap");
        }}
      />
    );
  }

  return (
    <div className="px-safe-pad relative z-10 flex h-full w-full items-center justify-center p-2 sm:p-3">
      <m.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={PIXEL_STEP_TRANSITION}
        data-ui="atur-permainan"
        className="px-panel-clinical flex max-h-[96dvh] w-full max-w-5xl flex-col overflow-hidden text-left"
      >
        <header className="px-titlebar shrink-0">
          <h1 className="font-judul text-base font-bold tracking-wider sm:text-lg">{t.aturJudul}</h1>
          <PixelButton
            variant="slate"
            sfxCue="cancel"
            onClick={() => setScreen("menu")}
            className="text-xs"
          >
            <PixelIcon name="arrow-left" size={16} />
            <span>{dict.common.back}</span>
          </PixelButton>
        </header>

        <div className="grid min-h-0 flex-1 gap-2 overflow-y-auto p-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:p-3">
          {/* Kolom kiri: Pilih Karakter */}
          <section data-ui="pilih-karakter" aria-labelledby="judul-pilih-karakter" className="flex flex-col gap-2">
            <h2 id="judul-pilih-karakter" className="flex items-center gap-1 text-sm font-bold text-[var(--px-ink)] sm:text-base">
              <PixelIcon name="star-full" size={16} />
              <span>{t.pilihKarakter}</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {CHARACTER_IDS.map((charId) => {
                const info = dict.characters[charId];
                return (
                  <PixelButton
                    key={charId}
                    variant="secondary"
                    selected={selectedCharacter === charId}
                    onClick={() => setSelectedCharacter(charId)}
                    data-karakter={charId}
                    className="h-full"
                  >
                    <span className="flex w-full flex-col items-center gap-1 py-1">
                      <span className="border-2 border-[var(--px-ink)] bg-[var(--px-paper)] px-1 text-xs font-bold text-[var(--px-ink)]">
                        {dict.setup.jenisKelamin[JENIS_KELAMIN_KARAKTER[charId]]}
                      </span>
                      <CharacterSpritePreview spriteId={charId} sizePx={72} />
                      <span className="text-sm font-bold">{info.name}</span>
                      <span className="text-xs font-bold text-[var(--px-wood)]">{info.title}</span>
                    </span>
                  </PixelButton>
                );
              })}
            </div>
          </section>

          {/* Kolom kanan: Pilih Materi (6 kartu berurutan) */}
          <section data-ui="pilih-materi" aria-labelledby="judul-pilih-materi" className="flex flex-col gap-2">
            <h2 id="judul-pilih-materi" className="flex items-center gap-1 text-sm font-bold text-[var(--px-ink)] sm:text-base">
              <PixelIcon name="book" size={16} />
              <span>{t.pilihMateri}</span>
            </h2>
            <div className="grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
              {DAFTAR_MATERI.map((mtr) => (
                <KartuMateri
                  key={mtr.nomor}
                  materi={mtr}
                  dipilih={mtr.nomor === selectedMateri}
                  onPilih={() => setSelectedMateri(mtr.nomor)}
                  teks={t}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Bawah: ringkasan pilihan + tombol utama */}
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t-3 border-[var(--px-ink)] bg-[var(--px-sterile)] p-2">
          <p
            data-ui="ringkasan-materi"
            aria-label={t.ringkasanAria}
            className="px-inset-dark min-w-0 flex-1 px-2 py-1 text-xs font-bold sm:text-sm"
          >
            {formatTeks(t.ringkasan, { n: materi.nomor, judul: materi.judul, level: materi.level })}
          </p>
          <PixelButton
            variant="primary"
            sfxCue="confirm"
            align="between"
            data-ui="tombol-baca-materi"
            onClick={() => setTahap("baca")}
            className="min-h-12 w-full text-base sm:w-64"
          >
            <span>{t.bacaMateri}</span>
            <PixelIcon name="arrow-right" size={20} />
          </PixelButton>
        </footer>
      </m.div>
    </div>
  );
}

function KartuMateri({
  materi,
  dipilih,
  onPilih,
  teks,
  bintangTerbaik = null,
}: {
  materi: Materi;
  dipilih: boolean;
  onPilih: () => void;
  teks: ReturnType<typeof ambilTeks>["materi"];
  /** Bintang terbaik (0–3); null = belum dimainkan. Skor diisi oleh fitur berikutnya. */
  bintangTerbaik?: number | null;
}) {
  return (
    <PixelButton
      variant="secondary"
      align="left"
      selected={dipilih}
      onClick={onPilih}
      data-materi={materi.nomor}
      className="h-full w-full"
    >
      <span className="flex w-full items-start gap-2 py-0.5">
        <span
          aria-hidden="true"
          className="font-pixel-num flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[var(--px-ink)] bg-[var(--px-slate)] text-base font-bold text-[var(--px-paper)]"
        >
          {materi.nomor}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-sm leading-tight font-bold">{materi.judul}</span>
          <span className="flex flex-wrap items-center gap-1">
            <span className="text-xs font-normal text-[var(--px-ink-muted)]">
              {formatTeks(teks.materiLevel, { n: materi.nomor, level: materi.level })}
            </span>
            <LabelTingkat tingkat={materi.tingkat} />
          </span>
          <span className="text-xs font-normal text-[var(--px-ink-muted)]" data-ui="status-materi">
            {bintangTerbaik === null ? teks.belumDimainkan : "★".repeat(bintangTerbaik) + "☆".repeat(3 - bintangTerbaik)}
          </span>
        </span>
      </span>
    </PixelButton>
  );
}
