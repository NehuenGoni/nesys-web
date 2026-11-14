import { MIN_FILL_MS } from "./contact-schema";

/**
 * Devuelve true si el envío parece de un bot:
 * - el honeypot ("website") viene con contenido, o
 * - el formulario se envió antes de MIN_FILL_MS desde que se mostró.
 * Sin JS no llega el timestamp: en ese caso solo se mira el honeypot.
 */
export function looksLikeBot(honeypot: unknown, renderedAt: unknown, now = Date.now()): boolean {
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
  if (typeof renderedAt === "string" && renderedAt !== "") {
    const t = Number(renderedAt);
    if (!Number.isFinite(t)) return true;
    if (now - t < MIN_FILL_MS) return true;
  }
  return false;
}

const LINE_BREAKS = new RegExp("[\\r\\n\\u2028\\u2029]+", "g");

/** Evita inyección de cabeceras: sin saltos de línea en valores que van al asunto. */
export function oneLine(value: string): string {
  return value.replace(LINE_BREAKS, " ").trim();
}
