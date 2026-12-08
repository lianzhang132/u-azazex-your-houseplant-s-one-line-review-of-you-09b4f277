// Your Houseplant's One-Line Review of You
// Writes the plant's one-line performance review of its caretaker to /output/entry.txt
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "He waters me like a fire drill and forgets me like a password, yet here I stand, green out of sheer spite — five stars for enthusiasm, one for follow-through.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(entry);
console.log(`(${entry.length} characters)`);
