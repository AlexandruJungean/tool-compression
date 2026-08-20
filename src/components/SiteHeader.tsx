/* Document navigation only: Next <Link> prefetches over connect-src. */
/* eslint-disable @next/next/no-html-link-for-pages -- keep tool routes fetch-light */
/* eslint-disable @next/next/no-img-element -- next/image optimization would fetch */
export function SiteHeader() {
  return (
    <header className="border-b border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <a href="/" className="flex items-center" title="File Compression">
          <img
            src="/logo.webp"
            srcSet="/logo-500.webp 500w, /logo.webp 3210w"
            sizes="193px"
            width={3210}
            height={600}
            alt="File Compression"
            className="block h-8 w-auto max-h-8 object-contain object-left sm:h-9 sm:max-h-9"
          />
        </a>
        <nav aria-label="Primary" className="flex gap-4 text-sm text-text-secondary">
          <a className="transition-colors hover:text-text" href="/privacy">
            Privacy
          </a>
          <a className="transition-colors hover:text-text" href="/terms">
            Terms
          </a>
          <a className="transition-colors hover:text-text" href="/legal">
            Legal
          </a>
        </nav>
      </div>
    </header>
  );
}
