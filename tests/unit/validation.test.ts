import { describe, expect, it } from "vitest";
import { inspectBytes, inspectRoute, jpegLooksTruncated, verifyOutputSignature } from "@/lib/validation";
import {
  alphaPng,
  animatedWebpStub,
  apng,
  avifStub,
  corruptWebpLength,
  jpegWithOrientation,
  stillJpeg,
  stillPng,
  stillWebpStub,
  svgStub,
  truncate,
  xmlSvgStub,
} from "../fixtures/images";

describe("input inspection", () => {
  it("accepts valid still JPEG, PNG, and WebP signatures", () => {
    expect(inspectBytes(stillJpeg(), { mime: "image/jpeg", filename: "a.jpg" })).toMatchObject({
      ok: true,
      format: "jpeg",
    });
    expect(inspectBytes(stillJpeg(), { mime: "image/jpeg", filename: "a.JPEG" })).toMatchObject({
      ok: true,
      format: "jpeg",
    });
    expect(inspectBytes(stillPng(), { mime: "image/png", filename: "a.png" })).toMatchObject({
      ok: true,
      format: "png",
    });
    expect(inspectBytes(stillWebpStub(), { mime: "image/webp", filename: "a.webp" })).toMatchObject({
      ok: true,
      format: "webp",
    });
  });

  it("accepts missing MIME or extension when the signature is valid", () => {
    expect(inspectBytes(stillPng(), { filename: "no-type" })).toMatchObject({ ok: true, format: "png" });
    expect(inspectBytes(stillJpeg(), { mime: "image/jpeg" })).toMatchObject({ ok: true, format: "jpeg" });
    expect(inspectBytes(alphaPng(), {})).toMatchObject({ ok: true, format: "png" });
  });

  it("rejects declared MIME or extension conflicts", () => {
    expect(inspectBytes(stillPng(), { mime: "image/jpeg", filename: "a.png" })).toMatchObject({
      ok: false,
      error: { code: "mime-mismatch" },
    });
    expect(inspectBytes(stillJpeg(), { mime: "image/jpeg", filename: "a.png" })).toMatchObject({
      ok: false,
      error: { code: "extension-mismatch" },
    });
  });

  it("rejects SVG and AVIF without treating them as decodable images", () => {
    expect(inspectBytes(svgStub(), { mime: "image/svg+xml", filename: "a.svg" })).toMatchObject({
      ok: false,
      error: { code: "svg-rejected" },
    });
    expect(inspectBytes(xmlSvgStub(), { filename: "plain.txt" })).toMatchObject({
      ok: false,
      error: { code: "svg-rejected" },
    });
    expect(inspectBytes(avifStub(), { mime: "image/avif", filename: "a.avif" })).toMatchObject({
      ok: false,
      error: { code: "avif-rejected" },
    });
    expect(inspectBytes(avifStub(), {})).toMatchObject({
      ok: false,
      error: { code: "avif-rejected" },
    });
  });

  it("rejects APNG and animated WebP", () => {
    expect(inspectBytes(apng(), { mime: "image/png", filename: "a.png" })).toMatchObject({
      ok: false,
      error: { code: "animation-rejected" },
    });
    expect(inspectBytes(animatedWebpStub(), { mime: "image/webp", filename: "a.webp" })).toMatchObject({
      ok: false,
      error: { code: "animation-rejected" },
    });
  });

  it("rejects truncated and malformed containers", () => {
    expect(inspectBytes(truncate(stillPng(), 20), { filename: "a.png" })).toMatchObject({
      ok: false,
      error: { code: "truncated-input" },
    });
    expect(inspectBytes(truncate(stillJpeg(), 8), { filename: "a.jpg" })).toMatchObject({
      ok: false,
      error: { code: "truncated-input" },
    });
    expect(inspectBytes(truncate(stillWebpStub(), 16), { filename: "a.webp" })).toMatchObject({
      ok: false,
      error: { code: "truncated-input" },
    });
    expect(inspectBytes(corruptWebpLength(stillWebpStub()), { filename: "a.webp" })).toMatchObject({
      ok: false,
      error: { code: "malformed-input" },
    });
    expect(inspectBytes(new Uint8Array(), { filename: "empty.jpg" })).toMatchObject({
      ok: false,
      error: { code: "malformed-input" },
    });
  });

  it("accepts only the three same-format routes", () => {
    expect(inspectRoute("jpeg", "jpeg")).toBeNull();
    expect(inspectRoute("png", "png")).toBeNull();
    expect(inspectRoute("webp", "webp")).toBeNull();
    expect(inspectRoute("jpeg", "png")).toMatchObject({ code: "unregistered-route" });
    expect(inspectRoute("jpeg", "avif" as typeof import("@/types/compression").IMAGE_FORMATS[number])).toMatchObject({
      code: "unregistered-route",
    });
  });

  it("verifies output signatures for the registry formats", () => {
    expect(verifyOutputSignature(stillJpeg(), "jpeg")).toBeNull();
    expect(verifyOutputSignature(stillPng(), "png")).toBeNull();
    expect(verifyOutputSignature(stillWebpStub(), "webp")).toBeNull();
    expect(verifyOutputSignature(stillPng(), "jpeg")).toMatchObject({ code: "encoder-fallback" });
  });

  it("keeps EXIF JPEGs inspectable as still JPEG", () => {
    expect(inspectBytes(jpegWithOrientation(6), { mime: "image/jpeg", filename: "o.jpg" })).toMatchObject({
      ok: true,
      format: "jpeg",
    });
  });

  it("walks JPEG markers instead of trusting a trailing EOI", () => {
    expect(jpegLooksTruncated(stillJpeg())).toBe(false);
    expect(jpegLooksTruncated(jpegWithOrientation(6))).toBe(false);

    const trailingEoi = Uint8Array.of(
      0xff, 0xd8, 0xff, 0xe1, 0x00, 0x40, 0x00, 0x01, 0x02, 0x03, 0xff, 0xd9,
    );
    expect(trailingEoi.at(-2)).toBe(0xff);
    expect(trailingEoi.at(-1)).toBe(0xd9);
    expect(jpegLooksTruncated(trailingEoi)).toBe(true);
    expect(inspectBytes(trailingEoi, { mime: "image/jpeg", filename: "cut.jpg" })).toMatchObject({
      ok: false,
      error: { code: "truncated-input" },
    });
  });

  it("rejects image/jpg as a MIME mismatch", () => {
    expect(inspectBytes(stillJpeg(), { mime: "image/jpg", filename: "a.jpg" })).toMatchObject({
      ok: false,
      error: { code: "mime-mismatch" },
    });
  });
});
