import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

// El año se calcula una vez y se cachea: new Date() suelto rompe el prerender (cacheComponents).
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer({ t, nav, lang }: { t: Dictionary["footer"]; nav: Dictionary["nav"]; lang: Locale }) {
  const home = localePath(lang);
  const links = [
    { href: `${home}#trickapp`, label: nav.trickapp },
    { href: `${home}#casos`, label: nav.casos },
    { href: `${home}#historia`, label: nav.historia },
    { href: `${home}#contacto`, label: nav.contacto },
    { href: localePath(lang, "privacidad"), label: t.privacidad },
  ];
  return (
    <footer className="border-t border-linea bg-fondo py-12">
      <Container className="flex flex-col gap-12 md:flex-row md:justify-between">
        <div className="flex flex-col gap-3">
          <Logo width={120} symbol="grande" title="Nesys" />
          <p className="text-code mt-3 text-texto-secundario">
            {t.email}:{" "}
            <a href={`mailto:${site.email}`} className="text-cian underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label={t.navegacion}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-body-sm text-texto-secundario hover:text-tinta">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="mt-12">
        <p className="text-body-sm text-acero">
          © <Year /> {t.derechos}
        </p>
      </Container>
    </footer>
  );
}
