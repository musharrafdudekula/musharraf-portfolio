import { describe, expect, it } from "vitest";

import { ratioAt, stretchForSeam } from "@/components/site/Hero";

describe("seam to font-stretch", () => {
  it("runs from 80% with the campaign fully shown to 130% with the build fully shown", () => {
    expect(stretchForSeam(100)).toBe(80);
    expect(stretchForSeam(0)).toBe(130);
  });

  it("stays inside 80% to 130% for any seam position", () => {
    for (const seam of [-20, 0, 12, 58, 99, 100, 140]) {
      const s = stretchForSeam(seam);
      expect(s).toBeGreaterThanOrEqual(80);
      expect(s).toBeLessThanOrEqual(130);
    }
  });

  it("interpolates measured widths between samples", () => {
    const table = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    expect(ratioAt(table, 80)).toBe(10);
    expect(ratioAt(table, 82.5)).toBeCloseTo(10.5);
    expect(ratioAt(table, 130)).toBe(20);
  });
});
