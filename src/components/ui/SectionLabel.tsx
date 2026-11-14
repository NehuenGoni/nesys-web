/** Etiqueta mono en mayúscula. Solo para rotular, nunca decoración. */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-label mb-4 text-acero">{children}</p>;
}
