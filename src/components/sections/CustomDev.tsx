import { Card, Chip } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

export function CustomDev({ t }: { t: Dictionary["casos"] }) {
  return (
    <Section id="casos" labelledBy="casos-titulo" tone="superficie">
      <SectionLabel>{t.etiqueta}</SectionLabel>
      <h2 id="casos-titulo" className="text-h1 max-w-[24ch] text-tinta">
        {t.titulo}
      </h2>
      <p className="text-body-lg mt-4 max-w-[60ch] text-texto-secundario">{t.texto}</p>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {t.items.map((item) => (
          <li key={item.titulo}>
            <Card className="h-full bg-fondo">
              <h3 className="text-h3 text-tinta">{item.titulo}</h3>
              <p className="text-body mt-3 max-w-[50ch] text-texto-secundario">{item.texto}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
