import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "You have the confidence of a man who replies-all to the entire company, the calendar of a person who schedules a meeting to discuss the meeting, and the Wi-Fi password of absolutely no one.";

const MAX = 200;
if (ROAST.length < 1) throw new Error("roast is empty");
if (ROAST.length > MAX) throw new Error(`roast is ${ROAST.length} chars, over the ${MAX} limit`);
if (ROAST !== ROAST.trim()) throw new Error("roast has stray whitespace at an end");
const commas = (ROAST.match(/,/g) ?? []).length;
if (commas < 2) throw new Error("a long roast needs at least two clauses");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
