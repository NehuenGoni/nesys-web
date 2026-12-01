import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import { alternates, localePath, pageFromPath, pickLocale } from "./i18n-routing";

describe("localePath", () => {
  it("español sin prefijo, inglés con prefijo y slug traducido", () => {
    expect(localePath("es")).toBe("/");
    expect(localePath("en")).toBe("/en");
    expect(localePath("es", "privacidad")).toBe("/privacidad");
    expect(localePath("en", "privacidad")).toBe("/en/privacy");
  });
});

describe("pageFromPath", () => {
  it("reconoce paths públicos e internos", () => {
    expect(pageFromPath("/")).toBe("");
    expect(pageFromPath("/en")).toBe("");
    expect(pageFromPath("/privacidad")).toBe("privacidad");
    expect(pageFromPath("/en/privacy")).toBe("privacidad");
    expect(pageFromPath("/en/privacidad")).toBe("privacidad");
    expect(pageFromPath("/es/privacidad")).toBe("privacidad");
  });
});

describe("pickLocale", () => {
  it("elige el idioma soportado con mayor q", () => {
    expect(pickLocale("en-US,en;q=0.9")).toBe("en");
    expect(pickLocale("es-AR,es;q=0.9,en;q=0.8")).toBe("es");
    expect(pickLocale("fr-FR,en;q=0.5,es;q=0.4")).toBe("en");
    expect(pickLocale("de-DE,fr;q=0.8")).toBe("es");
    expect(pickLocale(null)).toBe("es");
    expect(pickLocale("en;q=0,es;q=0.1")).toBe("es");
  });
});

describe("alternates", () => {
  it("canonical propio y hreflang para todos los idiomas", () => {
    expect(alternates("en", "privacidad")).toEqual({
      canonical: "/en/privacy",
      languages: { es: "/privacidad", en: "/en/privacy", "x-default": "/privacidad" },
    });
  });
});

describe("diccionarios", () => {
  it("en.json tiene exactamente las mismas claves que es.json", () => {
    const keys = (o: unknown, p = ""): string[] =>
      o && typeof o === "object" && !Array.isArray(o)
        ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}${k}.`))
        : [p.slice(0, -1)];
    expect(keys(en).sort()).toEqual(keys(es).sort());
  });
});
