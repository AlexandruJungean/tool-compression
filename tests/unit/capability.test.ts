import { describe, expect, it } from "vitest";
import { probeAllRoutes, probeRoute } from "@/lib/capability";
import { stillJpeg, stillPng } from "../fixtures/images";
import type { CompressResult, RouteId } from "@/types/compression";

function okResult(routeId: RouteId, bytes: Uint8Array, mime: "image/jpeg" | "image/png" | "image/webp"): CompressResult {
  return {
    ok: true,
    routeId,
    blob: new Blob([], { type: mime }),
    bytes,
    mime,
    extension: mime === "image/jpeg" ? ".jpg" : mime === "image/png" ? ".png" : ".webp",
    width: 8,
    height: 8,
    sourceWidth: 8,
    sourceHeight: 8,
    orientation: 1,
    inputByteLength: bytes.byteLength,
    alreadyOptimized: false,
  };
}

describe("capability probes", () => {
  it("uses the provided source factory and compress function", async () => {
    const calls: string[] = [];
    const result = await probeRoute(
      "jpeg-to-jpeg",
      async () => stillJpeg(),
      async (input) => {
        calls.push(input.routeId);
        return okResult(input.routeId, stillJpeg(), "image/jpeg");
      },
    );
    expect(result.ok).toBe(true);
    expect(result.routeId).toBe("jpeg-to-jpeg");
    expect(calls).toEqual(["jpeg-to-jpeg"]);
  });

  it("treats an omitted source factory as the canvas default", async () => {
    const results = await probeAllRoutes(undefined, async (input) => {
      const mime =
        input.routeId === "jpeg-to-jpeg"
          ? "image/jpeg"
          : input.routeId === "png-to-png"
            ? "image/png"
            : "image/webp";
      return okResult(input.routeId, stillPng(), mime);
    });
    expect(results).toHaveLength(3);
    expect(results.map((item) => item.routeId)).toEqual(["jpeg-to-jpeg", "png-to-png", "webp-to-webp"]);
  });
});
