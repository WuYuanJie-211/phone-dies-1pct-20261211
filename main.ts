import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My 1% goodbye text to Mom died right after the comma at 11:47 PM, so she spent six hours reading half a love note like a ransom demand.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry gate failed: ${line.length} characters`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
chmodSync(outputPath, 0o644);

if (readFileSync(outputPath, "utf8") !== line) {
  throw new Error("output read-back mismatch");
}
if ((statSync(outputPath).mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
