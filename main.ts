// Midnight Honey-Butter Toast — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the recipe deterministically to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Honey-Butter Toast

Take one thick slice of sourdough and toast it until the edges turn golden and crisp while the centre stays soft. While it is still hot, spread on a generous knob of salted butter and let it melt into every crumb. Drizzle over a tablespoon of wildflower honey in a slow spiral, then dust with a pinch of cinnamon. Finish with a few flakes of flaky sea salt — the salt makes the honey taste sweeter and the butter richer. Eat it warm, standing in the kitchen, in five minutes flat. No pan, no fuss, just golden, salty-sweet comfort at midnight.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// The gate requires 1-600 characters: fail loudly instead of writing an
// entry the scorer would refuse.
const length = [...RECIPE].length;
if (length < 1 || length > 600) {
  throw new Error(`recipe is ${length} characters, outside the 1-600 gate`);
}
// Empty the output directory's contents, never the directory itself
// (the grader bind-mounts /output).
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
