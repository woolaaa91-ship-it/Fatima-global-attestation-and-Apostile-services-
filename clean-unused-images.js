#!/usr/bin/env node
/**
 * Unused Image Scanner & Cleanup Utility
 *
 * Recursively scans `/public/assets/` for all image files and searches all
 * nested files in `/src/` (plus root entry points so active metadata/manifest
 * icons are noted separately) for string references.
 *
 * Logs any image file with 0 references for manual review.
 *
 * Usage:
 *   node clean-unused-images.js            # Dry run: log 0-reference files for manual review
 *   node clean-unused-images.js --delete   # Permanently delete unreferenced image files
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.dirname(__filename);
const PUBLIC_DIR = path.join(ROOT, "public");
const ASSETS_DIR = path.join(PUBLIC_DIR, "assets");
const SRC_DIR = path.join(ROOT, "src");

const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg|avif|ico)$/i;
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".git", ".next"]);
const BINARY_EXT = /\.(png|jpe?g|webp|gif|avif|ico|woff2?|ttf|otf|eot|mp4|webm|mp3|pdf|zip|gz|br)$/i;

const isDeleteMode = process.argv.includes("--delete");

/**
 * Recursively collect files inside a directory, safely skipping ignored dirs.
 */
function walkFiles(dir, predicate) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      results.push(...walkFiles(path.join(dir, entry.name), predicate));
    } else if (entry.isFile()) {
      const fullPath = path.join(dir, entry.name);
      if (predicate(entry.name, fullPath)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Build a boundary-safe regex so e.g. `logo.png` does not falsely match `my-logo.png`,
 * while still matching `/assets/nested/logo.png`, `./logo.png`, `"logo.png"`,
 * `'assets/nested/logo.png'`, and `url(/assets/nested/logo.png)`.
 */
function buildAssetMatcher(relFromPublic, relFromAssets, baseName) {
  const candidates = new Set([
    relFromPublic,
    relFromPublic.replace(/^\//, ""),
    encodeURI(relFromPublic),
    encodeURI(relFromPublic.replace(/^\//, "")),
    relFromAssets,
    encodeURI(relFromAssets),
    baseName,
    encodeURIComponent(baseName),
  ]);

  const pattern = [...candidates]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|");

  // Preceded by start-of-string, quote, slash, whitespace, or CSS url(/equals
  // Followed by end-of-string, quote, query/hash, whitespace, or closing paren
  return new RegExp(`(?:^|["'\`\\s/(,=])(?:${pattern})(?:$|[?"'\`#\\s),])`, "g");
}

function countReferences(files, matcher) {
  let count = 0;
  for (const file of files) {
    matcher.lastIndex = 0;
    const matches = file.content.match(matcher);
    if (matches) {
      count += matches.length;
    }
  }
  return count;
}

// 1. Recursively read all image files from /public/assets/
if (!fs.existsSync(ASSETS_DIR)) {
  console.error(`[ERROR] Assets directory not found: ${ASSETS_DIR}`);
  process.exit(1);
}

const assetImages = walkFiles(ASSETS_DIR, (name) => IMAGE_EXT.test(name)).sort();

// 2. Recursively read all non-binary source files from /src/
const srcFilePaths = walkFiles(SRC_DIR, (name) => !BINARY_EXT.test(name));
const srcFiles = srcFilePaths.map((filePath) => ({
  filePath,
  content: fs.readFileSync(filePath, "utf8"),
}));

// Also inspect root entry points separately so active HTML/manifest icons are not misclassified
const entryFilePaths = [
  path.join(ROOT, "index.html"),
  path.join(ROOT, "server.ts"),
  path.join(PUBLIC_DIR, "manifest.webmanifest"),
].filter((p) => fs.existsSync(p));

const entryFiles = entryFilePaths.map((filePath) => ({
  filePath,
  content: fs.readFileSync(filePath, "utf8"),
}));

// 3. Evaluate reference counts for every image in /public/assets/
const referencedInSrc = [];
const referencedOnlyInEntry = [];
const unreferenced = [];
let unreferencedBytes = 0;

for (const imgPath of assetImages) {
  const relFromPublic = "/" + path.relative(PUBLIC_DIR, imgPath).replace(/\\/g, "/");
  const relFromAssets = path.relative(ASSETS_DIR, imgPath).replace(/\\/g, "/");
  const baseName = path.basename(imgPath);
  const matcher = buildAssetMatcher(relFromPublic, relFromAssets, baseName);

  const srcRefs = countReferences(srcFiles, matcher);
  const entryRefs = countReferences(entryFiles, matcher);
  const size = fs.statSync(imgPath).size;

  if (srcRefs > 0) {
    referencedInSrc.push({ imgPath, relFromPublic, relFromAssets, srcRefs, entryRefs, size });
  } else if (entryRefs > 0) {
    referencedOnlyInEntry.push({ imgPath, relFromPublic, relFromAssets, srcRefs, entryRefs, size });
  } else {
    unreferenced.push({ imgPath, relFromPublic, relFromAssets, srcRefs: 0, entryRefs: 0, size });
    unreferencedBytes += size;
  }
}

const unreferencedMB = (unreferencedBytes / (1024 * 1024)).toFixed(2);

console.log("=== Unused Image Audit (/public/assets/ vs /src/) ===");
console.log(`Source files scanned in /src/:          ${srcFiles.length}`);
console.log(`Root entry files checked:               ${entryFiles.length}`);
console.log(`Total images found in /public/assets/:  ${assetImages.length}`);
console.log(`Referenced in /src/:                    ${referencedInSrc.length}`);
if (referencedOnlyInEntry.length > 0) {
  console.log(`Referenced only in entry files:         ${referencedOnlyInEntry.length}`);
}
console.log(`Images with 0 references:               ${unreferenced.length} (${unreferencedMB} MB)`);

if (referencedOnlyInEntry.length > 0) {
  console.log("\n[INFO] Referenced only in index.html / server.ts / manifest (kept):");
  referencedOnlyInEntry.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item.relFromPublic} (${item.entryRefs} entry ref${item.entryRefs === 1 ? "" : "s"})`);
  });
}

if (unreferenced.length === 0) {
  console.log("\n[CLEAN] No unreferenced images found in /public/assets/.");
  process.exit(0);
}

if (!isDeleteMode) {
  console.log("\n[MANUAL REVIEW] Image files with 0 references (no files deleted):");
  unreferenced.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item.relFromPublic} (${Math.max(1, Math.round(item.size / 1024))} KB)`);
  });
  console.log("\nReview the list above before deleting, or run `node clean-unused-images.js --delete` to remove them.");
  process.exit(0);
}

let deletedCount = 0;
for (const item of unreferenced) {
  fs.unlinkSync(item.imgPath);
  deletedCount += 1;
}
console.log(`\n[DELETED] Removed ${deletedCount} unreferenced image(s) (${unreferencedMB} MB reclaimed).`);

