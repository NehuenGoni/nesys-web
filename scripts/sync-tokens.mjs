// Copia brand/tokens.css a src/styles/tokens.css (fuente de verdad: brand/).
// Quita el @import de Google Fonts: las fuentes se cargan con next/font.
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync("brand/tokens.css", "utf8");
const out = src
  .split("\n")
  .filter((l) => !l.startsWith("@import url("))
  .join("\n")
  .replace(
    "/* Nesys — generado desde tokens.json. No editar a mano. */",
    "/* COPIA de brand/tokens.css (pnpm tokens:sync). No editar a mano. */",
  );
writeFileSync("src/styles/tokens.css", out);
console.log("tokens.css sincronizado");

// Paths del logo horizontal (texto en trazos) para el componente Logo.
const svg = readFileSync("brand/logos/svg/nesys-logo-horizontal-color.svg", "utf8");
const m = svg.match(/<path transform="([^"]+)" d="([^"]+)"/);
if (!m) throw new Error("No se encontró el path del texto en el logo");
writeFileSync(
  "src/components/brand/logo-paths.ts",
  `// Generado por scripts/sync-tokens.mjs desde brand/logos/svg. No editar.\nexport const WORDMARK_TRANSFORM = ${JSON.stringify(m[1])};\nexport const WORDMARK_PATH = ${JSON.stringify(m[2])};\n`,
);
console.log("logo-paths.ts generado");
