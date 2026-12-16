import { BADGE_BALANCE, type DifficultyId, type RoleId } from "./balance";
import type { EarlyGameOverReason, ShiftStats } from "./stats";

export const BADGE_IDS = [
  "zero_mistake",
  "counselor_ace",
  "hard_survivor",
  "lasa_hawk",
  "calm_ward",
  "high_morale",
  "speed_counter",
] as const;

export type BadgeId = (typeof BADGE_IDS)[number];

/**
 * Jumlah lencana terbuka yang masih ada di game. Simpanan lama bisa berisi lencana yang sudah
 * dihapus (mis. "all_rounder" dari masa lima unit), jadi tidak dihitung.
 */
export function hitungLencanaAktif(terbuka: readonly string[]): number {
  return terbuka.filter((id) => (BADGE_IDS as readonly string[]).includes(id)).length;
}

export interface BadgeEvaluationContext {
  role: RoleId;
  difficulty: DifficultyId;
  served: number;
  mistakes: number;
  lasaTrapsHit: number;
  walkouts: number;
  maxCounselingStreak: number;
  finalStats: ShiftStats;
  earlyGameOverReason: EarlyGameOverReason | null;
}

export function evaluateNewlyUnlockedBadges(
  ctx: BadgeEvaluationContext,
  alreadyUnlocked: readonly string[],
): BadgeId[] {
  if (ctx.earlyGameOverReason !== null) {
    return [];
  }

  const existing = new Set(alreadyUnlocked);
  const newlyUnlocked: BadgeId[] = [];

  const grant = (id: BadgeId) => {
    if (!existing.has(id)) {
      existing.add(id);
      newlyUnlocked.push(id);
    }
  };

  if (
    ctx.served >= BADGE_BALANCE.minServedForZeroMistake &&
    ctx.mistakes === 0
  ) {
    grant("zero_mistake");
  }

  if (ctx.maxCounselingStreak >= BADGE_BALANCE.counselorStreakTarget) {
    grant("counselor_ace");
  }

  if (ctx.difficulty === "sulit" && ctx.served >= 1) {
    grant("hard_survivor");
  }

  if (
    ctx.served >= BADGE_BALANCE.minServedForZeroMistake &&
    ctx.lasaTrapsHit === 0
  ) {
    grant("lasa_hawk");
  }

  if (ctx.served >= 1 && ctx.finalStats.kacau < BADGE_BALANCE.calmWardMaxKacau) {
    grant("calm_ward");
  }

  if (ctx.served >= 1 && ctx.finalStats.moral >= BADGE_BALANCE.highMoraleMin) {
    grant("high_morale");
  }

  if (
    ctx.served >= BADGE_BALANCE.fastCounterMinServed &&
    ctx.walkouts === 0
  ) {
    grant("speed_counter");
  }

  return newlyUnlocked;
}
