import { mkdirSync, writeFileSync } from "node:fs";

// One bold, checkable 2027 call: Bitcoin price threshold + a named,
// dated AI event (first AI-run fund, $1B of BTC in a single day).
// 123 characters, inside the 1–180 gate.
const LINE =
  "In 2027, Bitcoin hits $200,000 as the first AI-run fund buys $1 billion of BTC in a single day — the largest AI trade ever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
