import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SMART_DEFAULTS } from "@/lib/defaults";

const { mockCompressor } = vi.hoisted(() => ({
  mockCompressor: {
    items: [],
    jpegQuality: 0.8,
    webpQuality: 0.85,
    maxWidth: "",
    maxHeight: "",
    disabledFormats: [],
    accept: "image/jpeg,.jpg,.jpeg,image/png,.png,image/webp,.webp",
    showJpegQuality: true,
    showWebpQuality: true,
    successCount: 0,
    errorCount: 0,
    busy: false,
    allDisabled: false,
    addFiles: vi.fn(),
    setJpegQuality: vi.fn(),
    setWebpQuality: vi.fn(),
    applyQuality: vi.fn(),
    setMaxWidth: vi.fn(),
    setMaxHeight: vi.fn(),
    applyDimensions: vi.fn(),
    resetToSmart: vi.fn(),
    removeItem: vi.fn(),
    retryItem: vi.fn(),
    canRetryItem: () => false,
    reset: vi.fn(),
    downloadZip: vi.fn(),
  },
}));

vi.mock("@/features/compressor/useCompressor", () => ({
  useCompressor: () => mockCompressor,
}));

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: string }) => <a href={href}>{children}</a>,
}));

import { CompressorApp } from "@/features/compressor/CompressorApp";

describe("CompressorApp", () => {
  afterEach(() => {
    cleanup();
  });

  it("keeps Advanced settings closed and hides quality controls", () => {
    render(<CompressorApp />);
    expect(screen.getByText("Advanced settings").closest("details")).not.toHaveAttribute("open");
    expect(screen.queryByLabelText("JPEG quality")).not.toBeVisible();
    expect(screen.queryByLabelText("WebP quality")).not.toBeVisible();
  });

  it("shows JPEG and WebP quality labels when Advanced settings is opened", () => {
    render(<CompressorApp />);
    fireEvent.click(screen.getByText("Advanced settings"));
    expect(screen.getByText("Advanced settings").closest("details")).toHaveAttribute("open");
    expect(screen.getByLabelText("JPEG quality")).toBeVisible();
    expect(screen.getByLabelText("WebP quality")).toBeVisible();
    expect(screen.getByLabelText("JPEG quality")).toHaveValue(SMART_DEFAULTS.jpegQuality * 100);
    expect(screen.getByLabelText("WebP quality")).toHaveValue(SMART_DEFAULTS.webpQuality * 100);
  });
});
