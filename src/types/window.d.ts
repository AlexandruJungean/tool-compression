import type { Phase0Api } from "@/lib/phase0";

declare global {
  interface Window {
    __CRUSHD_E2E__?: boolean;
    __CRUSHD_PHASE0__?: Phase0Api;
  }
}

export {};
