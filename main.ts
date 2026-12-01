import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Gemini: this week you will call it a quick fix in standup, deploy with pride, then meet your own code again during the rollback you swore was impossible.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
