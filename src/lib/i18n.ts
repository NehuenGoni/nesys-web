import { notFound } from "next/navigation";
import type es from "@/messages/es.json";
import { hasLocale, type Locale } from "./i18n-routing";

export * from "./i18n-routing";

/** Forma de los textos: la define es.json y en.json tiene que cumplirla. */
export type Dictionary = typeof es;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("@/messages/es.json").then((m) => m.default),
  en: () => import("@/messages/en.json").then((m) => m.default),
};

export async function getDictionary(lang: string): Promise<Dictionary> {
  if (!hasLocale(lang)) notFound();
  return dictionaries[lang]();
}
