// 2 AM fridge excuse, 13 words under the 15-word task cap: the
// fridge speaks in inventory logs, and the missing emergency
// dumplings were eaten Tuesday and logged as meal prep.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Inventory: you ate the emergency dumplings Tuesday and logged it as meal prep.";
if (line.length > 100) throw new Error("over the 100-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/100)`);
