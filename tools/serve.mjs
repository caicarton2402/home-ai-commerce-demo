import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const requestedPort = Number(process.env.HOMEAI_PORT || 4173);
const types = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"]
]);

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const candidate = path.resolve(root, `.${decoded === "/" ? "/index.html" : decoded}`);
  return candidate.startsWith(root) ? candidate : null;
}

function start(port) {
  const server = http.createServer((req, res) => {
    if (req.url === "/api/health") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      res.end(JSON.stringify({ ok: true, app: "home-ai-commerce-demo", version: "1.0.0" }));
      return;
    }
    const file = safePath(req.url || "/");
    if (!file || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, {
      "content-type": types.get(path.extname(file).toLowerCase()) || "application/octet-stream",
      "cache-control": "no-cache"
    });
    fs.createReadStream(file).pipe(res);
  });
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE" && port < requestedPort + 20) start(port + 1);
    else throw error;
  });
  server.listen(port, "127.0.0.1", () => {
    const url = `http://127.0.0.1:${port}/`;
    fs.mkdirSync(path.join(root, "tmp"), { recursive: true });
    fs.writeFileSync(path.join(root, "tmp", "server.json"), JSON.stringify({ pid: process.pid, port, url, startedAt: new Date().toISOString() }, null, 2));
    process.stdout.write(`HOME AI DEMO: ${url}\n`);
    if (args.has("--open")) {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    }
  });
  const close = () => server.close(() => {
    try { fs.unlinkSync(path.join(root, "tmp", "server.json")); } catch (_error) { /* already removed */ }
    process.exit(0);
  });
  process.on("SIGINT", close);
  process.on("SIGTERM", close);
}

start(requestedPort);
