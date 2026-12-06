// Deterministic entry: copies the bundled genuine cat photo on every run; no network, randomness, clock, or input.
// The image is the entrant's own orange cat, cropped square without changing its contents.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.png"), "/output/entry.png");
