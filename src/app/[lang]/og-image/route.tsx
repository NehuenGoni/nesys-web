import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

// Imagen para redes (1200×630). Route handler y no opengraph-image.tsx: así la URL la fija
// la metadata (/og-image, /en/og-image) y no queda el /es/… interno que genera Next.
const size = { width: 1200, height: 630 };

// Colores del brandbook (tema claro): violeta-noche, sobre-marca, cian-claro.
const VIOLETA = "#1E1538";
const BLANCO = "#FFFFFF";
const CIAN_CLARO = "#5CC8D7";

export async function GET(_req: Request, ctx: RouteContext<"/[lang]/og-image">) {
  const { lang } = await ctx.params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });
  const t = await getDictionary(lang);
  const dir = path.join(process.cwd(), "public", "fonts");
  const [sans, mono] = await Promise.all([
    readFile(path.join(dir, "IBMPlexSans-SemiBold.ttf")),
    readFile(path.join(dir, "IBMPlexMono-Medium.ttf")),
  ]);

  const u = 150 / 64; // símbolo de 150 px sobre la grilla de 64 unidades
  const bar = (x: number, y: number, w: number, h: number) => (
    <div style={{ position: "absolute", left: x * u, top: y * u, width: w * u, height: h * u, background: VIOLETA }} />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: VIOLETA,
          color: BLANCO,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div style={{ position: "relative", width: 150, height: 150, background: BLANCO, display: "flex" }}>
            {bar(14, 16, 36, 9)}
            {bar(14, 16, 10, 34)}
            {bar(40, 16, 10, 34)}
          </div>
          <div style={{ fontFamily: "Plex Sans", fontSize: 120, letterSpacing: -4 }}>nesys</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontFamily: "Plex Sans", fontSize: 84, letterSpacing: -2.5, lineHeight: 1.05 }}>
            {t.hero.titulo}
          </div>
          <div style={{ fontFamily: "Plex Mono", fontSize: 28, color: CIAN_CLARO }}>
            {site.url.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex Sans", data: sans, weight: 600, style: "normal" },
        { name: "Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
