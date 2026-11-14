import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

// TODO(historia): borrador mínimo; reemplazar cuando exista el texto de historia.
export function History({ t }: { t: Dictionary["historia"] }) {
  return (
    <Section id="historia" labelledBy="historia-titulo" tone="hielo">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div>
          <SectionLabel>{t.etiqueta}</SectionLabel>
          <h2 id="historia-titulo" className="text-h1 text-tinta">
            {t.titulo}
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          {t.parrafos.map((p) => (
            <p key={p} className="text-body max-w-[65ch] text-tinta">
              {p}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
