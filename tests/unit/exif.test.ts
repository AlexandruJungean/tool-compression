import { describe, expect, it } from "vitest";
import { jpegHasMetadata, pngHasMetadata, readJpegOrientation, webpHasMetadata } from "@/lib/exif";
import { jpegWithOrientation, pngWithText, stillJpeg, stillPng, webpWithExifStub } from "../fixtures/images";

describe("metadata and JPEG EXIF orientation", () => {
  it("defaults to 1 when no EXIF is present", () => {
    expect(readJpegOrientation(stillJpeg())).toBe(1);
    expect(jpegHasMetadata(stillJpeg())).toBe(false);
  });

  it("reads orientations 1 through 8", () => {
    for (const orientation of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const bytes = jpegWithOrientation(orientation);
      expect(readJpegOrientation(bytes)).toBe(orientation);
      expect(jpegHasMetadata(bytes)).toBe(true);
    }
  });

  it("detects PNG text and WebP EXIF fixtures", () => {
    expect(pngHasMetadata(stillPng())).toBe(false);
    expect(pngHasMetadata(pngWithText())).toBe(true);
    expect(webpHasMetadata(webpWithExifStub())).toBe(true);
  });
});
