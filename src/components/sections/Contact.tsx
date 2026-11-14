import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export function Contact({ t }: { t: Dictionary["contacto"] }) {
  return (
    <Section id="contacto" labelledBy="contacto-titulo">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        <div>
          <SectionLabel>{t.etiqueta}</SectionLabel>
          <h2 id="contacto-titulo" className="text-h1 text-tinta">
            {t.titulo}
          </h2>
          <p className="text-body-lg mt-4 max-w-[40ch] text-texto-secundario">{t.texto}</p>
          <p className="text-body-sm mt-6">
            <Link href="/privacidad" className="text-cian underline underline-offset-4">
              {t.privacidadLink}
            </Link>
          </p>
        </div>
        <ContactForm t={t} email={site.email} />
      </div>
    </Section>
  );
}
