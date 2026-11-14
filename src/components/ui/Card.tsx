export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-linea bg-superficie p-6 lg:p-8 ${className}`}>{children}</div>;
}

/** Chip mono para datos verificables (stack, integraciones). */
export function Chip({ children }: { children: React.ReactNode }) {
  return <li className="text-code rounded-pill border border-linea px-3 py-1 text-texto-secundario">{children}</li>;
}
