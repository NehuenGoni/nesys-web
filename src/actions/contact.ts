"use server";

import { Resend } from "resend";
import { looksLikeBot, oneLine } from "@/lib/antispam";
import { hasLocale } from "@/lib/i18n-routing";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact-schema";

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Bots: respondemos "ok" sin enviar nada, para no darles señal.
  if (looksLikeBot(formData.get("website"), formData.get("renderedAt"))) {
    return { status: "ok" };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => i.path[0] as ContactField))];
    return { status: "error", fields, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL");
    return { status: "error", values };
  }

  const { name, email, message } = parsed.data;
  const lang = String(formData.get("lang") ?? "");
  const idioma = hasLocale(lang) ? lang : "es";
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `Contacto web: ${oneLine(name)}`.slice(0, 150),
      text: `Nombre: ${oneLine(name)}\nEmail: ${email}\nIdioma: ${idioma}\n\n${message}`,
    });
    if (error) {
      console.error("[contact] Resend:", error.message);
      return { status: "error", values };
    }
  } catch (e) {
    console.error("[contact] Falló el envío:", e);
    return { status: "error", values };
  }
  return { status: "ok" };
}
