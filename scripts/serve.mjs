#!/usr/bin/env node
/* 澜·钧唯 CSS 库 — zero-dependency static showcase server
 * Serves site/ at / and dist/ at /dist/. Default: 0.0.0.0:8081
 */
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site");
const DIST = path.join(ROOT, "dist");
const PORT = Number(process.env.PORT || 8081);
const HOST = process.env.HOST || "0.0.0.0";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".map": "application/json; charset=utf-8"
};

function safeJoin(base, requestPath) {
  const normalized = path.normalize(requestPath).replace(/^([/\\])+/, "");
  const target = path.join(base, normalized);
  if (target !== base && !target.startsWith(base + path.sep)) return null;
  return target;
}

function resolveFile(pathname) {
  let p;
  try { p = decodeURIComponent(pathname); } catch { return null; }
  if (p === "/" || p === "") p = "/index.html";
  if (p === "/healthz" || p === "/api/health") return { health: true };
  let file;
  if (p.startsWith("/dist/")) {
    file = safeJoin(DIST, p.slice("/dist/".length));
  } else if (p.startsWith("/assets/")) {
    file = safeJoin(SITE, "assets/" + p.slice("/assets/".length));
  } else if (p === "/favicon.ico") {
    file = path.join(SITE, "assets", "favicon.svg");
  } else {
    file = safeJoin(SITE, p);
  }
  if (!file) return null;
  if (existsSync(file) && statSync(file).isDirectory()) {
    file = path.join(file, "index.html");
  }
  return { file };
}

const server = http.createServer((req, res) => {
  const started = Date.now();
  const method = req.method || "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }
  let pathname = "/";
  try { pathname = new URL(req.url || "/", "http://localhost").pathname; } catch { pathname = "/"; }
  const resolved = resolveFile(pathname);

  const baseHeaders = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "SAMEORIGIN"
  };

  if (resolved && resolved.health) {
    const body = JSON.stringify({ ok: true, service: "lanjunwei-css-showcase", port: PORT, uptime: Math.round(process.uptime()) });
    res.writeHead(200, { ...baseHeaders, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(method === "HEAD" ? undefined : body);
    return;
  }

  if (!resolved || !resolved.file || !existsSync(resolved.file) || statSync(resolved.file).isDirectory()) {
    const notFound = path.join(SITE, "404.html");
    if (existsSync(notFound)) {
      const html = createReadStream(notFound);
      const size = statSync(notFound).size;
      res.writeHead(404, { ...baseHeaders, "Content-Type": "text/html; charset=utf-8", "Content-Length": size, "Cache-Control": "no-store" });
      if (method === "HEAD") { res.end(); html.destroy(); } else html.pipe(res);
    } else {
      res.writeHead(404, { ...baseHeaders, "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 · 未找到该页面 / Not Found");
    }
    console.log(`[${new Date().toISOString()}] ${method} ${pathname} 404`);
    return;
  }

  const file = resolved.file;
  const ext = path.extname(file).toLowerCase();
  const size = statSync(file).size;
  const isAsset = ext === ".woff2" || ext === ".woff" || ext === ".ttf" || ext === ".png" || ext === ".jpg" || ext === ".svg";
  const headers = {
    ...baseHeaders,
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Content-Length": size,
    "Cache-Control": isAsset ? "public, max-age=3600" : "no-store"
  };
  res.writeHead(200, headers);
  if (method === "HEAD") { res.end(); return; }
  const stream = createReadStream(file);
  stream.on("error", () => { try { res.destroy(); } catch {} });
  stream.pipe(res);
  if (pathname !== "/healthz") {
    const ms = Date.now() - started;
    if (process.env.QUIET !== "1") console.log(`[${new Date().toISOString()}] ${method} ${pathname} 200 ${size}b ${ms}ms`);
  }
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") console.error(`Port ${PORT} is already in use.`);
  else console.error(err);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`澜·钧唯 CSS 库 showcase running at http://${HOST}:${PORT} (root: ${ROOT})`);
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 500).unref(); });
}
