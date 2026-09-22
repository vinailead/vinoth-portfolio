import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { generateMonochromeThemeCss } from "../lib/theme-mono";

const outPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "app",
  "theme.generated.css"
);
writeFileSync(outPath, generateMonochromeThemeCss());
console.log(`Wrote Mono Contrast theme CSS to ${outPath}`);
