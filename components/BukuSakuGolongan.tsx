"use client";

import { m } from "framer-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  DAFTAR_GOLONGAN,
  DAFTAR_SUMBER,
  DAFTAR_TANDA_P,
  type Golongan,
  type GolonganId,
} from "@/lib/data/materi";
import { useGameStore } from "@/lib/store/game-store";
import { ambilTeks, formatTeks } from "@/lib/teks";
import { KotakTandaP, LogoGolongan } from "./ui/TandaObat";
import { PIXEL_STEP_TRANSITION, PixelButton, PixelIcon } from "./ui/PixelUI";

type HalamanBukuSaku = GolonganId | "tanda_p" | "sumber";

/**
 * Buku Saku Golongan Obat. Dibuka dari menu utama, layar Materi Terpilih, tombol HUD, atau R.
 * Saat bermain, jendela ini adalah overlay eksternal sehingga engine berhenti total
 * (antrean, pelanggan, gerak, hitung mundur). Esc, R, atau Tutup menutupnya.
 */
export function BukuSakuGolongan({ onClose }: { onClose: () => void }) {
  const locale = useGameStore((s) => s.locale);
  const sedangBermain = useGameStore((s) => s.screen === "playing");
  const t = ambilTeks(locale).materi.bukuSaku;
  const [halaman, setHalaman] = useState<HalamanBukuSaku>("bebas");
  const isiRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Fokus awal ke tombol Tutup (fokus tidak tertinggal di tombol di belakang jendela)
  useEffect(() => {
    dialogRef.current
      ?.querySelector<HTMLButtonElement>('[data-ui="tombol-tutup-buku-saku"]')
      ?.focus({ preventScroll: true });
  }, []);

  const pilih = (h: HalamanBukuSaku) => {
    setHalaman(h);
    isiRef.current?.scrollTo({ top: 0 });
  };

  const golongan = DAFTAR_GOLONGAN.find((g) => g.id === halaman) ?? null;

  return (
    <m.div
      key="buku-saku-golongan"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={PIXEL_STEP_TRANSITION}
      data-ui-modal="true"
      className="px-safe-pad fixed inset-0 z-(--z-buku) flex items-center justify-center bg-[var(--px-ink)]/85 p-2 sm:p-3"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.judul}
        data-ui="buku-saku"
        data-dijeda={sedangBermain ? "true" : "false"}
        onClick={(e) => e.stopPropagation()}
        className="px-panel-clinical flex max-h-[96dvh] w-full max-w-5xl flex-col overflow-hidden text-left text-[var(--px-ink)]"
      >
        <div className="px-titlebar shrink-0">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <PixelIcon name="book" size={20} />
            <h2 className="text-sm font-bold sm:text-base">{t.judul}</h2>
            {sedangBermain ? (
              <span
                data-ui="label-dijeda"
                className="border-2 border-[var(--px-ink)] bg-[var(--px-gold)] px-1 text-xs font-bold tracking-wider text-[var(--px-ink)]"
              >
                {t.dijeda}
              </span>
            ) : null}
          </div>
          <PixelButton
            variant="secondary"
            sfxCue="panel_close"
            aria-label={t.tutup}
            data-ui="tombol-tutup-buku-saku"
            onClick={onClose}
            className="min-h-11 text-xs"
          >
            <PixelIcon name="close" size={16} />
            <span className="max-sm:hidden">{t.tutup}</span>
          </PixelButton>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
          {/* Kolom kiri: 6 golongan + daftar tanda peringatan + sumber materi */}
          <nav
            aria-label={t.daftarAria}
            className="flex min-h-0 flex-col gap-1 overflow-y-auto border-r-3 border-[var(--px-ink)] bg-[var(--px-sterile)] p-1.5 sm:p-2"
          >
            {DAFTAR_GOLONGAN.map((g) => (
              <TombolDaftar
                key={g.id}
                aktif={halaman === g.id}
                onClick={() => pilih(g.id)}
                data-golongan={g.id}
              >
                <LogoGolongan logo={g.logo} size={20} hiasan />
                <span className="min-w-0 leading-tight">{g.nama}</span>
              </TombolDaftar>
            ))}
            <div className="my-0.5 border-t-2 border-[var(--px-sterile-shad)]" />
            <TombolDaftar aktif={halaman === "tanda_p"} onClick={() => pilih("tanda_p")} data-golongan="tanda_p">
              <span
                aria-hidden="true"
                className="font-huruf-biasa flex h-5 w-5 shrink-0 items-center justify-center bg-[#111111] text-[10px] font-bold text-white"
              >
                P
              </span>
              <span className="min-w-0 leading-tight">{t.daftarTandaPeringatan}</span>
            </TombolDaftar>
            <TombolDaftar aktif={halaman === "sumber"} onClick={() => pilih("sumber")} data-golongan="sumber">
              <PixelIcon name="book" size={16} />
              <span className="min-w-0 leading-tight">{t.sumberMateri}</span>
            </TombolDaftar>
          </nav>

          {/* Kolom kanan: isi halaman terpilih */}
          <div ref={isiRef} data-ui="buku-saku-isi" className="min-h-0 overflow-y-auto bg-[var(--px-paper)] p-2 sm:p-3">
            {golongan ? <HalamanGolongan golongan={golongan} teks={t} /> : null}
            {halaman === "tanda_p" ? <HalamanTandaP teks={t} /> : null}
            {halaman === "sumber" ? <HalamanSumber teks={t} /> : null}
          </div>
        </div>

        <p className="shrink-0 border-t-3 border-[var(--px-ink)] bg-[var(--px-sterile)] px-2 py-1 text-right text-xs font-bold text-[var(--px-ink-muted)]">
          {t.petunjukTutup}
        </p>
      </div>
    </m.div>
  );
}

