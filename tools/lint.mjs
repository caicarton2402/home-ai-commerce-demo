import fs from "node:fs";
import vm from "node:vm";

const files = ["data.js", "i18n.js", "store.js", "app.js"];
let failed = false;
for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  try {
    new vm.Script(source, { filename: file });
    process.stdout.write(`PASS syntax ${file}\n`);
  } catch (error) {
    failed = true;
    process.stderr.write(`FAIL syntax ${file}: ${error.message}\n`);
  }
  if (/\bdebugger\b|console\.log\s*\(/.test(source)) {
    failed = true;
    process.stderr.write(`FAIL debug residue ${file}\n`);
  }
}
const html = fs.readFileSync("index.html", "utf8");
if (/https?:\/\//.test(html)) {
  failed = true;
  process.stderr.write("FAIL remote dependency in index.html\n");
} else process.stdout.write("PASS no remote dependency\n");
process.exitCode = failed ? 1 : 0;
