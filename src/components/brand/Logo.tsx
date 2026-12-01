import { WORDMARK_PATH, WORDMARK_TRANSFORM } from "./logo-paths";

type Props = {
  /** Ancho en px de la palabra "nesys" con el símbolo normal. Mínimo del brandbook: 96. */
  width?: number;
  /** "sobreMarca": para usar sobre un bloque violeta-noche. */
  variant?: "tinta" | "sobreMarca";
  /** "grande": cuadrado ≈34 % más grande, apoyado en la base de la "n"; la palabra no cambia. */
  symbol?: "normal" | "grande";
  className?: string;
  title?: string;
};

// Geometría del SVG del brandbook (brand/logos/svg).
const VIEW_W = 354.575;
const VIEW_H = 115.453;
const MARGIN = 18.356;
const SQUARE = 58.74;
const BASELINE = MARGIN + SQUARE; // base de las letras: el cuadrado se apoya acá
const BIG_SQUARE = VIEW_H - 2 * MARGIN; // misma altura que de la "n" al pie de la "y"

/** Logo horizontal. Colores por variable CSS: cambia solo con el tema. */
export function Logo({ width = 120, variant = "tinta", symbol = "normal", className, title = "Nesys" }: Props) {
  const sobre = variant === "sobreMarca";
  // "tinta" se adapta al tema (globals.css): violeta en claro, invertido en oscuro.
  const square = sobre ? "var(--sobre-marca)" : "var(--logo-cuadrado)";
  const n = sobre ? "var(--violeta-noche)" : "var(--logo-n)";
  const text = sobre ? "var(--sobre-marca)" : "var(--tinta)";

  // Con el cuadrado grande, crece hacia arriba desde la base y hacia la derecha: el SVG se
  // agranda lo mismo en ambos ejes, así las letras quedan exactamente del mismo tamaño.
  const grow = symbol === "grande" ? BIG_SQUARE - SQUARE : 0;
  const scale = (SQUARE + grow) / SQUARE;
  const viewW = VIEW_W + grow;
  const viewH = VIEW_H + grow;
  const w = (Math.max(width, 96) * viewW) / VIEW_W;

  return (
    <svg
      viewBox={`0 ${-grow} ${viewW} ${viewH}`}
      width={w}
      height={(w * viewH) / viewW}
      className={className}
      role="img"
      aria-label={title}
    >
      <g transform={`translate(${MARGIN} ${BASELINE}) scale(${scale}) translate(${-MARGIN} ${-BASELINE})`}>
        <rect x="18.356" y="18.356" width="58.74" height="58.74" fill={square} />
        <rect x="31.206" y="33.041" width="33.041" height="8.26" fill={n} />
        <rect x="31.206" y="33.041" width="9.178" height="31.206" fill={n} />
        <rect x="55.069" y="33.041" width="9.178" height="31.206" fill={n} />
      </g>
      <g transform={`translate(${grow} 0)`}>
        <path transform={WORDMARK_TRANSFORM} d={WORDMARK_PATH} fill={text} />
      </g>
    </svg>
  );
}
