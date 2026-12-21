import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "The alarm went off at 6:30, I woke up, apologized, and we agreed on 8:15 instead.";
const line = `${excuse}\n`;
const prepared = join(process.cwd(), ".worker-contract-output");
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR,
  existsSync(prepared) ? prepared : undefined,
  "/output",
];

let lastError: Error | null = null;
for (const dir of candidates) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line, "utf8");
    lastError = null;
    break;
  } catch (error) {
    lastError = error as Error;
  }
}
if (lastError) throw lastError;
console.log(excuse);