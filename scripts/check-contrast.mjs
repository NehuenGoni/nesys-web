// Verifica contraste WCAG AA (4.5:1 texto, 3:1 grande/UI) de los pares usados, leyendo brand/tokens.json.
import { readFileSync } from "node:fs";

const tokens = Object.fromEntries(
  JSON.parse(readFileSync("brand/tokens.json", "utf8")).color.tokens.map((t) => [t.name, t.value]),
);
const get = (name, theme) => {
  const v = tokens[name].light !== undefined ? tokens[name][theme] : tokens[name];
  return typeof v === "string" && v.startsWith("{") ? get(v.slice(1, -1), theme) : v;
};
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// [texto, fondo, mínimo, uso]
const pairs = [
  ["tinta", "fondo", 4.5, "texto principal"],
  ["tinta", "superficie", 4.5, "texto en hero/tarjetas"],
  ["tinta", "hielo", 4.5, "texto en Historia"],
  ["texto-secundario", "fondo", 4.5, "bajadas"],
  ["texto-secundario", "superficie", 4.5, "bajadas en hero"],
  ["acero", "fondo", 4.5, "etiquetas"],
  ["acero", "superficie", 4.5, "etiquetas en hero"],
  ["acero", "hielo", 4.5, "etiquetas en Historia"],
  ["cian", "fondo", 4.5, "links"],
  ["cian", "superficie", 4.5, "links"],
  ["sobre-marca", "violeta-noche", 4.5, "botón primario"],
  ["linea", "fondo", 1, "bordes decorativos (sin mínimo)"],
  ["error", "fondo", 4.5, "mensajes de error"],
  ["exito", "fondo", 4.5, "mensaje de éxito"],
];

let fail = 0;
for (const theme of ["light", "dark"]) {
  for (const [fg, bg, min, uso] of pairs) {
    const r = ratio(get(fg, theme), get(bg, theme));
    const ok = r >= min;
    if (!ok) fail++;
    console.log(`${ok ? "OK  " : "FAIL"} ${theme.padEnd(5)} ${fg} sobre ${bg}: ${r.toFixed(2)}:1 (mín ${min}) — ${uso}`);
  }
}
process.exit(fail ? 1 : 0);
