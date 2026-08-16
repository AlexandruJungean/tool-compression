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
 * Smart-mode defaults stay unset until those results are recorded.
 */
export const ENCODER_CANDIDATES = [0.7, 0.8, 0.85, 0.92] as const;

/**
 * Proposed Smart defaults from Phase 0 quality samples on Chromium 151
 * and Firefox 153. JPEG 0.8 is the first quality where mean channel error
 * drops below 0.21 without the Firefox 0.92 size jump. WebP 0.85 was the
 * smallest valid output in both browsers. PNG has no canvas quality knob;
 * Smart mode re-encodes and keeps the original when the candidate is not
 * smaller. These values are proposed, not approved for Phase 1 shipping.
 */
export const PROPOSED_SMART_DEFAULTS: {
  jpegQuality: number;
  webpQuality: number;
  pngStrategy: "reencode-or-keep";
} = {
  jpegQuality: 0.8,
  webpQuality: 0.85,
  pngStrategy: "reencode-or-keep",
};

export function chooseSmartOutput(
  inputByteLength: number,
  candidateByteLength: number,
): "candidate" | "original" {
  return candidateByteLength > 0 && candidateByteLength < inputByteLength
    ? "candidate"
    : "original";
}
