import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The whole bounty is one word. Revised pick: sonder, the sudden
// realisation that every stranger passing you has a life as vivid and
// tangled as your own. It lands in one breath, needs no explanation,
// and says more about being human than any longer word could.
const ENTRY = "sonder";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
