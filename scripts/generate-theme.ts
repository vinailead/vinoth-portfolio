import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { generateThemeCss } from "../lib/theme";

const SEED = "#2B2620";
const outPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "app",
  "theme.generated.css"
);
writeFileSync(outPath, generateThemeCss(SEED));
console.log(`Wrote M3 theme CSS (seed ${SEED}) to ${outPath}`);
