"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { DAFTAR_TANDA_P, type Materi } from "@/lib/data/materi";
import { useGameStore } from "@/lib/store/game-store";
import { ambilTeks, formatTeks } from "@/lib/teks";
import { LabelTingkat } from "./AturPermainan";
import { KotakTandaP, LogoGolongan } from "./ui/TandaObat";
import { PIXEL_STEP_TRANSITION, PixelButton, PixelIcon } from "./ui/PixelUI";

/**
 * Layar Materi Terpilih: siswa membaca materi sebelum memulai level. Dua kolom yang masing-masing
 * bisa digulir (teks panjang tidak dipotong); muat di 960×540 dan layar HP lanskap.
 */
export function MateriTerpilih({
  materi,
  onGantiMateri,
  onMulai,
}: {
  materi: Materi;
  onGantiMateri: () => void;
  onMulai: () => void;
}) {
  const locale = useGameStore((s) => s.locale);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const t = ambilTeks(locale).materi;

  return (
    <div className="px-safe-pad relative z-10 flex h-full w-full items-center justify-center p-2 sm:p-3">
      <m.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={PIXEL_STEP_TRANSITION}
        data-ui="materi-terpilih"
        data-materi={materi.nomor}
        className="px-panel-clinical flex max-h-[96dvh] w-full max-w-5xl flex-col overflow-hidden text-left"
      >
        <header className="px-titlebar shrink-0">
          <h1 className="min-w-0 text-sm leading-tight font-bold sm:text-base">
            {formatTeks(t.judulJendela, { n: materi.nomor, judul: materi.judul })}
          </h1>
          <span className="flex shrink-0 items-center gap-1 border-2 border-[var(--px-ink)] bg-[var(--px-ink-dark)] px-1 py-0.5 text-xs font-bold">
            <span className="text-[var(--px-paper)]">{formatTeks(t.hudLevel, { level: materi.level })}</span>
            <span aria-hidden="true" className="text-[var(--px-sterile-shad)]">·</span>
            <LabelTingkat tingkat={materi.tingkat} />
          </span>
        </header>

        <p className="shrink-0 border-b-3 border-[var(--px-ink)] bg-[var(--px-gold)] px-2 py-1 text-center text-xs font-bold tracking-wider text-[var(--px-ink)]">
          {t.labelBaca}
        </p>

        <div className="grid min-h-0 flex-1 gap-2 overflow-y-auto p-2 sm:grid-cols-2 sm:overflow-hidden sm:p-3">
          {/* Kolom kiri: tujuan, pengertian, tanda khusus, contoh obat */}
          <div data-ui="materi-kolom-kiri" className="flex min-h-0 flex-col gap-2 sm:overflow-y-auto sm:pr-1">
            <p className="border-2 border-[var(--px-ink)] bg-[var(--px-mint-hi)] px-2 py-1 text-sm text-[var(--px-ink)]">
              <strong>{t.tujuan}:</strong> {materi.tujuan}
            </p>
            <Bagian judul={t.pengertian}>
              <p className="text-sm leading-snug">{materi.pengertian}</p>
            </Bagian>
            <Bagian judul={t.tandaKhusus}>
              <ul className="flex flex-col gap-1.5">
                {materi.tandaKhusus.map((tk) => (
                  <li key={tk.teks} className="flex items-center gap-2 text-sm leading-snug">
                    <LogoGolongan logo={tk.logo} size={32} />
                    <span>{tk.teks}</span>
                  </li>
                ))}
              </ul>
            </Bagian>
            <Bagian judul={t.contohObat}>
              <ul className="list-disc space-y-0.5 pl-5 text-sm leading-snug">
                {materi.contohObat.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Bagian>
          </div>

          {/* Kolom kanan: tanda peringatan (+ grid P No. 1–6 di Materi 3) & "Ingat saat melayani" */}
          <div data-ui="materi-kolom-kanan" className="flex min-h-0 flex-col gap-2 sm:overflow-y-auto sm:pr-1">
            <Bagian judul={t.tandaPeringatan}>
              <p className="text-sm leading-snug">{materi.tandaPeringatan}</p>
              {materi.tampilkanSemuaTandaP ? (
                <div data-ui="grid-tanda-p" className="mt-2 grid grid-cols-2 gap-1.5">
                  {DAFTAR_TANDA_P.map((p) => (
                    <KotakTandaP key={p.nomor} tanda={p} ringkas />
                  ))}
                </div>
              ) : null}
            </Bagian>
            <section
              data-ui="ingat-saat-melayani"
              className="border-3 border-[var(--px-ink)] bg-[var(--px-pink-hi)] p-2 text-[var(--px-ink)] shadow-[inset_3px_0_0_var(--px-pink)]"
            >
              <h2 className="mb-1 flex items-center gap-1 text-sm font-bold">
                <PixelIcon name="star-full" size={16} />
                <span>{t.ingatSaatMelayani}</span>
              </h2>
              <ul className="list-disc space-y-0.5 pl-5 text-sm leading-snug">
                {materi.ingatSaatMelayani.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <footer className="flex shrink-0 flex-wrap items-center gap-2 border-t-3 border-[var(--px-ink)] bg-[var(--px-sterile)] p-2">
          <PixelButton
            variant="slate"
            sfxCue="cancel"
            data-ui="tombol-ganti-materi"
            onClick={onGantiMateri}
            className="text-xs sm:text-sm"
          >
            <PixelIcon name="arrow-left" size={16} />
            <span>{t.gantiMateri}</span>
          </PixelButton>
          <PixelButton
            variant="secondary"
            sfxCue="panel_open"
            data-ui="tombol-buka-buku-saku"
            onClick={() => setActiveModal("buku_saku")}
            className="text-xs sm:text-sm"
          >
            <PixelIcon name="book" size={16} />
            <span>{t.bukaBukuSaku}</span>
          </PixelButton>
          <PixelButton
            variant="primary"
            sfxCue="confirm"
            align="between"
            data-ui="tombol-mulai-level"
            onClick={onMulai}
            className="ml-auto min-h-12 w-full text-base sm:w-64"
          >
            <span className="flex items-center gap-2">
              <PixelIcon name="play" size={20} />
              <span>{formatTeks(t.mulaiLevel, { level: materi.level })}</span>
            </span>
          </PixelButton>
        </footer>
      </m.div>
    </div>
  );
}

function Bagian({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="px-inset p-2 text-[var(--px-ink)]">
      <h2 className="mb-1 text-xs font-bold tracking-wider text-[var(--px-slate-shad)]">{judul}</h2>
      {children}
    </section>
  );
}
