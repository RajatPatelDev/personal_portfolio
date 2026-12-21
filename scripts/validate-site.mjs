#!/usr/bin/env node
/**
 * Static portfolio integrity checks.
 * Runs in CI and locally without installing dependencies.
 */
import { readFile, access } from "node:fs/promises";
import { resolve, dirname, extname, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = resolve(root, "index.html");
const errors = [];
const checks = [];

const fail = (message) => errors.push(message);
const pass = (message) => checks.push(message);
const exists = async (path) => access(path).then(() => true).catch(() => false);

const html = await readFile(htmlPath, "utf8");
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail(`Duplicate HTML IDs: ${[...new Set(duplicates)].join(", ")}`);
else pass(`HTML IDs are unique (${ids.length} IDs)`);

const idSet = new Set(ids);
const fragments = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]).filter(Boolean);
const missingFragments = [...new Set(fragments.filter((id) => !idSet.has(id)))];
if (missingFragments.length) fail(`Missing fragment targets: ${missingFragments.join(", ")}`);
else pass(`Local fragment links resolve (${fragments.length} links)`);

const localRefs = [
  ...[...html.matchAll(/\b(?:src|href)=["']([^"'#][^"']*)["']/g)].map((match) => match[1]),
];
const localPaths = localRefs.filter((value) => !/^(?:[a-z]+:)?\/\//i.test(value) && !/^(?:mailto:|tel:|data:|javascript:)/i.test(value));
for (const ref of localPaths) {
  const clean = decodeURIComponent(ref.split(/[?#]/, 1)[0]);
  if (!clean || clean.startsWith("#")) continue;
  const target = resolve(root, clean.startsWith("/") ? clean.slice(1) : clean);
  if (!target.startsWith(root + sep) && target !== root) fail(`Local reference escapes repository: ${ref}`);
  else if (!(await exists(target))) fail(`Missing local HTML asset: ${ref}`);
}
if (!errors.some((item) => item.startsWith("Missing local HTML asset") || item.startsWith("Local reference escapes"))) pass(`Local HTML assets resolve (${localPaths.length} references)`);

const cssFiles = [...html.matchAll(/<link\b[^>]*href=["']([^"']+\.css)["'][^>]*>/gi)].map((match) => match[1]);
const cssEntry = resolve(root, "assets/css/main.css");
const css = await readFile(cssEntry, "utf8");
for (const match of css.matchAll(/@import\s+(?:url\()?["']([^"']+)["']\)?\s*;/g)) cssFiles.push(`assets/css/${match[1].replace(/^\.\//, "")}`);
for (const ref of [...new Set(cssFiles)]) {
  if (/^(?:[a-z]+:)?\/\//i.test(ref)) continue;
  const target = resolve(root, ref);
  if (!(await exists(target))) fail(`Missing CSS file: ${ref}`);
}
if (!errors.some((item) => item.startsWith("Missing CSS file"))) pass("CSS entry imports resolve");

const moduleFiles = [...html.matchAll(/<script\b[^>]*src=["']([^"']+\.js)["'][^>]*>/gi)].map((match) => match[1]);
for (const entry of moduleFiles) {
  const entryPath = resolve(root, entry);
  if (!(await exists(entryPath))) { fail(`Missing JavaScript entry: ${entry}`); continue; }
  const source = await readFile(entryPath, "utf8");
  for (const match of source.matchAll(/\bfrom\s*["'](\.[^"']+)["']|\bimport\s*["'](\.[^"']+)["']/g)) {
    const specifier = match[1] || match[2];
    const cleanSpecifier = specifier.split(/[?#]/, 1)[0];
    const target = resolve(dirname(entryPath), normalize(cleanSpecifier));
    if (!(await exists(target))) fail(`Missing JS import: ${entry} -> ${specifier}`);
  }
}
if (!errors.some((item) => item.startsWith("Missing JavaScript") || item.startsWith("Missing JS import"))) pass("JavaScript module imports resolve");

const unsafeLinks = [...html.matchAll(/<a\b([^>]*\btarget=["']_blank["'][^>]*)>/gi)]
  .filter((match) => !/\brel=["'][^"']*\bnoopener\b[^"']*["']/i.test(match[1]));
if (unsafeLinks.length) fail(`External new-tab links missing rel=noopener: ${unsafeLinks.length}`);
else pass("New-tab links include rel=noopener");

for (const item of checks) console.log(`PASS  ${item}`);
for (const item of errors) console.error(`FAIL  ${item}`);
console.log(`\nStatic validation: ${checks.length} passed, ${errors.length} failed.`);
if (errors.length) process.exitCode = 1;
