"use client";

import { useEffect } from "react";
import { createPhase0Api } from "@/lib/phase0";

export function Phase0Boot() {
  useEffect(() => {
    const api = createPhase0Api();
    window.__CRUSHD_PHASE0__ = api;
    void api.preloadWorker().catch(() => {
      // Main-thread compression remains available if the worker cannot start.
    });
    return () => {
      api.revokeAll();
      api.terminateWorker();
      delete window.__CRUSHD_PHASE0__;
    };
  }, []);
  return null;
}
