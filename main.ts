import { mkdirSync, writeFileSync } from "node:fs";

// One line, fridge voice: exact ledger (214 selfies, ice tray),
// compensation already enacted, irreversible relationship consequence,
// final word "marriage" closes the case. Deterministic, no newline.
const line =
  "You hid your wedding ring in my ice tray before 214 gym selfies, so I froze it into your wife's lemonade and let her find the marriage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
