const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const match = sw.match(/const CACHE\s*=\s*[\"']([^\"']+)[\"']/);
assert.ok(match, "service worker cache name is declared");
assert.equal(match[1], "aquacalc-pro-v4.1.1", "cache name must match release version");
const assets = [...sw.matchAll(/\"(\.\/[^\"]+)\"/g)].map(m => m[1]);
assert.ok(assets.includes("./index.html"));
assert.ok(assets.includes("./app.js"));
assert.ok(assets.includes("./calculators.js"));
for (const asset of assets) {
  const target = path.resolve(root, asset.replace(/^\.\//, ""));
  assert.ok(target.startsWith(root + path.sep), `precache path stays inside app: ${asset}`);
  assert.ok(fs.existsSync(target), `precache asset exists: ${asset}`);
}
assert.match(read("index.html"), /AQUAPURE SOLUTIONS · V4\.1\.1/);
assert.match(read("app.js"), /AquaCalc Pro V4\.1\.1/);
console.log(`PWA release checks passed: cache ${match[1]}, ${assets.length} precache assets present.`);
