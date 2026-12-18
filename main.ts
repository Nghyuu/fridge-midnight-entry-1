import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "At midnight I opened the fridge for water, apologized to the mustard for waking it, and left holding one pickle spear like I'd been named its emergency contact.";

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Output permissions are best-effort; the file itself is the entry.
}
