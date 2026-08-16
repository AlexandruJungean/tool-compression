import { describe, expect, it } from "vitest";
import { FORMATS, ROUTES, ROUTE_BY_ID, findRoute, routeFor } from "@/lib/registry";
import { ROUTE_IDS } from "@/types/compression";

describe("typed compression registry", () => {
  it("contains exactly the three approved same-format routes", () => {
    expect(ROUTES.map((route) => route.id)).toEqual([...ROUTE_IDS]);
    expect(ROUTES).toHaveLength(3);
    expect(Object.keys(ROUTE_BY_ID)).toHaveLength(3);
    expect(ROUTES.every((route) => route.source === route.target)).toBe(true);
  });

  it("does not include conversion, AVIF, or SVG routes", () => {
    expect(findRoute("jpeg", "png")).toBeUndefined();
    expect(findRoute("png", "webp")).toBeUndefined();
    expect(findRoute("webp", "jpeg")).toBeUndefined();
    for (const route of ROUTES) {
      expect(route.source).not.toBe("avif");
      expect(route.target).not.toBe("avif");
      expect(route.source).not.toBe("svg");
      expect(route.target).not.toBe("svg");
    }
  });

  it("uses canonical MIME, signatures, and extensions", () => {
    expect(FORMATS.jpeg.canonicalMime).toBe("image/jpeg");
    expect(FORMATS.jpeg.acceptedExtensions).toEqual([".jpg", ".jpeg"]);
    expect(FORMATS.jpeg.outputExtension).toBe(".jpg");
    expect(FORMATS.png.canonicalMime).toBe("image/png");
    expect(FORMATS.png.acceptedExtensions).toEqual([".png"]);
    expect(FORMATS.png.outputExtension).toBe(".png");
    expect(FORMATS.webp.canonicalMime).toBe("image/webp");
    expect(FORMATS.webp.acceptedExtensions).toEqual([".webp"]);
    expect(FORMATS.webp.outputExtension).toBe(".webp");
  });

  it("resolves each format to its identity route", () => {
    expect(routeFor("jpeg").id).toBe("jpeg-to-jpeg");
    expect(routeFor("png").id).toBe("png-to-png");
    expect(routeFor("webp").id).toBe("webp-to-webp");
  });
});
