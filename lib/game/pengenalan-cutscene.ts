import type { ChibiCharacterId, RoleId } from "./balance";
import type { RuangId } from "./roles/types";
import { e2eCutscenePengenalanAktif } from "./e2e";
import type { RandomGameEvent } from "./events";
import type {
  ActiveGameplayModal,
  OnboardingIconId,
  OnboardingRoleContext,
  OnboardingVisualStep,
  TupoksiHudItem,
} from "./gameplay-types";
import type { StatusTelepon } from "./phone";
import type { ShiftStats } from "./stats";
import type { Dictionary } from "@/lib/i18n";

export type CutscenePengenalanId = keyof Dictionary["pengenalan"]["cutscenes"];

export const KUNCI_STORAGE_PENGENALAN = "omz_pengenalan_v1";

export interface StatusPengenalanTersimpan {
  lewatiSemua: boolean;
  sudahDilihat: string[];
}

export function muatStatusPengenalan(): StatusPengenalanTersimpan {
  if (typeof window === "undefined") {
    return { lewatiSemua: false, sudahDilihat: [] };
  }
  try {
    const raw = window.localStorage.getItem(KUNCI_STORAGE_PENGENALAN);
    if (!raw) return { lewatiSemua: false, sudahDilihat: [] };
    const parsed = JSON.parse(raw) as Partial<StatusPengenalanTersimpan>;
    return {
      lewatiSemua: Boolean(parsed.lewatiSemua),
      sudahDilihat: Array.isArray(parsed.sudahDilihat)
        ? parsed.sudahDilihat.filter((x): x is string => typeof x === "string")
        : [],
    };
  } catch {
    return { lewatiSemua: false, sudahDilihat: [] };
  }
}

export function simpanStatusPengenalan(data: StatusPengenalanTersimpan): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KUNCI_STORAGE_PENGENALAN, JSON.stringify(data));
  } catch {
    // noop
  }
}

export function aturLewatiSemuaPengenalan(lewatiSemua: boolean): StatusPengenalanTersimpan {
  const kini = muatStatusPengenalan();
  const baru: StatusPengenalanTersimpan = { ...kini, lewatiSemua };
  simpanStatusPengenalan(baru);
  return baru;
}

export interface MasukanEvaluasiPengenalan {
  role: RoleId;
  ruangPemain: RuangId | null;
  stats: ShiftStats;
  phoneStatus: StatusTelepon;
  pantryOpen: boolean;
  libraryOpen: boolean;
  servedCount: number;
  konteksPeran: OnboardingRoleContext;
  /** Apakah ada modal kerja lain yang sedang terbuka di layar. */
  adaModalLain: boolean;
}

export const CUTSCENE_PER_UNIT: Readonly<Record<RoleId, readonly CutscenePengenalanId[]>> = {
  kasir: [
    "kasir_loket_rx",
    "kasir_rak_lasa",
    "lintas_cold_chain",
    "kasir_konseling",
    "lintas_racik_hp",
    "lintas_peta_unit",
    "kasir_loket2",
    "lintas_pantri",
    "lintas_telepon_dering",
  ],
};

/**
 * Pengarah sistem pengenalan fitur 2 tahap berbasis Event Cutscene:
 * - Tahap 1: Prolog sekilas 2 slide di awal permainan (gambaran umum + ikon visual).
 * - Tahap 2: Cutscene kontekstual satu per satu saat pemain pertama kali
 *   menyentuh tugas/fitur spesifik ("kapan dipakai, untuk kondisi apa, cara menggunakannya").
 */
export class PengarahCutscenePengenalan {
  private readonly aktifOtomatis: boolean;
  private lewatiSemuaFlag = false;
  private readonly dilihat = new Set<string>();
  private readonly antrean: CutscenePengenalanId[] = [];
  private aktifId: CutscenePengenalanId | null = null;
  private readonly tupoksiSelesai = new Set<string>();

