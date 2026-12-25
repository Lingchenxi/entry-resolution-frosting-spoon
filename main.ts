// Resolution already broken, frosting tub at 11 PM.
// Sixteen candidates were written and compared this round.
// Round 4 ranked 320 of 2390, so this rewrite changes the scene.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "My resolution was no sugar after dinner. It's 11 PM and I'm eating frosting from the tub with a spoon I washed for the occasion.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 128 characters.
