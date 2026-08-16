export function bytesSaved(inputBytes: number, outputBytes: number): number {
  return Math.max(0, inputBytes - outputBytes);
}

export function reductionPercent(inputBytes: number, outputBytes: number): number {
  if (inputBytes <= 0) {
    return 0;
  }
  return Math.round((bytesSaved(inputBytes, outputBytes) / inputBytes) * 100);
}

export function formatBytes(value: number): string {
  if (value < 1024) {
    return `${value} B`;
  }
  if (value < 1024 * 1024) {
    return `${(value / 1024).toFixed(1)} KB`;
  }
  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

export function qualityToPercent(quality: number): number {
  return Math.round(quality * 100);
}

export function percentToQuality(percent: number): number {
  if (!Number.isFinite(percent)) {
    return 0.8;
  }
  return Math.min(1, Math.max(0.1, percent / 100));
}
