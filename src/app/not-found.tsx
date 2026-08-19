export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 px-4 py-16">
      <h1 className="font-display text-4xl font-semibold text-text">Page not found</h1>
      <p className="text-sm text-text-secondary">
        File Compression compresses still JPEG, PNG, and WebP in this browser. This address is not a
        published page.
      </p>
    </main>
  );
}
