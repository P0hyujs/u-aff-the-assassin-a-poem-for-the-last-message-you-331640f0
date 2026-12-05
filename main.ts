import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "Drafts" — a poem about the last message never sent:
// the 2 a.m. "I miss you" typed, deleted, and carried ever since.
const POEM = `I typed it at 2 a.m. —
three words, then backspace,
then three words again,
until the cursor blinked
like a lighthouse on a shore
I'd already left.

The draft stayed in my pocket
like a folded note,
winter after winter,
while your name learned to live
in the space between sent and gone.

Some nights I open it again,
read what I almost said,
and close it gently, like a door
on a room where someone sleeps.

I miss you. I never said it.
It lives where brave things go —
unsent, unforgotten,
a small light I still look for
in the dark of every quiet room.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });

const text = POEM.trim() + "\n";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1–1000
// characters, not only whitespace.
const chars = [...text.trim()].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`gate failed: poem is ${chars} characters (must be 1–1000)`);
}
if (!text.trim()) {
  throw new Error("gate failed: poem is only whitespace");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
