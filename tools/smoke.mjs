import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const server = http.createServer((req, res) => {
  if (req.url === "/api/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  const pathname = req.url === "/" ? "/index.html" : req.url;
  const file = path.resolve(root, `.${pathname}`);
  if (!file.startsWith(root) || !fs.existsSync(file)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200);
  fs.createReadStream(file).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
try {
  const assetPattern = /assets\/[A-Za-z0-9_./-]+\.(?:webp|png|jpe?g|avif|svg)/gi;
  const assetUrls = [...new Set(["data.js", "app.js"].flatMap((name) => fs.readFileSync(path.join(root, name), "utf8").match(assetPattern) || []))].map((name) => `/${name}`);
  if (assetUrls.some((url) => /\/generated\/|\.svg$/i.test(url))) throw new Error("Placeholder SVG media is still referenced");
  for (const url of ["/api/health", "/", "/styles.css", "/data.js", "/i18n.js", "/store.js", "/app.js", ...assetUrls]) {
    const response = await fetch(`http://127.0.0.1:${port}${url}`);
    if (!response.ok) throw new Error(`${url} returned ${response.status}`);
    await response.arrayBuffer();
    process.stdout.write(`PASS ${url}\n`);
  }
  process.stdout.write(`HTTP SMOKE PASS: ${assetUrls.length} raster assets\n`);
} finally {
  await new Promise((resolve) => server.close(resolve));
}
