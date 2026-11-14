import { notFound } from "next/navigation";

// Para sumar inglés: agregar "en" acá, crear src/messages/en.json y listo.
const dictionaries = {
  es: () => import("@/messages/es.json").then((m) => m.default),
} as const;

export type Locale = keyof typeof dictionaries;
export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["es"]>>;

export const locales = Object.keys(dictionaries) as Locale[];
export const defaultLocale: Locale = "es";

export const hasLocale = (l: string): l is Locale => l in dictionaries;

export async function getDictionary(lang: string): Promise<Dictionary> {
  if (!hasLocale(lang)) notFound();
  return dictionaries[lang]();
}
