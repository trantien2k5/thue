/**
 * Stamps a single version query string (?v=...) on all local CSS/JS links in index.html.
 * Usage:
 *   node scripts/bump-version.js           # uses UTC timestamp YYYYMMDDHHmmss
 *   node scripts/bump-version.js custom-1  # uses explicit version string
 */
"use strict";

const fs = require("fs");
const path = require("path");

const INDEX_PATH = path.resolve(__dirname, "..", "index.html");

function makeStamp() {
  const d = new Date();
  const p = n => String(n).padStart(2, "0");
  return (
    String(d.getUTCFullYear()) +
    p(d.getUTCMonth() + 1) +
    p(d.getUTCDate()) +
    p(d.getUTCHours()) +
    p(d.getUTCMinutes()) +
    p(d.getUTCSeconds())
  );
}

const version = (process.argv[2] || makeStamp()).replace(/[^a-zA-Z0-9._-]/g, "");
if (!version) {
  console.error("Invalid version string.");
  process.exit(1);
}

const html = fs.readFileSync(INDEX_PATH, "utf8");
let count = 0;

// Only touch local asset paths under assets/ and data/ (never external URLs or data: URIs)
const updated = html.replace(
  /\b(href|src)="((?:assets|data)\/[^"?#]+)(?:\?[^"#]*)?"/g,
  (_, attr, assetPath) => {
    count += 1;
    return `${attr}="${assetPath}?v=${version}"`;
  }
);

if (count === 0) {
  console.error("No local asset links found in index.html.");
  process.exit(1);
}

if (updated !== html) {
  fs.writeFileSync(INDEX_PATH, updated, "utf8");
}

console.log(`Stamped ${count} asset links in index.html with ?v=${version}`);
