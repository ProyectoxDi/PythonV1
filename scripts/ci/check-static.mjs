import { readdirSync, existsSync } from "node:fs";
import { resolve, relative, extname } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const sourceRoots = ["js", "experiments"];
const jsFiles = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      // Third-party vendored bundles are validated upstream and are not project source.
      if (entry.name === "vendor" || entry.name === "node_modules" || entry.name === ".git") continue;
      walk(fullPath);
    } else if (entry.isFile() && extname(entry.name) === ".js") {
      jsFiles.push(fullPath);
    }
  }
}

for (const sourceRoot of sourceRoots) {
  const fullPath = resolve(root, sourceRoot);
  if (existsSync(fullPath)) walk(fullPath);
}

let failed = false;
for (const file of jsFiles.sort()) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    failed = true;
    process.stderr.write("[FAIL] " + relative(root, file) + "\n");
    if (result.stderr) process.stderr.write(result.stderr);
  }
}
if (!failed) process.stdout.write("[PASS] Sintaxis JavaScript: " + jsFiles.length + " archivos\n");

// Verify that every local script/style reference in the application entry point exists.
const htmlPath = resolve(root, "index.html");
const html = await (await import("node:fs/promises")).readFile(htmlPath, "utf8");
const references = [...html.matchAll(/\b(?:src|href)\s*=\s*["']([^"'#]+)["']/gi)]
  .map((match) => match[1])
  .filter((value) => !value.startsWith("//") && !value.includes("://") && !value.startsWith("data:"));

for (const reference of references) {
  const localPath = resolve(root, decodeURIComponent(reference.split(/[?#]/, 1)[0]));
  if (!existsSync(localPath)) {
    failed = true;
    process.stderr.write("[FAIL] Referencia local inexistente en index.html: " + reference + "\n");
  }
}
if (!failed) process.stdout.write("[PASS] Referencias locales de index.html: " + references.length + "\n");

if (failed) process.exit(1);
