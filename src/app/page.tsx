import type { Metadata } from "next";
import { Phase0Harness } from "@/features/harness/Phase0Harness";

export const metadata: Metadata = {
  title: "Phase 0 measurement harness",
  description: "Local Crushd harness for registry, capability, and privacy proofs.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <Phase0Harness />;
}
