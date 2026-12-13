import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const line =
  "3 a.m. I lit him eating cold lasagna, mumbling 'just evening the edges'; he'll blame his brother at breakfast. Four nights now, and the edges keep moving in.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error("entry must be 1 to 160 characters, got " + line.length);
}
for (const ch of line) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("entry contains a control character");
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const targetDir = isAbsolute(outDir) ? outDir : join(botDir, outDir);

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), line, "utf8");
console.log("wrote entry.txt chars=" + line.length);
