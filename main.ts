// The fridge answers like an auditor, not an appliance: a
// timestamped log entry proving the emergency stash is gone
// because past-you reclassified a snack as meal prep.
import { mkdirSync, writeFileSync } from "node:fs";

const maxChars = 100;
const maxWords = 15;
const fridgeReply =
  "Fridge log, 2:03 a.m.: you ate the emergency dumplings Tuesday, filed as meal prep.";
const wordTotal = fridgeReply.trim().split(/\s+/).length;

if (fridgeReply.length > maxChars) throw new Error("too many characters");
if (wordTotal > maxWords) throw new Error("too many words");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${fridgeReply}\n`, "utf8");
console.log(fridgeReply);
console.log(`${fridgeReply.length}/${maxChars} chars, ${wordTotal}/${maxWords} words`);
