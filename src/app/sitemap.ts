import type { MetadataRoute } from "next";
import { alternates, locales, type Page } from "@/lib/i18n-routing";
import { site } from "@/lib/site";

const pages: { page: Page; changeFrequency: "monthly" | "yearly"; priority: number }[] = [
  { page: "", changeFrequency: "monthly", priority: 1 },
  { page: "privacidad", changeFrequency: "yearly", priority: 0.2 },
];

// Una entrada por página e idioma, cada una con sus alternativas (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ page, changeFrequency, priority }) =>
    locales.map((lang) => {
      const { canonical, languages } = alternates(lang, page);
      const abs = (p: string) => `${site.url}${p}`;
      return {
        url: abs(canonical),
        changeFrequency,
        priority,
        alternates: {
          languages: Object.fromEntries(Object.entries(languages).map(([l, p]) => [l, abs(p)])),
        },
      };
    }),
  );
}
