"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localeNames, localePath, pageFromPath, type Locale } from "@/lib/i18n-routing";

// Lleva a la misma página en el otro idioma y recuerda la elección (el proxy la respeta en "/").
export function LocaleSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const target: Locale = lang === "es" ? "en" : "es";
  const href = localePath(target, pageFromPath(pathname));

  function remember() {
    document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      onClick={remember}
      aria-label={localeNames[target]}
      title={localeNames[target]}
      className="text-button inline-flex size-11 items-center justify-center rounded-pill text-tinta hover:bg-hielo"
    >
      {target.toUpperCase()}
    </a>
  );
}
