import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { POTRET_BEREKSPRESI, srcPotret } from "@/lib/game/potret";

const publik = (src: string) => join(process.cwd(), "public", src);

describe("potret bicara & ekspresi", () => {
  it("Kahoca tidak pernah memakai potret kesal", () => {
    expect(srcPotret("kahoca", "kesal")).toBe("/assets/portraits/kahoca-talk.webp");
  });

  it("potret berekspresi punya berkas biasa dan berkas emosi", () => {
    for (const id of POTRET_BEREKSPRESI) {
      expect(existsSync(publik(srcPotret(id, "biasa")))).toBe(true);
      expect(existsSync(publik(srcPotret(id, "kesal")))).toBe(true);
      expect(srcPotret(id, "kesal")).toContain("-emotion");
    }
  });

  it("karakter tanpa varian emosi tetap memakai potret biasa", () => {
    expect(srcPotret("towa", "kesal")).toBe("/assets/portraits/towa-talk.webp");
    expect(existsSync(publik(srcPotret("towa")))).toBe(true);
  });
});
