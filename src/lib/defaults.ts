/**
 * Probe-only encoder settings so capability checks are deterministic.
 * These are not Smart-mode shipping defaults.
 */
export const PROBE_ENCODER = {
  jpegQuality: 0.8,
  webpQuality: 0.8,
} as const;

/**
 * Candidate qualities compared in Phase 0 browser measurements.
 */
export const ENCODER_CANDIDATES = [0.7, 0.8, 0.85, 0.92] as const;

/**
 * Phase 1 Smart defaults from Phase 0 quality samples on Chromium 151
 * and Firefox 153. JPEG 0.8 is the first quality where MAE drops below 0.21
 * without the Firefox 0.92 size jump. WebP 0.85 was the smallest valid output
 * in both browsers. PNG has no canvas quality knob; Smart mode re-encodes and
 * keeps the original when the candidate is not strictly smaller.
 */
export const SMART_DEFAULTS = {
  jpegQuality: 0.8,
  webpQuality: 0.85,
  pngStrategy: "reencode-or-keep",
} as const;

/** @deprecated Use SMART_DEFAULTS. */
export const PROPOSED_SMART_DEFAULTS = SMART_DEFAULTS;

export function chooseSmartOutput(
  inputByteLength: number,
  candidateByteLength: number,
): "candidate" | "original" {
  return candidateByteLength > 0 && candidateByteLength < inputByteLength
    ? "candidate"
    : "original";
}

export function decideSmartKeep(
  inputByteLength: number,
  candidateByteLength: number,
  keepOriginalIfNotSmaller: boolean,
): { keepOriginal: boolean; alreadyOptimized: boolean } {
  const notSmaller = chooseSmartOutput(inputByteLength, candidateByteLength) === "original";
  const keepOriginal = Boolean(keepOriginalIfNotSmaller) && notSmaller;
  return { keepOriginal, alreadyOptimized: keepOriginal };
}
