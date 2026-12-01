// Ruteo por idioma, sin dependencias de servidor: lo usan el proxy y el selector (cliente).
// Español vive sin prefijo (/privacidad); los demás con prefijo y slug traducido (/en/privacy).

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Cookie con el idioma que la persona eligió en el selector. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, string> = { es: "Español", en: "English" };
export const ogLocales: Record<Locale, string> = { es: "es_AR", en: "en_US" };

export const hasLocale = (l: string | undefined): l is Locale =>
  l !== undefined && (locales as readonly string[]).includes(l);

// Clave = carpeta dentro de app/[lang]; valor = slug público en cada idioma.
const slugs = {
  "": { es: "", en: "" },
  privacidad: { es: "privacidad", en: "privacy" },
} as const satisfies Record<string, Record<Locale, string>>;

export type Page = keyof typeof slugs;
const pages = Object.keys(slugs) as Page[];

/** URL pública de una página en un idioma: localePath("en", "privacidad") → "/en/privacy". */
export function localePath(lang: Locale, page: Page = ""): string {
  const prefix = lang === defaultLocale ? "" : `/${lang}`;
  const slug = slugs[page][lang];
  return `${prefix}${slug ? `/${slug}` : ""}` || "/";
}

/** Separa el prefijo de idioma (si hay) del resto del path. */
export function splitLocale(pathname: string): { prefix: Locale | null; rest: string } {
  const first = pathname.split("/")[1];
  if (!hasLocale(first)) return { prefix: null, rest: pathname };
  return { prefix: first, rest: pathname.slice(first.length + 1) || "/" };
}

/** Página a la que corresponde un slug en ese idioma (undefined si no es suyo). */
export function pageForSlug(lang: Locale, slug: string): Page | undefined {
  return pages.find((p) => slugs[p][lang] === slug);
}

/** Página a la que corresponde un slug en cualquier idioma (para corregir /en/privacidad). */
export function pageForAnySlug(slug: string): Page | undefined {
  return pages.find((p) => p === slug || locales.some((l) => slugs[p][l] === slug));
}

/** Página de un path público o interno, tolerante: "/en/privacy", "/privacidad", "/es" → Page. */
export function pageFromPath(pathname: string): Page {
  const slug = splitLocale(pathname).rest.split("/")[1] ?? "";
  return pageForAnySlug(slug) ?? "";
}

/** Idioma preferido según Accept-Language, entre los soportados. */
export function pickLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  let best: { lang: Locale; q: number } | null = null;
  for (const part of acceptLanguage.split(",")) {
    const [tag, ...params] = part.trim().split(";");
    const base = tag.split("-")[0].toLowerCase();
    if (!hasLocale(base)) continue;
    const qParam = params.find((p) => p.trim().startsWith("q="));
    const q = qParam ? Number(qParam.trim().slice(2)) : 1;
    if (Number.isFinite(q) && q > 0 && (!best || q > best.q)) best = { lang: base, q };
  }
  return best?.lang ?? defaultLocale;
}

/** canonical + hreflang de una página, para `metadata.alternates`. */
export function alternates(lang: Locale, page: Page = "") {
  return {
    canonical: localePath(lang, page),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localePath(l, page)])),
      "x-default": localePath(defaultLocale, page),
    },
  };
}
