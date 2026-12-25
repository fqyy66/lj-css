#!/usr/bin/env node
/* 澜·钧唯 CSS 库 — build script (zero dependencies)
 * Concatenates src modules into dist/lanjun.css, copies runtime to dist/lanjun.js.
 * Usage: node scripts/build.mjs
 */
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const DIST = path.join(ROOT, "dist");
const MODULES = ["tokens.css", "base.css", "layout.css", "components.css", "utilities.css"];
const pkg = JSON.parse(await readFile(path.join(ROOT, "package.json"), "utf8").catch(() => "{}"));
const version = pkg.version || "1.0.0";
const date = new Date().toISOString().slice(0, 10);

await mkdir(DIST, { recursive: true });
const parts = [];
const missing = [];
for (const file of MODULES) {
  const full = path.join(SRC, file);
  if (!existsSync(full)) { missing.push(file); continue; }
  const css = await readFile(full, "utf8");
  parts.push("/* ===== src/" + file + " ===== */\n" + css.trim() + "\n");
}
if (!parts.length) {
  console.error("No source modules found in src/.");
  process.exit(1);
}
const banner = [
  "/*!",
  " * 澜·钧唯 CSS 库 — LANJUNWEI CSS · TIDAL " + version,
  " * 以澜为势，以钧为衡，以度为尺。 / Fluid in motion. Weight in balance. One measure for every dimension.",
  " * CSS component library · zero dependency · 一尺 4px · 四度可调",
  " * Built " + date + " · Apache-2.0 · https://github.com/fqyy66/lj-css",
  " */",
  ""
].join("\n");
const css = '@charset "UTF-8";\n' + banner + parts.join("\n");
await writeFile(path.join(DIST, "lanjun.css"), css, "utf8");

// runtime
if (existsSync(path.join(SRC, "lanjun.js"))) {
  const js = await readFile(path.join(SRC, "lanjun.js"), "utf8");
  await writeFile(path.join(DIST, "lanjun.js"), js, "utf8");
} else {
  missing.push("lanjun.js");
}

// small build manifest for the showcase footer / docs
const manifest = { name: "lanjunwei-css", version, builtAt: new Date().toISOString(), cssBytes: Buffer.byteLength(css), missing };
await writeFile(path.join(DIST, "build.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

const cssStat = await stat(path.join(DIST, "lanjun.css"));
const kb = (cssStat.size / 1024).toFixed(1);
console.log("built dist/lanjun.css  " + kb + " KB  (" + parts.length + " modules)");
if (missing.length) console.warn("missing modules: " + missing.join(", "));
