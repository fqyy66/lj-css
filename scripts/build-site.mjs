#!/usr/bin/env node
/* 澜·钧唯 CSS 库 — build the showcase into public/ for static hosting (zero dependencies).
 * Copies site/ pages + assets into public/, and dist/ into public/dist/.
 * Docs-only files (site/README.md, site/screenshots/) stay out of the deployable bundle.
 * Usage: node scripts/build-site.mjs
 */
import { cp, rm, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site");
const DIST = path.join(ROOT, "dist");
const OUT = path.join(ROOT, "public");

if (!existsSync(path.join(DIST, "lanjun.css"))) {
  console.error("dist/lanjun.css not found — run `node scripts/build.mjs` first.");
  process.exit(1);
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// site/ pages + assets -> public/ (docs-only showcase files stay out of the deployable bundle)
await cp(SITE, OUT, {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(SITE, src).split(path.sep).join("/");
    return rel !== "README.md" && rel !== "screenshots" && !rel.startsWith("screenshots/");
  },
});

// the pages reference /dist/... with root-absolute URLs
await cp(DIST, path.join(OUT, "dist"), { recursive: true });

console.log("built public/  (site + dist)");
console.log("deploy this folder to a static host; preview locally: python3 -m http.server 8080 -d public");
