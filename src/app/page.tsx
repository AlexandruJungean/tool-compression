import type { Metadata } from "next";
import { CompressorApp } from "@/features/compressor/CompressorApp";
import { PRODUCT_NAME } from "@/lib/env";

export const metadata: Metadata = {
  description: "Compress still JPEG, PNG, and WebP images in this browser. Files are not uploaded.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell py-6 md:py-8">
      <h1 className="sr-only">{PRODUCT_NAME}</h1>
      <CompressorApp />
    </main>
  );
}