  constructor(opsi: { isTutorial: boolean }) {
    this.aktifOtomatis = !opsi.isTutorial && e2eCutscenePengenalanAktif();
    const tersimpan = muatStatusPengenalan();
    this.lewatiSemuaFlag = tersimpan.lewatiSemua;
    for (const id of tersimpan.sudahDilihat) this.dilihat.add(id);

    if (this.aktifOtomatis && !this.lewatiSemuaFlag) {
      if (!this.dilihat.has("prolog_1")) this.antrean.push("prolog_1");
      if (!this.dilihat.has("prolog_2")) this.antrean.push("prolog_2");
      this.majukanAntrean();
    }
  }

  public sedangTampil(): boolean {
    return this.aktifId !== null;
  }

  public idAktif(): CutscenePengenalanId | null {
    return this.aktifId;
  }

  public apakahPanduanOtomatisHidup(): boolean {
    return !this.lewatiSemuaFlag;
  }

  public ubahPanduanOtomatis(hidup: boolean): void {
    this.lewatiSemuaFlag = !hidup;
    this.simpan();
  }

  public konfirmasiSekarang(): boolean {
    if (!this.aktifId) return false;
    this.dilihat.add(this.aktifId);
    this.aktifId = null;
    this.simpan();
    this.majukanAntrean();
    return true;
  }

  public lewatiSemua(): boolean {
    const berubah = this.aktifId !== null || !this.lewatiSemuaFlag;
    if (this.aktifId) this.dilihat.add(this.aktifId);
    this.aktifId = null;
    this.antrean.length = 0;
    this.lewatiSemuaFlag = true;
    this.simpan();
    return berubah;
  }

  /** Putar ulang prolog atau cutscene fitur tertentu kapan saja (mis. dari HP / Cara Main). */
  public putarUlang(id?: string): void {
    this.antrean.length = 0;
    this.aktifId = null;
    if (!id || id === "prolog") {
      this.antrean.push("prolog_1", "prolog_2");
    } else {
      this.antrean.push(id as CutscenePengenalanId);
    }
    this.majukanAntrean();
  }

  public tandaiTupoksi(id: string): void {
    this.tupoksiSelesai.add(id);
  }

  public daftarTupoksiHud(role: RoleId, dict: Dictionary): readonly TupoksiHudItem[] {
    const raw = dict.pengenalan.tupoksiUnit[role];
    return raw.map((item) => ({
      id: item.id,
      icon: item.icon as OnboardingIconId,
      label: item.label,
      done: this.tupoksiSelesai.has(item.id),
    }));
  }

  /**
   * Evaluasi progres tupoksi & picu cutscene kontekstual Tahap 2 saat fitur pertama kali ditemui.
   * Mengembalikan `true` bila ada cutscene baru yang mulai tampil (untuk sinkronisasi HUD).
   */
  public evaluasi(m: MasukanEvaluasiPengenalan): boolean {
    this.perbaruiProgresTupoksi(m);

    if (!this.aktifOtomatis || this.lewatiSemuaFlag) return false;
    if (this.aktifId !== null) return false;
    if (m.adaModalLain) return false;

    const k = m.konteksPeran;

    // 1. Pemicu mendesak (Telepon berdering, Vitalitas rendah, masuk Lab Racik / Perpustakaan)
    if (m.phoneStatus === "berdering" && this.antreBilaBelum("lintas_telepon_dering")) {
      return this.majukanAntrean();
    }
    if (
      (m.stats.tenaga <= 48 || m.stats.stamina <= 45 || m.pantryOpen) &&
      this.antreBilaBelum("lintas_pantri")
    ) {
      return this.majukanAntrean();
    }
    if (
      ((m.ruangPemain !== null && m.ruangPemain !== m.role) || m.libraryOpen) &&
      this.antreBilaBelum("lintas_peta_unit")
    ) {
      return this.majukanAntrean();
    }

    // 2. Pemicu Racikan (pesanan racikan pertama dari loket)
    if (k.isCompounding && this.antreBilaBelum("lintas_racik_hp")) {
      return this.majukanAntrean();
    }

    // 3. Pemicu kontekstual tupoksi Kasir
    if (m.role === "kasir") {
      if (k.stage === "waiting_rx" && k.hasOrder && this.antreBilaBelum("kasir_loket_rx")) {
        return this.majukanAntrean();
      }
      if (k.stage === "picking_drug") {
        const targetId: CutscenePengenalanId = k.requiresColdChain
          ? "lintas_cold_chain"
          : "kasir_rak_lasa";
        if (this.antreBilaBelum(targetId)) return this.majukanAntrean();
      }
      if (
        (k.stage === "delivering_drug" || k.stage === "counseling") &&
        this.antreBilaBelum("kasir_konseling")
      ) {
        return this.majukanAntrean();
      }
      if (k.loket2Active && this.antreBilaBelum("kasir_loket2")) {
        return this.majukanAntrean();
      }
    }

    return this.majukanAntrean();
  }

