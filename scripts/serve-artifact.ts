import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve(process.cwd(), process.env.ARTIFACT_DIR ?? "out");
const port = Number(process.env.PORT ?? process.env.E2E_PORT ?? 3017);
const host = process.env.HOST ?? "127.0.0.1";

const MIME = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".woff2", "font/woff2"],
  [".woff", "font/woff"],
  [".map", "application/json; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"],
]);

if (!existsSync(root)) {
  console.error(`Artifact directory missing: ${root}. Run npm run build first.`);
  process.exit(1);
}

function existingFile(candidate: string): string | null {
  return existsSync(candidate) && statSync(candidate).isFile() ? candidate : null;
}

function resolveArtifactPath(urlPath: string): string | null {
  const decoded = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  const relative = path.normalize(decoded).replace(/^[/\\]+/, "");
  const resolved = path.resolve(root, relative);
  const rootWithSep = root.endsWith(path.sep) ? root : `${root}${path.sep}`;
  if (resolved !== root && !resolved.startsWith(rootWithSep)) {
    return null;
  }
  return (
    existingFile(resolved) ??
    existingFile(`${resolved}.html`) ??
    existingFile(path.join(resolved, "index.html"))
  );
}

const server = createServer((request, response) => {
  const urlPath = new URL(request.url ?? "/", `http://${host}`).pathname;
  const found = resolveArtifactPath(urlPath);
  const file = found ?? resolveArtifactPath("/404.html");
  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(found ? 200 : 404, {
    "Content-Type": MIME.get(path.extname(file)) ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}`);
});
