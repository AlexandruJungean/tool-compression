import { describe, expect, it } from "vitest";
import { outputFilename, uniqueOutputNames, zipFilename } from "@/lib/names";

describe("output names", () => {
  it("keeps the stem and uses the registry extension", () => {
    expect(outputFilename("Holiday Photo.JPEG", ".jpg")).toBe("Holiday Photo.jpg");
    expect(outputFilename("noext", ".png")).toBe("noext.png");
  });

  it("names the ZIP archive", () => {
    expect(zipFilename()).toBe("file-compression-images.zip");
  });

  it("disambiguates duplicate ZIP entry names", () => {
    expect(uniqueOutputNames(["a.jpg", "a.jpg", "b.png"])).toEqual(["a.jpg", "a-2.jpg", "b.png"]);
  });
});
