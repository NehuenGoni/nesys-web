import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.email().max(200),
  message: z.string().min(10).max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Campos con error, para que la UI muestre el texto del diccionario. */
export type ContactField = keyof ContactInput;

export type ContactState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "error"; fields?: ContactField[]; values?: Partial<Record<ContactField, string>> };

/** Mínimo de ms entre que se muestra el formulario y se envía (anti-bot). */
export const MIN_FILL_MS = 2000;
