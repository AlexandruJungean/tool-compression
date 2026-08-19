import { FORMATS } from "@/lib/registry";

export function outputFilename(inputName: string, extension: string): string {
  const base = inputName.split(/[/\\]/).pop()?.trim() || "image";
  const dot = base.lastIndexOf(".");
  const stem = (dot > 0 ? base.slice(0, dot) : base).trim() || "image";
  return `${stem}${extension}`;
}

export function zipFilename(): string {
  return "file-compression-images.zip";
}

export function uniqueOutputNames(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((name) => {
    const count = seen.get(name) ?? 0;
    seen.set(name, count + 1);
    if (count === 0) {
      return name;
    }
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const extension = dot > 0 ? name.slice(dot) : "";
    return `${stem}-${count + 1}${extension}`;
  });
}

export function acceptAttribute(): string {
  return Object.values(FORMATS)
    .flatMap((spec) => [spec.canonicalMime, ...spec.acceptedExtensions])
    .join(",");
}
