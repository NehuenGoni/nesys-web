import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section aria-labelledby="hero-titulo" className="border-b border-linea bg-superficie py-18 lg:py-20">
      <Container>
        <div className="entrar max-w-4xl">
          <SectionLabel>{t.etiqueta}</SectionLabel>
          <h1 id="hero-titulo" className="text-display text-tinta">
            {t.titulo}
          </h1>
          <p className="text-body-lg mt-6 max-w-[60ch] text-texto-secundario">{t.bajada}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contacto">{t.ctaPrimario}</ButtonLink>
            <ButtonLink href="#trickapp" variant="secondary">
              {t.ctaSecundario}
            </ButtonLink>
          </div>
        </div>
        <div className="mt-12 border-t border-linea pt-6 lg:mt-18">
          <p className="text-label mb-3 text-acero">{t.pruebasLabel}</p>
          <ul className="text-code flex flex-col gap-2 text-tinta sm:flex-row sm:flex-wrap sm:gap-x-8">
            {t.pruebas.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