type TeksBukuSaku = ReturnType<typeof ambilTeks>["materi"]["bukuSaku"];

function TombolDaftar({
  aktif,
  onClick,
  children,
  ...rest
}: {
  aktif: boolean;
  onClick: () => void;
  children: ReactNode;
  "data-golongan": string;
}) {
  return (
    <PixelButton
      variant="secondary"
      align="left"
      selected={aktif}
      aria-current={aktif ? "page" : undefined}
      onClick={onClick}
      className="min-h-10 w-full text-xs sm:text-sm"
      {...rest}
    >
      {children}
    </PixelButton>
  );
}

function Baris({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="border-b-2 border-[var(--px-sterile-shad)] py-1.5 last:border-b-0">
      <h4 className="text-xs font-bold tracking-wider text-[var(--px-slate-shad)]">{judul}</h4>
      <div className="text-sm leading-snug">{children}</div>
    </section>
  );
}

function HalamanGolongan({ golongan: g, teks: t }: { golongan: Golongan; teks: TeksBukuSaku }) {
  return (
    <article data-halaman={g.id}>
      <header className="mb-1 flex items-center gap-3 border-b-3 border-[var(--px-ink)] pb-2">
        <LogoGolongan logo={g.logo} size={64} />
        <h3 className="text-lg font-bold sm:text-xl">{g.nama}</h3>
      </header>
      <Baris judul={t.pengertian}>
        <p>{g.pengertian}</p>
      </Baris>
      <Baris judul={t.tandaKhusus}>
        <p>{g.tandaKhusus}</p>
      </Baris>
      <Baris judul={t.perluResep}>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span
            className={`border-2 border-[var(--px-ink)] px-1 text-xs font-bold ${
              g.perluResep.jawaban === "ya" ? "bg-[var(--px-red-tint)]" : "bg-[var(--px-mint-hi)]"
            }`}
          >
            {g.perluResep.jawaban === "ya" ? t.ya : t.tidak}
          </span>
          <span>{g.perluResep.teks}</span>
        </p>
      </Baris>
      <Baris judul={t.tempatMemperoleh}>
        <p>{g.tempatMemperoleh}</p>
      </Baris>
      <Baris judul={t.tandaPeringatan}>
        <p>{g.tandaPeringatan}</p>
      </Baris>
      <Baris judul={t.contohObat}>
        <ul className="mt-0.5 flex flex-wrap gap-1">
          {g.contohObat.map((c) => (
            <li key={c} className="border-2 border-[var(--px-ink)] bg-[var(--px-sterile)] px-1.5 text-sm">
              {c}
            </li>
          ))}
        </ul>
      </Baris>
      <section className="mt-2 border-3 border-[var(--px-ink)] bg-[var(--px-pink-hi)] p-2 shadow-[inset_3px_0_0_var(--px-pink)]">
        <h4 className="mb-0.5 text-xs font-bold tracking-wider">{t.saatMelayani}</h4>
        <ul className="list-disc space-y-0.5 pl-5 text-sm leading-snug">
          {g.saatMelayani.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
      <p className="mt-2 text-xs text-[var(--px-ink-muted)]">
        {t.sumberMateri}: {g.sumber.map((n) => `[${n}]`).join(" ")}
      </p>
    </article>
  );
}

function HalamanTandaP({ teks: t }: { teks: TeksBukuSaku }) {
  return (
    <article data-halaman="tanda_p">
      <h3 className="mb-2 border-b-3 border-[var(--px-ink)] pb-1 text-lg font-bold">{t.daftarTandaPeringatan}</h3>
      <ul className="flex flex-col gap-2">
        {DAFTAR_TANDA_P.map((p) => (
          <li
            key={p.nomor}
            className="grid gap-2 border-2 border-[var(--px-ink)] bg-[var(--px-white)] p-2 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]"
          >
            <KotakTandaP tanda={p} />
            <div className="text-sm leading-snug">
              <p>
                <strong>{t.arti}:</strong> {p.arti}
              </p>
              <p className="mt-1">
                <strong>{t.contoh}:</strong> {p.contoh}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

function HalamanSumber({ teks: t }: { teks: TeksBukuSaku }) {
  return (
    <article data-halaman="sumber">
      <h3 className="mb-2 border-b-3 border-[var(--px-ink)] pb-1 text-lg font-bold">{t.sumberMateri}</h3>
      <ol className="flex flex-col gap-1.5">
        {DAFTAR_SUMBER.map((s) => (
          <li key={s.nomor} className="flex gap-2 text-sm leading-snug">
            <span className="font-angka shrink-0 font-bold">{s.nomor}.</span>
            <span className="min-w-0">
              {s.kutipan}{" "}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={formatTeks(t.bukaTautan, { n: s.nomor })}
                className="flex min-h-11 items-center break-all text-[var(--px-slate)] underline"
              >
                {s.url}
              </a>
            </span>
          </li>
        ))}
      </ol>
    </article>
  );
}
