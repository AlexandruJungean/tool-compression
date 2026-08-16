import { describe, expect, it } from "vitest";
import { chooseSmartOutput, decideSmartKeep } from "@/lib/defaults";
import { gateBatchTotals, gateDecodedSize, inspectBytes } from "@/lib/validation";
import { stillPng } from "../fixtures/images";

describe("resource gates and Smart selection", () => {
  it("rejects files above the byte ceiling", () => {
    const png = stillPng();
    const result = inspectBytes(png, { filename: "a.png" }, { maxFileBytes: png.byteLength - 1 });
    expect(result).toMatchObject({ ok: false, error: { code: "over-file-bytes" } });
  });

  it("accepts files at the byte ceiling", () => {
    const png = stillPng();
    const result = inspectBytes(png, { filename: "a.png" }, { maxFileBytes: png.byteLength });
    expect(result).toMatchObject({ ok: true });
  });

  it("rejects decoded pixel and edge overages and accepts the boundary", () => {
    expect(gateDecodedSize(100, 100, { maxDecodedPixels: 10_000, maxLongestEdge: 100 })).toBeNull();
    expect(gateDecodedSize(101, 100, { maxDecodedPixels: 20_000, maxLongestEdge: 100 })).toMatchObject({
      code: "over-longest-edge",
    });
    expect(gateDecodedSize(100, 101, { maxDecodedPixels: 10_000, maxLongestEdge: 200 })).toMatchObject({
      code: "over-decoded-pixels",
    });
  });

  it("rejects batch totals above the ceiling", () => {
    expect(gateBatchTotals({ bytes: 10, pixels: 10 }, { maxBatchBytes: 10, maxBatchPixels: 10 })).toBeNull();
    expect(gateBatchTotals({ bytes: 11, pixels: 10 }, { maxBatchBytes: 10, maxBatchPixels: 10 })).toMatchObject({
      code: "over-batch-bytes",
    });
    expect(gateBatchTotals({ bytes: 10, pixels: 11 }, { maxBatchBytes: 10, maxBatchPixels: 10 })).toMatchObject({
      code: "over-batch-pixels",
    });
  });

  it("keeps the original when a candidate is not strictly smaller", () => {
    expect(chooseSmartOutput(100, 80)).toBe("candidate");
    expect(chooseSmartOutput(100, 100)).toBe("original");
    expect(chooseSmartOutput(100, 120)).toBe("original");
    expect(chooseSmartOutput(100, 0)).toBe("original");
  });

  it("marks already optimized only when the original is kept, including after resize", () => {
    expect(decideSmartKeep(100, 80, true)).toEqual({ keepOriginal: false, alreadyOptimized: false });
    expect(decideSmartKeep(100, 120, true)).toEqual({ keepOriginal: true, alreadyOptimized: true });
    expect(decideSmartKeep(100, 100, true)).toEqual({ keepOriginal: true, alreadyOptimized: true });
    expect(decideSmartKeep(100, 120, false)).toEqual({ keepOriginal: false, alreadyOptimized: false });
  });
});
