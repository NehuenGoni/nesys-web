import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ t, lang }: { t: Dictionary["nav"]; lang: Locale }) {
  const home = localePath(lang);
  const links = [
    { href: `${home}#trickapp`, label: t.trickapp },
    { href: `${home}#casos`, label: t.casos },
    { href: `${home}#historia`, label: t.historia },
    { href: `${home}#contacto`, label: t.contacto },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-fondo">
      <Container className="flex h-[var(--header-h)] items-center justify-between">
        <Link href={home} aria-label={t.home} className="rounded-sm">
          <Logo width={120} symbol="grande" title="Nesys" />
        </Link>
        <div className="flex items-center gap-2">
          <nav aria-label={t.label} className="hidden md:block">
            <ul className="flex items-center gap-8">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-button text-texto-secundario hover:text-tinta">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LocaleSwitcher lang={lang} />
          <ThemeToggle label={t.tema} />
          <MobileMenu links={links} openLabel={t.menuAbrir} closeLabel={t.menuCerrar} />
        </div>
      </Container>
    </header>
  );
}
