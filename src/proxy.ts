import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

// Español sin prefijo (/), otros idiomas con prefijo (/en). Internamente todo vive en /[lang].
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const prefix = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));

  if (prefix === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (prefix) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
