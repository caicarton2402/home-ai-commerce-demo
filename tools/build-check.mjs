import fs from "node:fs";

const required = ["index.html", "styles.css", "data.js", "i18n.js", "store.js", "app.js", "START_DEMO.cmd", "STOP_DEMO.cmd", "tools/launch.py", "tools/stop.mjs", "assets/ATTRIBUTION.md"];
for (const file of required) {
  if (!fs.existsSync(file) || fs.statSync(file).size === 0) throw new Error(`Missing required file: ${file}`);
}
const html = fs.readFileSync("index.html", "utf8");
for (const ref of ["styles.css", "data.js", "i18n.js", "store.js", "app.js", "id=\"app\""]) {
  if (!html.includes(ref)) throw new Error(`index.html missing ${ref}`);
}
const assetPattern = /assets\/[A-Za-z0-9_./-]+\.(?:webp|png|jpe?g|avif|svg)/gi;
const referencedAssets = new Set(["data.js", "app.js"].flatMap((file) => fs.readFileSync(file, "utf8").match(assetPattern) || []));
if (referencedAssets.size < 17) throw new Error(`Expected at least 17 referenced raster assets, found ${referencedAssets.size}`);
for (const asset of referencedAssets) {
  if (/\/generated\/|\.svg$/i.test(asset)) throw new Error(`Placeholder media is still referenced: ${asset}`);
  if (!/\.(?:webp|png|jpe?g|avif)$/i.test(asset)) throw new Error(`Unsupported raster asset: ${asset}`);
  if (!fs.existsSync(asset)) throw new Error(`Referenced asset is missing: ${asset}`);
  const size = fs.statSync(asset).size;
  if (size < 10_000) throw new Error(`Raster asset is unexpectedly small: ${asset}`);
  if (size > 700 * 1024) throw new Error(`Raster asset exceeds 700 KB: ${asset}`);
}
process.stdout.write(`BUILD CHECK PASS: ${required.length} required files, ${referencedAssets.size} optimized raster assets\n`);
