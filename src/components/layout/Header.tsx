import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/lib/i18n";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ t }: { t: Dictionary["nav"] }) {
  const links = [
    { href: "#trickapp", label: t.trickapp },
    { href: "#casos", label: t.casos },
    { href: "#historia", label: t.historia },
    { href: "#contacto", label: t.contacto },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-fondo">
      <Container className="flex h-[var(--header-h)] items-center justify-between">
        <Link href="/" aria-label={t.home} className="rounded-sm">
          <Logo width={120} title="Nesys" />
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
          <ThemeToggle label={t.tema} />
          <MobileMenu links={links} openLabel={t.menuAbrir} closeLabel={t.menuCerrar} />
        </div>
      </Container>
    </header>
  );
}
