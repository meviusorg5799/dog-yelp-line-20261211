// dog-yelp-line-20261211 — one-line Yelp review of living with its owner,
// written from the dog's point of view. Node 22 stdlib only, deterministic,
// offline. Writes a single line (1-199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REVIEW =
  "★★★★☆ He eats standing over the sink, calls the floor 'the table', and charges me rent in belly rubs. The sunny spot by the radiator is why I keep renewing. — Biscuit, 214 stays";

// The grader mounts /output; locally (no /output) fall back to an
// output/ directory beside this script. Never a bare relative path, so the
// program behaves the same whatever the working directory is.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = existsSync("/output") ? "/output" : join(scriptDir, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW + "\n", "utf8");
