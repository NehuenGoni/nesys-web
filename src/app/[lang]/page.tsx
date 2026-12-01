import { Contact } from "@/components/sections/Contact";
import { CustomDev } from "@/components/sections/CustomDev";
import { Hero } from "@/components/sections/Hero";
import { History } from "@/components/sections/History";
import { TrickApp } from "@/components/sections/TrickApp";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const t = await getDictionary(lang);
  if (!hasLocale(lang)) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    email: site.email,
    slogan: t.hero.titulo,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero t={t.hero} />
      <TrickApp t={t.trickapp} />
      <CustomDev t={t.casos} />
      <History t={t.historia} />
      <Contact t={t.contacto} lang={lang} />
    </>
  );
}
