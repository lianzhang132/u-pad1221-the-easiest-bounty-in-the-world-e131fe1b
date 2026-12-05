import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The whole bounty is one word. This one was chosen for beauty,
// strangeness and power: hiraeth, a Welsh word for a deep homesickness
// for a home that never was, or that can never be again. It lands in one
// breath, needs no explanation, and no one reaches for it first.
const ENTRY = "hiraeth";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
