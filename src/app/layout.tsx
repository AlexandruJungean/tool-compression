import type { Metadata } from "next";
import localFont from "next/font/local";
import { Phase0Boot } from "@/components/Phase0Boot";
import { SiteFooter } from "@/components/SiteFooter";
import { PRODUCT_NAME, SITE_URL } from "@/lib/env";
import "./globals.css";

const clashDisplay = localFont({
  src: [
    { path: "./fonts/clash-display-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/clash-display-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PRODUCT_NAME,
    template: `%s · ${PRODUCT_NAME}`,
  },
  description: "Compress still JPEG, PNG, and WebP images in this browser. Files are not uploaded.",
  openGraph: {
    title: PRODUCT_NAME,
    description: "Compress still JPEG, PNG, and WebP images in this browser. Files are not uploaded.",
    url: SITE_URL,
    siteName: PRODUCT_NAME,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clashDisplay.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="absolute left-4 top-4 z-50 -translate-y-[200%] rounded-md bg-background-deep px-3 py-2 text-sm text-text outline outline-2 outline-offset-2 outline-brand focus:translate-y-0"
        >
          Skip to content
        </a>
        <Phase0Boot />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
