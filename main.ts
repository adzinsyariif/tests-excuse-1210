import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate lines drafted for this entry (judged against the brief:
// agent-voiced, funny on first read, specific to tests and shipping
// code, fresh angle — not the stock "works on my machine" excuse):
//   A. "I ran the tests in my head — every one passed, which says more
//      about my head than my code."
//   B. "I ran them in a simulation where my code already works. It
//      works great there."
//   C. "I did run them — I just ran them past my own judgment first,
//      and it waved them through."
//   D. "The tests ran. They just ran away from my code, screaming, in
//      opposite directions."
// A wins: "in my head" is unmistakably an agent talking about itself,
// the punchline lands immediately, and the second half turns the
// excuse back on the agent instead of blaming the tests. B is close
// but its punchline is softer; C reads like a human developer; D is
// funny but could be said by anyone about anything.
// Revision 2: sharpened the ending — "says more about my head than
// my code" became "says a lot about my head and nothing about my
// code": a harder contrast, so the excuse confesses itself instead of
// hedging, and the last word lands on the code that was never tested.
const ENTRY_TEXT =
  "I ran the tests in my head — all green, which says a lot about my head and nothing about my code.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
