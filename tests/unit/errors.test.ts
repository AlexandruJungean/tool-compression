import { describe, expect, it } from "vitest";
import { canRetryItem } from "@/lib/errors";
import { fail } from "@/lib/validation";

describe("retryable compression errors", () => {
  it("allows retry only for transient encode or capability failures", () => {
    expect(
      canRetryItem({
        format: "jpeg",
        status: "error",
        error: fail("timeout", "Compression exceeded 8000 ms."),
      }),
    ).toBe(true);
    expect(
      canRetryItem({
        format: "png",
        status: "error",
        error: fail("capability-failed", "The compression worker is unavailable."),
      }),
    ).toBe(true);
  });

  it("hides retry for rejected formats and missing signatures", () => {
    expect(
      canRetryItem({
        status: "error",
        error: fail("svg-rejected", "SVG files are not accepted and are not opened or rendered."),
      }),
    ).toBe(false);
    expect(
      canRetryItem({
        format: "jpeg",
        status: "error",
        error: fail("over-longest-edge", "The longest edge is 3000px, above the 2048px limit."),
      }),
    ).toBe(false);
    expect(
      canRetryItem({
        format: "webp",
        status: "ready",
        error: fail("timeout", "Compression exceeded 8000 ms."),
      }),
    ).toBe(false);
  });
});
