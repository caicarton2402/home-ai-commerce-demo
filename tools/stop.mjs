import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const statePath = path.join(root, "tmp", "server.json");
let state;
try { state = JSON.parse(fs.readFileSync(statePath, "utf8")); }
catch (_error) {
  process.stdout.write("STOPPED: no active demo server state\n");
  process.exit(0);
}

try {
  process.kill(Number(state.pid), "SIGTERM");
} catch (_error) {
  try { fs.unlinkSync(statePath); } catch (_removeError) { /* already removed */ }
  process.stdout.write("STOPPED: stale server state removed\n");
  process.exit(0);
}

const deadline = Date.now() + 5000;
while (Date.now() < deadline) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  try {
    process.kill(Number(state.pid), 0);
  } catch (_error) {
    try { fs.unlinkSync(statePath); } catch (_removeError) { /* already removed */ }
    process.stdout.write(`STOPPED: ${state.url}\n`);
    process.exit(0);
  }
}
throw new Error(`Server process ${state.pid} did not stop`);
