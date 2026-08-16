import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");

const BRAND = { r: 103, g: 139, b: 158 };
const DARK = { r: 34, g: 34, b: 34 };
const TEXT = { r: 241, g: 244, b: 244 };
const MUTED = { r: 191, g: 191, b: 191 };

const GLYPHS: Record<string, string[]> = {
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
  ".": [".....", ".....", ".....", ".....", ".....", ".#...", ".#..."],
  C: [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  a: [".....", ".##..", "....#", ".###.", "#...#", "#...#", ".####"],
  d: ["....#", "....#", "....#", ".###.", "#...#", "#...#", ".####"],
  e: [".....", ".###.", "#...#", "#####", "#....", "#...#", ".###."],
  f: ["..##.", ".#..#", ".#...", "####.", ".#...", ".#...", ".#..."],
  h: ["#....", "#....", "#.##.", "##..#", "#...#", "#...#", "#...#"],
  i: [".#...", ".....", "##...", ".#...", ".#...", ".#...", ".###."],
  l: ["##...", ".#...", ".#...", ".#...", ".#...", ".#...", ".###."],
  m: [".....", ".....", "#.#.#", "#####", "#.#.#", "#.#.#", "#.#.#"],
  o: [".....", ".###.", "#...#", "#...#", "#...#", "#...#", ".###."],
  p: [".....", "####.", "#...#", "#...#", "####.", "#....", "#...."],
  r: [".....", "#.##.", "##..#", "#....", "#....", "#....", "#...."],
  s: [".....", ".###.", "#....", ".###.", "....#", "#...#", ".###."],
  t: [".#...", ".#...", "####.", ".#...", ".#...", ".#..#", "..##."],
  u: [".....", "#...#", "#...#", "#...#", "#...#", "#...#", ".####"],
  v: [".....", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  y: [".....", "#...#", "#...#", ".#.#.", "..#..", "..#..", ".#..."],
};

type Rgb = { r: number; g: number; b: number };

const CRC_TABLE = new Uint32Array(256);
for (let index = 0; index < 256; index += 1) {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  CRC_TABLE[index] = value >>> 0;
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function u16(value: number): Uint8Array {
  return Uint8Array.of(value & 0xff, (value >>> 8) & 0xff);
}

function u32(value: number): Uint8Array {
  return Uint8Array.of(value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff);
}

function u32be(value: number): Uint8Array {
  return Uint8Array.of((value >>> 24) & 0xff, (value >>> 16) & 0xff, (value >>> 8) & 0xff, value & 0xff);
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

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const typeBytes = new TextEncoder().encode(type);
  const payload = concat([typeBytes, data]);
  return concat([u32be(data.length), payload, u32be(crc32(payload))]);
}

function encodePng(width: number, height: number, rgba: Uint8Array): Uint8Array {
  const rows = new Uint8Array(height * (1 + width * 4));
  for (let y = 0; y < height; y += 1) {
    const dest = y * (1 + width * 4);
    rows[dest] = 0;
    rows.set(rgba.subarray(y * width * 4, (y + 1) * width * 4), dest + 1);
  }
  const ihdr = concat([u32be(width), u32be(height), Uint8Array.of(8, 6, 0, 0, 0)]);
  return concat([
    Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", deflateSync(rows)),
    pngChunk("IEND", new Uint8Array()),
  ]);
}

function fill(width: number, height: number, color: Rgb): Uint8Array {
  const data = new Uint8Array(width * height * 4);
  for (let offset = 0; offset < data.length; offset += 4) {
    data[offset] = color.r;
    data[offset + 1] = color.g;
    data[offset + 2] = color.b;
    data[offset + 3] = 255;
  }
  return data;
}

function paintRect(
  pixels: Uint8Array,
  width: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  color: Rgb,
): void {
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      if (x < 0 || y < 0 || x >= width) {
        continue;
      }
      const offset = (y * width + x) * 4;
      pixels[offset] = color.r;
      pixels[offset + 1] = color.g;
      pixels[offset + 2] = color.b;
      pixels[offset + 3] = 255;
    }
  }
}

function drawText(
  pixels: Uint8Array,
  width: number,
  text: string,
  originX: number,
  originY: number,
  scale: number,
  color: Rgb,
): void {
  let cursor = originX;
  for (const character of text) {
    const glyph = GLYPHS[character] ?? GLYPHS[" "];
    if (!glyph) {
      cursor += 6 * scale;
      continue;
    }
    for (let row = 0; row < glyph.length; row += 1) {
      const line = glyph[row] ?? "";
      for (let column = 0; column < line.length; column += 1) {
        if (line[column] !== "#") {
          continue;
        }
        paintRect(
          pixels,
          width,
          cursor + column * scale,
          originY + row * scale,
          cursor + (column + 1) * scale,
          originY + (row + 1) * scale,
          color,
        );
      }
    }
    cursor += 6 * scale;
  }
}

function drawMark(pixels: Uint8Array, width: number, size: number): void {
  paintRect(pixels, width, 0, 0, size, size, DARK);
  const inset = Math.max(2, Math.round(size * 0.16));
  paintRect(pixels, width, inset, inset, size - inset, size - inset, BRAND);
  const scale = Math.max(2, Math.round(size / 18));
  const textWidth = 5 * scale;
  const textHeight = 7 * scale;
  drawText(
    pixels,
    width,
    "C",
    Math.round((size - textWidth) / 2) - scale,
    Math.round((size - textHeight) / 2),
    scale,
    TEXT,
  );
}

function pngIcon(size: number): Uint8Array {
  const pixels = fill(size, size, DARK);
  drawMark(pixels, size, size);
  return encodePng(size, size, pixels);
}

function icoFromPngs(images: Array<{ width: number; height: number; png: Uint8Array }>): Uint8Array {
  const header = concat([u16(0), u16(1), u16(images.length)]);
  const entries: Uint8Array[] = [];
  let offset = 6 + images.length * 16;
  for (const image of images) {
    entries.push(
      concat([
        Uint8Array.of(image.width >= 256 ? 0 : image.width),
        Uint8Array.of(image.height >= 256 ? 0 : image.height),
        Uint8Array.of(0, 0),
        u16(1),
        u16(32),
        u32(image.png.length),
        u32(offset),
      ]),
    );
    offset += image.png.length;
  }
  return concat([header, ...entries, ...images.map((image) => image.png)]);
}

function ogImage(): Uint8Array {
  const width = 1200;
  const height = 630;
  const pixels = fill(width, height, DARK);
  paintRect(pixels, width, 0, 0, width, 18, BRAND);
  paintRect(pixels, width, 0, height - 18, width, height, BRAND);
  paintRect(pixels, width, 0, 0, 18, height, BRAND);
  drawText(pixels, width, "Crushd", 96, 210, 14, TEXT);
  drawText(pixels, width, "Compress files locally.", 96, 360, 5, MUTED);
  drawText(pixels, width, "Keep them private.", 96, 420, 5, MUTED);
  return encodePng(width, height, pixels);
}

mkdirSync(PUBLIC, { recursive: true });
const icon16 = pngIcon(16);
const icon32 = pngIcon(32);
const icon512 = pngIcon(512);
writeFileSync(join(PUBLIC, "icon.png"), icon512);
writeFileSync(join(PUBLIC, "og.png"), ogImage());
writeFileSync(
  join(PUBLIC, "favicon.ico"),
  icoFromPngs([
    { width: 16, height: 16, png: icon16 },
    { width: 32, height: 32, png: icon32 },
  ]),
);
console.log("Wrote public/favicon.ico, public/icon.png, and public/og.png");
