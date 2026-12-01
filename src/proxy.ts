import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  hasLocale,
  LOCALE_COOKIE,
  localePath,
  pageForAnySlug,
  pageForSlug,
  pickLocale,
  splitLocale,
} from "@/lib/i18n-routing";

// Español sin prefijo (/), otros idiomas con prefijo y slug traducido (/en/privacy).
// Internamente todo vive en /[lang]/<carpeta>.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { prefix, rest } = splitLocale(pathname);

  if (prefix === defaultLocale) return redirect(request, rest, 308);

  // Primera visita a la home: idioma elegido antes (cookie) o, si no hay, el del navegador.
  if (!prefix && pathname === "/") {
    const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
    const lang = hasLocale(chosen) ? chosen : pickLocale(request.headers.get("accept-language"));
    if (lang !== defaultLocale) return redirect(request, localePath(lang), 307);
  }

  const lang = prefix ?? defaultLocale;
  const [, slug = "", ...tail] = rest.split("/");
  const tailPath = tail.length ? `/${tail.join("/")}` : "";
  const page = pageForSlug(lang, slug);

  if (page === undefined) {
    // Slug de otro idioma o de la carpeta interna (/en/privacidad): a la URL correcta.
    const other = pageForAnySlug(slug);
    if (other !== undefined) return redirect(request, localePath(lang, other) + tailPath, 308);
  }

  // Carpeta interna de la página; lo que no es página (p. ej. og-image) pasa tal cual.
  const folder = page ?? slug;
  const internal = `/${lang}${folder ? `/${folder}` : ""}${tailPath}`;
  if (internal === pathname) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = internal;
  return NextResponse.rewrite(url);
}

function redirect(request: NextRequest, pathname: string, status: 307 | 308) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url, status);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
