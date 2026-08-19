import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const SOURCE = "/mnt/c/Alex/Freelance/Website personal/alexandru-jungean-website/images";

const COPIES = [
  { from: "webclip.png", to: "apple-touch-icon.png" },
  { from: "webclip.png", to: "icon.png" },
  { from: "favicon.png", to: "favicon.png" },
  { from: "Logo.webp", to: "logo.webp" },
  { from: "Logo-p-500.webp", to: "logo-500.webp" },
] as const;

function u16(value: number): Uint8Array {
  return Uint8Array.of(value & 0xff, (value >>> 8) & 0xff);
}

function u32(value: number): Uint8Array {
  return Uint8Array.of(value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff);
}

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function pngSize(png: Uint8Array): { width: number; height: number } {
  if (png.length < 24 || png[0] !== 0x89) {
    throw new Error("favicon.png is not a PNG.");
  }
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

function icoFromPng(png: Uint8Array): Uint8Array {
  const { width, height } = pngSize(png);
  return concat([
    concat([u16(0), u16(1), u16(1)]),
    concat([
      Uint8Array.of(width >= 256 ? 0 : width),
      Uint8Array.of(height >= 256 ? 0 : height),
      Uint8Array.of(0, 0),
      u16(1),
      u16(32),
      u32(png.length),
      u32(22),
    ]),
    png,
  ]);
}

mkdirSync(PUBLIC, { recursive: true });

for (const file of COPIES) {
  const from = join(SOURCE, file.from);
  if (!existsSync(from)) {
    throw new Error(`Missing brand source: ${from}`);
  }
  copyFileSync(from, join(PUBLIC, file.to));
}

const faviconPng = new Uint8Array(readFileSync(join(PUBLIC, "favicon.png")));
writeFileSync(join(PUBLIC, "favicon.ico"), icoFromPng(faviconPng));

console.log("Wrote public favicon, apple-touch-icon, icon, and logo assets. Left public/og.png unchanged.");
