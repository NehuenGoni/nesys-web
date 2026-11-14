import { WORDMARK_PATH, WORDMARK_TRANSFORM } from "./logo-paths";

type Props = {
  /** Ancho en px. Mínimo del brandbook: 96. */
  width?: number;
  /** "sobreMarca": para usar sobre un bloque violeta-noche. */
  variant?: "tinta" | "sobreMarca";
  className?: string;
  title?: string;
};

const RATIO = 115.453 / 354.575;

/** Logo horizontal. Colores por variable CSS: cambia solo con el tema. */
export function Logo({ width = 120, variant = "tinta", className, title = "Nesys" }: Props) {
  const sobre = variant === "sobreMarca";
  const square = sobre ? "var(--sobre-marca)" : "var(--violeta-noche)";
  const n = sobre ? "var(--violeta-noche)" : "var(--sobre-marca)";
  const text = sobre ? "var(--sobre-marca)" : "var(--tinta)";
  return (
    <svg
      viewBox="0 0 354.575 115.453"
      width={Math.max(width, 96)}
      height={Math.max(width, 96) * RATIO}
      className={className}
      role="img"
      aria-label={title}
    >
      <rect x="18.356" y="18.356" width="58.74" height="58.74" fill={square} />
      <rect x="31.206" y="33.041" width="33.041" height="8.26" fill={n} />
      <rect x="31.206" y="33.041" width="9.178" height="31.206" fill={n} />
      <rect x="55.069" y="33.041" width="9.178" height="31.206" fill={n} />
      <path transform={WORDMARK_TRANSFORM} d={WORDMARK_PATH} fill={text} />
    </svg>
  );
}
