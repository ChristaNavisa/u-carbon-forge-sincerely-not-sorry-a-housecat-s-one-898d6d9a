import { mkdirSync, writeFileSync } from "node:fs";

// The one-line apology the program writes. One sentence, from the cat:
// no genuine regret — the spill is the keyboard's fault for blocking the
// cat's sunbeam. Punchline lands in the last few words.
const ENTRY =
  "Sorry \u2014 I drowned your keyboard in coffee; it blocked my sunbeam.";

// Gate self-check (mirrors the server gate): UTF-8 text, 1-200 characters,
// not only white space, exactly one sentence. Fail loudly instead of
// writing an entry that could never be judged.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, gate needs 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if ((ENTRY.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
