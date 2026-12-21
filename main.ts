import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const generatorPath = fileURLToPath(new URL("./generator.js", import.meta.url));
const { generateEntry } = require(generatorPath) as {
  generateEntry: () => string;
};

const entry = generateEntry();

if (typeof entry !== "string" || entry.length < 1 || entry.length > 200) {
  throw new Error(
    `Entry must be 1-200 characters, got ${entry?.length ?? 0}.`,
  );
}

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

// Reject stray leading/trailing whitespace so the file content is exact.
if (entry !== entry.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
