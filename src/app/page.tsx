import type { Metadata } from "next";
import { CompressorApp } from "@/features/compressor/CompressorApp";

export const metadata: Metadata = {
  title: "Compress files locally. Keep them private.",
  description: "Compress still JPEG, PNG, and WebP images in this browser. Files are not uploaded.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <CompressorApp />;
}
