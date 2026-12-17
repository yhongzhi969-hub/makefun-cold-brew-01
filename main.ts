import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One cold-brew concentrate recipe inside the 180-character cap: exact grams
// (1:8), coarse grind, 12-hour steep, 1:1 dilution, no-squeeze secret.
const line =
  "60g coarse-ground coffee + 480g cold water in a jar, stir, steep 12h, filter, dilute 1:1; secret: never squeeze the grounds — that's where bitterness lives.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
