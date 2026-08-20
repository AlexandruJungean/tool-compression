import { describe, expect, it } from "vitest";
import { INDEXABLE_PATHS, LEGAL, LEGAL_DOCUMENTS } from "@/lib/legal";

describe("legal constants", () => {
  it("identifies the operator and contact without inventing a company", () => {
    expect(LEGAL.operatorLegalName).toBe("Jungean-Herman Marius-Alexandru");
    expect(LEGAL.operatorPublicName).toBe("Alexandru Jungean");
    expect(LEGAL.operatorCountry).toBe("Romania");
    expect(LEGAL.contactEmail).toBe("alex.jungean@gmail.com");
    expect(LEGAL.serviceUrl).toBe("https://compress.alexjungean.com");
  });

  it("lists every public legal document on the sitemap path list", () => {
    const documentPaths = LEGAL_DOCUMENTS.map((document) => document.path);
    expect(INDEXABLE_PATHS).toEqual(["/", ...documentPaths]);
  });
});
