/**
 * HTTP-only availability checks. Loads no script and sends no file-linked data.
 */
const BASE = (process.env.BASE_URL ?? "http://127.0.0.1:3017").replace(/\/$/, "");

const ROUTES = ["/", "/privacy", "/terms", "/cookies", "/legal", "/accessibility"];

const REQUIRED_HEADERS = [
  "x-content-type-options",
  "referrer-policy",
  "x-frame-options",
  "permissions-policy",
  "content-security-policy",
];

async function get(pathname) {
  const response = await fetch(`${BASE}${pathname}`, {
    redirect: "manual",
    headers: { Accept: "text/html,application/xml,text/plain,*/*" },
  });
  const body = await response.text();
  return { response, body };
}

function fail(message) {
  console.error(`SMOKE FAIL: ${message}`);
  process.exitCode = 1;
}

for (const path of ROUTES) {
  const { response, body } = await get(path);
  if (response.status !== 200) {
    fail(`${path} returned ${response.status}`);
    continue;
  }
  for (const header of REQUIRED_HEADERS) {
    if (!response.headers.get(header)) {
      fail(`${path} missing ${header}`);
    }
  }
  const csp = response.headers.get("content-security-policy") ?? "";
  if (!csp.includes("default-src 'self'") || !csp.includes("connect-src 'self'")) {
    fail(`${path} CSP is not same-origin`);
  }
  if (/google-analytics|hotjar|sentry|segment/i.test(csp)) {
    fail(`${path} CSP mentions a third-party collector`);
  }
  if (!body.includes("Developed by") || !body.includes("Alexandru Jungean")) {
    fail(`${path} missing footer text`);
  }
  if (!body.includes("https://alexjungean.com")) {
    fail(`${path} missing footer URL`);
  }
  if (/noindex/i.test(body)) {
    fail(`${path} is noindex after indexing was authorized`);
  }
}

const missing = await get("/missing-page");
if (missing.response.status !== 404) {
  fail(`/missing-page returned ${missing.response.status}, expected 404`);
}

const sitemap = await get("/sitemap.xml");
if (sitemap.response.status !== 200) {
  fail(`/sitemap.xml returned ${sitemap.response.status}`);
} else {
  for (const path of ROUTES) {
    const loc = path === "/" ? "https://compress.alexjungean.com</loc>" : `https://compress.alexjungean.com${path}</loc>`;
    if (!sitemap.body.includes(loc)) {
      fail(`sitemap missing ${path}`);
    }
  }
}

const robots = await get("/robots.txt");
if (robots.response.status !== 200 || !robots.body.includes("sitemap.xml") || !/Allow:\s*\//.test(robots.body)) {
  fail("robots.txt missing Allow or sitemap");
}

const llms = await get("/llms.txt");
if (llms.response.status !== 200 || !llms.body.includes("File Compression")) {
  fail("/llms.txt missing or incomplete");
}

for (const path of ["/favicon.ico", "/favicon.png", "/apple-touch-icon.png", "/logo.webp", "/og.png"]) {
  const asset = await get(path);
  if (asset.response.status !== 200) {
    fail(`${path} returned ${asset.response.status}`);
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
}
console.log(`SMOKE PASS against ${BASE}`);
