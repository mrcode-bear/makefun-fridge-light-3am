// Your Fridge Light Saw Everything at 3 A.M.
// Entry for make.fun bounty u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.
// One line (at most 160 characters) spoken by the fridge light, written
// to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Leftover: Maya's cold lasagna. Excuse: evening out the edges. Blame at
// breakfast: the cat. Turn: the light itself is the cat's alibi.
const LINE =
  "Fridge light, 3 a.m.: you ate Maya's cold lasagna whispering 'just evening out the edges.' At breakfast you'll blame the cat. The cat has an alibi: me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
