import { describe, expect, it } from "vitest";
import { bytesSaved, formatBytes, percentToQuality, qualityToPercent, reductionPercent } from "@/lib/results";

describe("result calculations", () => {
  it("reports bytes saved and reduction without going negative", () => {
    expect(bytesSaved(100, 60)).toBe(40);
    expect(bytesSaved(100, 140)).toBe(0);
    expect(reductionPercent(100, 60)).toBe(40);
    expect(reductionPercent(0, 10)).toBe(0);
  });

  it("formats byte counts", () => {
    expect(formatBytes(900)).toBe("900 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
  });

  it("maps quality percent to encoder values", () => {
    expect(qualityToPercent(0.8)).toBe(80);
    expect(percentToQuality(85)).toBe(0.85);
    expect(percentToQuality(5)).toBe(0.1);
  });
});
