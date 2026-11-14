import { describe, expect, it } from "vitest";
import { looksLikeBot, oneLine } from "./antispam";
import { contactSchema, MIN_FILL_MS } from "./contact-schema";

describe("looksLikeBot", () => {
  const now = 1_000_000;
  it("detecta honeypot lleno", () => {
    expect(looksLikeBot("http://spam.com", String(now - 60_000), now)).toBe(true);
  });
  it("detecta envío demasiado rápido", () => {
    expect(looksLikeBot("", String(now - (MIN_FILL_MS - 1)), now)).toBe(true);
  });
  it("detecta timestamp inválido", () => {
    expect(looksLikeBot("", "abc", now)).toBe(true);
  });
  it("acepta envío normal", () => {
    expect(looksLikeBot("", String(now - 10_000), now)).toBe(false);
  });
  it("sin JS (sin timestamp) solo mira el honeypot", () => {
    expect(looksLikeBot("", "", now)).toBe(false);
    expect(looksLikeBot(null, null, now)).toBe(false);
  });
});

describe("oneLine", () => {
  it("quita saltos de línea (inyección de cabeceras)", () => {
    expect(oneLine("Ana\r\nBcc: x@y.com")).toBe("Ana Bcc: x@y.com");
  });
});

describe("contactSchema", () => {
  const ok = { name: "Ana", email: "ana@mail.com", message: "Necesito un ecommerce." };
  it("acepta datos válidos", () => {
    expect(contactSchema.safeParse(ok).success).toBe(true);
  });
  it("rechaza email inválido, nombre vacío y mensaje corto", () => {
    const r = contactSchema.safeParse({ name: "", email: "no", message: "hola" });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(new Set(r.error.issues.map((i) => i.path[0]))).toEqual(new Set(["name", "email", "message"]));
    }
  });
  it("rechaza mensaje enorme", () => {
    expect(contactSchema.safeParse({ ...ok, message: "x".repeat(4001) }).success).toBe(false);
  });
});
