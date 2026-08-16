import Link from "next/link";

export function LegalNav() {
  return (
    <p className="text-sm text-text-secondary">
      <Link href="/" className="rounded-sm text-brand-light underline underline-offset-2">
        Crushd
      </Link>
      {" · "}
      <Link href="/privacy" className="rounded-sm text-brand-light underline underline-offset-2">
        Privacy
      </Link>
      {" · "}
      <Link href="/terms" className="rounded-sm text-brand-light underline underline-offset-2">
        Terms
      </Link>
    </p>
  );
}
