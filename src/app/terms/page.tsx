import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Acceptable use and warranty limits for File Compression.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <h1 className="font-display text-4xl font-semibold text-text">Terms</h1>
      <div className="mt-4 space-y-3 text-sm text-text-secondary">
        <p>
          File Compression is a browser-local still-image compressor for the three published
          routes: JPEG → JPEG, PNG → PNG, and WebP → WebP.
        </p>
        <p>
          You may compress files you are allowed to use. Do not use the tool to
          process material you do not have the right to compress or share. There
          are no accounts, uploads, or server compression jobs in this product.
        </p>
        <p>
          Output is produced by the browser encoder. It is not guaranteed to be
          lossless, smaller, or identical across browsers. Animated input, SVG,
          AVIF, format conversion, and unregistered routes are rejected.
        </p>
        <p>
          The software is provided as is, without warranty of any kind. File Compression
          does not promise availability, fitness for a particular purpose, or
          protection of files on a compromised device.
        </p>
      </div>
    </main>
  );
}
