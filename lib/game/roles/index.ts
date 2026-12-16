import type { DifficultyId, RoleId } from "@/lib/game/balance";
import type { RoleSessionController } from "@/lib/game/gameplay-types";
import { KASIR_ROOM_LAYOUT, KasirRoleController } from "./kasir";
import type { RoleRoomLayout } from "./types";

export * from "./types";

/** Tempat kerja pemain selalu Kasir; Lab Racik adalah ruang pendukungnya (lihat `peta-dunia.ts`). */
const ROLE_LAYOUTS: Record<RoleId, RoleRoomLayout> = {
  kasir: KASIR_ROOM_LAYOUT,
};

export function getRoleRoomLayout(role: RoleId): RoleRoomLayout {
  return ROLE_LAYOUTS[role];
}

export function createRoleSessionController(
  _role: RoleId,
  difficulty: DifficultyId,
): RoleSessionController {
  return new KasirRoleController(difficulty);
}
