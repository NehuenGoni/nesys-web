import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * TrickApp va con su propia marca dentro de una tarjeta neutra (superficie + línea).
 * Pendiente: logo y colores reales de TrickApp (hoy: nombre en texto, sin paleta propia).
 */
export function TrickApp({ t }: { t: Dictionary["trickapp"] }) {
  return (
    <Section id="trickapp" labelledBy="trickapp-titulo">
      <SectionLabel>{t.etiqueta}</SectionLabel>
      <Card className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <p className="text-h3 mb-4 text-tinta">{t.logoAlt}</p>
          <h2 id="trickapp-titulo" className="text-h1 text-tinta">
            {t.titulo}
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-body max-w-[65ch] text-texto-secundario">{t.texto}</p>
          <div>
            <p className="text-label mb-2 text-acero">{t.paraQuienTitulo}</p>
            <p className="text-body max-w-[65ch] text-tinta">{t.paraQuien}</p>
          </div>
          <ButtonLink href={site.trickappUrl} className="self-start">
            {t.cta}
          </ButtonLink>
        </div>
      </Card>
    </Section>
  );
}
