"use client";

import { useEffect, useState } from "react";
import { LegalNav } from "@/components/LegalNav";
import { ROUTES } from "@/lib/registry";
import type { Phase0SerializedResult } from "@/lib/phase0";
import { routeFor } from "@/lib/registry";
import type { ProbeResult } from "@/types/compression";

export function Phase0Harness() {
  const [probes, setProbes] = useState<ProbeResult[] | null>(null);
  const [result, setResult] = useState<Phase0SerializedResult | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const started = Date.now();
      while (!window.__CRUSHD_PHASE0__?.ready && Date.now() - started < 8_000) {
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      const api = window.__CRUSHD_PHASE0__;
      if (!api || cancelled) {
        return;
      }
      const next = await api.probeAll();
      if (!cancelled) {
        setProbes(next);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8">
      <header className="space-y-2">
        <LegalNav />
        <p className="text-xs uppercase tracking-[0.16em] text-product-accent">Phase 0 harness</p>
        <h1 className="font-display text-4xl font-semibold text-text">Crushd</h1>
        <p className="text-sm text-text-secondary">Compress files locally. Keep them private.</p>
        <p className="text-sm text-text-muted">
          This local harness proves the typed registry, same-origin worker, and browser
          measurements. It is not the released compressor.
        </p>
      </header>

      <section className="rounded-md bg-white/[0.03] p-4" aria-labelledby="registry-heading">
        <h2 id="registry-heading" className="font-display text-xl font-medium text-text">
          Approved registry
        </h2>
        <ul className="mt-3 space-y-1 text-sm text-text-secondary">
          {ROUTES.map((route) => (
            <li key={route.id}>{route.label}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-md bg-white/[0.03] p-4" aria-labelledby="probe-heading">
        <h2 id="probe-heading" className="font-display text-xl font-medium text-text">
          Capability probes
        </h2>
        {probes ? (
          <ul className="mt-3 space-y-1 text-sm text-text-secondary">
            {probes.map((probe) => (
              <li key={probe.routeId}>
                {probe.routeId}: {probe.ok ? `pass (${probe.elapsedMs} ms)` : probe.error?.message}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-text-muted">Running local decode/encode probes…</p>
        )}
      </section>

      <section className="rounded-md bg-[rgba(103,139,158,0.06)] p-4" aria-labelledby="local-test-heading">
        <h2 id="local-test-heading" className="font-display text-xl font-medium text-text">
          Local file probe
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          Files stay in this browser. The selected bytes are inspected and re-encoded on the
          matching same-format route.
        </p>
        <label className="mt-4 block text-sm text-text">
          Add a still JPEG, PNG, or WebP
          <input
            className="mt-2 block w-full rounded-md border border-white/10 bg-background-deep px-3 py-2 text-sm text-text file:mr-3 file:rounded-md file:border-0 file:bg-brand file:px-3 file:py-1.5 file:text-sm file:text-background"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={async (event) => {
              const file = event.target.files?.[0];
              const api = window.__CRUSHD_PHASE0__;
              if (!file || !api) {
                return;
              }
              setBusy(true);
              try {
                const bytes = new Uint8Array(await file.arrayBuffer());
                const inspected = api.inspect(bytes, { mime: file.type, filename: file.name });
                if (!inspected.ok) {
                  setResult({ ok: false, code: inspected.error.code, message: inspected.error.message });
                  return;
                }
                const next = await api.compressSerialized({
                  routeId: routeFor(inspected.format).id,
                  bytes,
                  mime: file.type || undefined,
                  filename: file.name,
                  useWorker: true,
                });
                setResult(next);
              } finally {
                setBusy(false);
              }
            }}
          />
        </label>
        {result ? (
          <p className="mt-3 text-sm text-text-secondary" role="status">
            {result.ok
              ? `${result.routeId}: ${result.inputByteLength} → ${result.byteLength} bytes, ${result.mime}${result.alreadyOptimized ? " (already optimized)" : ""}`
              : result.message}
          </p>
        ) : null}
      </section>
    </main>
  );
}
