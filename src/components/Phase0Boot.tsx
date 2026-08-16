"use client";

import { useEffect } from "react";
import type { Phase0Api } from "@/lib/phase0";

export function Phase0Boot() {
  useEffect(() => {
    if (!window.__CRUSHD_E2E__) {
      return;
    }
    let active = true;
    let api: Phase0Api | undefined;
    void import("@/lib/phase0").then(({ createPhase0Api }) => {
      if (!active) {
        return;
      }
      api = createPhase0Api();
      window.__CRUSHD_PHASE0__ = api;
      void api.preloadWorker().catch(() => {
        // E2E probes still run on the main thread if the worker cannot start.
      });
    });
    return () => {
      active = false;
      api?.revokeAll();
      api?.terminateWorker();
      delete window.__CRUSHD_PHASE0__;
    };
  }, []);
  return null;
}
