import { describe, expect, it } from "vitest";
import {
  jpegHasMetadata,
  pngHasMetadata,
  readJpegOrientation,
  stripJpegExif,
  webpHasMetadata,
} from "@/lib/exif";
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

  it("strips EXIF so decoders see orientation 1", () => {
    const source = jpegWithOrientation(7, 32, 16);
    expect(readJpegOrientation(source)).toBe(7);
    const stripped = stripJpegExif(source);
    expect(readJpegOrientation(stripped)).toBe(1);
    expect(stripped.byteLength).toBeLessThan(source.byteLength);
  });

  it("detects PNG text and WebP EXIF fixtures", () => {
    expect(pngHasMetadata(stillPng())).toBe(false);
    expect(pngHasMetadata(pngWithText())).toBe(true);
    expect(webpHasMetadata(webpWithExifStub())).toBe(true);
  });
});
