#!/usr/bin/env node
/* 澜·钧唯 CSS 库 — static integrity check (zero dependencies).
 * Verifies: required deliverables, local href/src references, fragments, CSS url() assets,
 * data-copy targets, and no obvious placeholder text.
 * Usage: node scripts/check.mjs
 */
import { readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site");
const DIST = path.join(ROOT, "dist");
const PAGES = ["index.html", "components.html", "patterns.html", "playground.html", "404.html"];
const errors = [];
const warnings = [];

function read(p) { return readFileSync(p, "utf8"); }
function fileFor(urlPath) {
  if (urlPath === "/" || urlPath === "") return path.join(SITE, "index.html");
  if (urlPath.startsWith("/dist/")) return path.join(DIST, urlPath.slice("/dist/".length));
  if (urlPath.startsWith("/assets/")) return path.join(SITE, urlPath.slice(1));
  return path.join(SITE, urlPath.replace(/^\/+/, ""));
}
function idsOf(html) {
  const ids = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
  return ids;
}

// 1. required deliverables
const required = [
  "dist/lanjun.css", "dist/lanjun.js", "dist/build.json",
  "site/index.html", "site/components.html", "site/patterns.html", "site/playground.html", "site/404.html",
  "site/assets/css/site.css", "site/assets/css/showcase.css", "site/assets/css/components.css",
  "site/assets/css/patterns.css", "site/assets/css/playground.css",
  "site/assets/js/site.js", "site/assets/js/showcase.js", "site/assets/js/components.js",
  "site/assets/js/patterns.js", "site/assets/js/playground.js",
  "site/assets/icons.svg", "site/assets/favicon.svg",
  "site/assets/fonts/noto-serif-sc-subset.woff2", "site/assets/fonts/noto-sans-sc-subset.woff2",
  "site/assets/fonts/cormorant-garamond-latin.woff2", "site/assets/fonts/manrope-latin.woff2"
];
for (const rel of required) { if (!existsSync(path.join(ROOT, rel))) errors.push("missing required file: " + rel); }

// 2. page references
const pageHtml = {};
for (const page of PAGES) {
  const p = path.join(SITE, page);
  if (!existsSync(p)) continue;
  const html = read(p);
  pageHtml[page] = html;
  const ids = idsOf(html);
  const stripped = html.replace(/<pre[\s\S]*?<\/pre>/g, "").replace(/<code[\s\S]*?<\/code>/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  for (const m of stripped.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = m[1];
    if (!raw.startsWith("/")) continue;
    if (raw.startsWith("//")) continue;
    const [urlPath, frag] = raw.split("#");
    const clean = urlPath.split("?")[0];
    const target = fileFor(clean);
    if (!existsSync(target)) { errors.push(`${page}: broken link → ${raw}`); continue; }
    if (frag && target.endsWith(".html")) {
      const targetPage = path.basename(target);
      const targetHtml = pageHtml[targetPage] || read(target);
      if (!idsOf(targetHtml).has(frag)) errors.push(`${page}: missing fragment → ${raw}`);
    }
  }
  for (const m of stripped.matchAll(/data-copy-target="#([^"]+)"/g)) {
    if (!ids.has(m[1])) errors.push(`${page}: data-copy-target missing → #${m[1]}`);
  }
  for (const m of stripped.matchAll(/data-lj-open="([^"]+)"/g)) {
    if (!ids.has(m[1])) errors.push(`${page}: data-lj-open missing → ${m[1]}`);
  }
  // placeholders
  for (const word of ["lorem ipsum", "TODO", "FIXME", "placeholder text", "undefined", "NaN"]) {
    if (stripped.toLowerCase().includes(word.toLowerCase())) warnings.push(`${page}: contains "${word}"`);
  }
}

// 3. CSS url() references
const cssFiles = ["site/assets/css/site.css", "site/assets/css/showcase.css", "site/assets/css/components.css", "site/assets/css/patterns.css", "site/assets/css/playground.css"];
for (const rel of cssFiles) {
  const p = path.join(ROOT, rel);
  if (!existsSync(p)) continue;
  const css = read(p);
  for (const m of css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) {
    const clean = m[1].split("?")[0].split("#")[0];
    const target = fileFor(clean);
    if (!existsSync(target)) errors.push(`${rel}: missing asset → ${m[1]}`);
  }
}

// 4. build manifest & dist size sanity
const manifestPath = path.join(DIST, "build.json");
if (existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(read(manifestPath));
    if (manifest.missing && manifest.missing.length) warnings.push("build missing modules: " + manifest.missing.join(", "));
    if (!existsSync(path.join(DIST, "lanjun.css")) || statSync(path.join(DIST, "lanjun.css")).size < 50000) warnings.push("dist/lanjun.css looks unusually small");
  } catch (e) { errors.push("dist/build.json is not valid JSON"); }
}

// 5. shared shell & required anchors
const shared = ["site-header", "site-footer", "site-mobile-nav", "data-theme-toggle", "site.js"];
for (const page of ["index.html", "components.html", "patterns.html", "playground.html"]) {
  if (!pageHtml[page]) continue;
  for (const token of shared) if (!pageHtml[page].includes(token)) errors.push(`${page}: shared shell missing "${token}"`);
  if (!pageHtml[page].includes("/assets/css/site.css")) errors.push(`${page}: missing site.css`);
  if (!pageHtml[page].includes("/dist/lanjun.css")) errors.push(`${page}: missing dist/lanjun.css`);
}

console.log(`checked ${PAGES.length} pages, ${cssFiles.length} stylesheets`);
if (warnings.length) { console.log("\nWarnings:"); for (const w of warnings) console.log("  ! " + w); }
if (errors.length) { console.error("\nErrors:"); for (const e of errors) console.error("  ✗ " + e); console.error(`\n${errors.length} error(s) found.`); process.exit(1); }
console.log("\n✓ all static checks passed");