  public buatModal(
    dict: Dictionary,
    namaPembicaraFn: (id: ChibiCharacterId) => string,
  ): Extract<ActiveGameplayModal, { kind: "random_event" }> | null {
    if (!this.aktifId) return null;
    const p = dict.pengenalan;
    const data = p.cutscenes[this.aktifId];
    if (!data) return null;

    const isProlog1 = this.aktifId === "prolog_1";
    const isProlog2 = this.aktifId === "prolog_2";
    const mainLabel = isProlog1
      ? p.tombolLanjut
      : isProlog2
        ? p.tombolMulai
        : p.tombolMengerti;

    const speakerId = data.speaker as ChibiCharacterId;
    const visualSteps: OnboardingVisualStep[] = data.steps.map((s) => ({
      icon: s.icon as OnboardingIconId,
      label: s.label,
    }));

    const event: RandomGameEvent = {
      id: `onboarding:${this.aktifId}`,
      badge: data.badge,
      title: data.title,
      description: data.description,
      choices: [
        {
          id: "onboarding_confirm",
          label: mainLabel,
          outcomeToast: "",
          delta: {},
        },
      ],
    };

    return {
      kind: "random_event",
      event,
      speakerId,
      speakerName: namaPembicaraFn(speakerId),
      speakerEkspresi: "biasa",
      keterangan: null,
      remainingSeconds: 99,
      totalSeconds: 99,
      isOnboardingCutscene: true,
      visualSteps,
      canSkipAll: true,
      cutsceneStepInfo: isProlog1 ? "1/2" : isProlog2 ? "2/2" : null,
    };
  }

  private perbaruiProgresTupoksi(m: MasukanEvaluasiPengenalan): void {
    const k = m.konteksPeran;
    if (m.role === "kasir") {
      if (k.stage === "picking_drug" || k.stage === "compounding") {
        this.tupoksiSelesai.add("rx");
      }
      if (k.stage === "delivering_drug" || k.stage === "counseling") {
        this.tupoksiSelesai.add("rx");
        this.tupoksiSelesai.add("ambil");
      }
      if (k.stage === "delivering_compound") {
        this.tupoksiSelesai.add("rx");
        this.tupoksiSelesai.add("racik");
      }
      if (m.servedCount > 0) {
        this.tupoksiSelesai.add("konseling");
      }
    }
  }

  private antreBilaBelum(id: CutscenePengenalanId): boolean {
    if (this.dilihat.has(id) || this.antrean.includes(id)) return false;
    this.antrean.push(id);
    return true;
  }

  private majukanAntrean(): boolean {
    if (this.aktifId !== null) return false;
    const next = this.antrean.shift() ?? null;
    this.aktifId = next;
    return next !== null;
  }

  private simpan(): void {
    simpanStatusPengenalan({
      lewatiSemua: this.lewatiSemuaFlag,
      sudahDilihat: [...this.dilihat],
    });
  }
}
