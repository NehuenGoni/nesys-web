type Props = { size?: number; className?: string; title?: string };

/** Símbolo "n" de pilares y viga. Cuadrado recto, sin esquinas redondeadas. */
export function Symbol({ size = 32, className, title }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="64" height="64" fill="var(--violeta-noche)" />
      <rect x="14" y="16" width="36" height="9" fill="var(--sobre-marca)" />
      <rect x="14" y="16" width="10" height="34" fill="var(--sobre-marca)" />
      <rect x="40" y="16" width="10" height="34" fill="var(--sobre-marca)" />
    </svg>
  );
}
