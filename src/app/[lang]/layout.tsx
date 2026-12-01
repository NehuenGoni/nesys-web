import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { alternates, getDictionary, hasLocale, localePath, locales, ogLocales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(lang);
  if (!hasLocale(lang)) return {};
  const home = localePath(lang);
  // Imagen para redes: /og-image (español) o /en/og-image; el proxy mapea /og-image → /es/og-image.
  const ogImage = home === "/" ? "/og-image" : `${home}/og-image`;
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: alternates(lang),
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
      url: home,
      images: [{ url: ogImage, width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [ogImage],
    },
  };
}

// Fija data-theme antes del primer render (sin flash): preferencia guardada, si no la del sistema.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const t = await getDictionary(lang);
  if (!hasLocale(lang)) return null;
  return (
    <html lang={lang} className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="text-button sr-only z-50 rounded-pill bg-violeta-noche px-4 py-3 text-sobre-marca focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {t.nav.skip}
        </a>
        <Header t={t.nav} lang={lang} />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer t={t.footer} nav={t.nav} lang={lang} />
      </body>
    </html>
  );
}
