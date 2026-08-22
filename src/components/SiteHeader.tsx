/* Document navigation only: Next <Link> prefetches over connect-src. */
/* eslint-disable @next/next/no-html-link-for-pages -- keep tool routes fetch-light */
/* eslint-disable @next/next/no-img-element -- next/image optimization would fetch */
import { PRODUCT_NAME } from "@/lib/env";
import { LEGAL } from "@/lib/legal";

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-background-deep">
      <div className="page-shell grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center py-5 md:py-6">
        <a
          href={LEGAL.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-self-start"
          title="Alexandru Jungean"
        >
          <img
            src="/logo.webp"
            srcSet="/logo-500.webp 500w, /logo.webp 3210w"
            sizes="(max-width: 767px) 128px, 160px"
            width={3210}
            height={600}
            alt="Alexandru Jungean"
            className="block h-auto w-32 max-w-full object-contain md:w-40"
          />
        </a>
        <a
          href="/"
          className="justify-self-center px-2 text-center font-display text-xl font-medium leading-none sm:text-2xl md:text-3xl"
        >
          {PRODUCT_NAME}
        </a>
        <a
          href={LEGAL.toolsIndexUrl}
          className="justify-self-end text-sm leading-none text-text-muted transition-colors hover:text-text"
        >
          Other tools
        </a>
      </div>
    </header>
  );
}
