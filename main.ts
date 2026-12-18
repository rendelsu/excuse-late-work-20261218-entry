import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "ExcuseMe turns being late into a one-tap message your boss might actually believe.",
  "Pick your disaster—traffic, a dead alarm, or a locked bathroom—set how late you are, choose a professional or funny tone, and get a polished, send-ready excuse in seconds.",
  "• Believability score before you send",
  "• Calm follow-up if they reply",
  "• Alibi history: never repeat an excuse to the same boss",
  "• Save favorites; send to Slack or email in one tap",
  "Download ExcuseMe and arrive late like you planned it.",
].join("\n");

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry + "\n", "utf8");
chmodSync(outFile, 0o644);
