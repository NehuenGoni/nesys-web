"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact } from "@/actions/contact";
import { Button } from "@/components/ui/Button";
import type { ContactField, ContactState } from "@/lib/contact-schema";
import type { Dictionary, Locale } from "@/lib/i18n";

const initial: ContactState = { status: "idle" };

const inputClass =
  "w-full rounded-sm border border-linea bg-fondo px-4 py-3 text-body text-tinta placeholder:text-acero aria-[invalid=true]:border-error";

export function ContactForm({ t, email, lang }: { t: Dictionary["contacto"]; email: string; lang: Locale }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const renderedAt = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (renderedAt.current) renderedAt.current.value = String(Date.now());
  }, []);
  useEffect(() => {
    if (state.status === "ok") formRef.current?.reset();
  }, [state]);

  const bad = (f: ContactField) => state.status === "error" && state.fields?.includes(f);
  const field = (f: ContactField, label: string, node: (p: object) => React.ReactNode) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={f} className="text-body-sm font-medium text-tinta">
        {label}
      </label>
      {node({
        id: f,
        name: f,
        required: true,
        defaultValue: state.status === "error" ? state.values?.[f] : undefined,
        "aria-invalid": bad(f) || undefined,
        "aria-describedby": bad(f) ? `${f}-error` : undefined,
        className: inputClass,
      })}
      {bad(f) && (
        <p id={`${f}-error`} className="text-body-sm text-error">
          {t.errores[f === "name" ? "nombre" : f === "email" ? "email" : "mensaje"]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} action={action} noValidate className="flex flex-col gap-6">
      {field("name", t.nombre, (p) => (
        <input type="text" autoComplete="name" maxLength={100} {...p} />
      ))}
      {field("email", t.email, (p) => (
        <input type="email" autoComplete="email" maxLength={200} {...p} />
      ))}
      {field("message", t.mensaje, (p) => (
        <textarea rows={6} maxLength={4000} {...p} />
      ))}

      {/* Honeypot: invisible para personas, tentador para bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={renderedAt} type="hidden" name="renderedAt" defaultValue="" />
      <input type="hidden" name="lang" value={lang} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending} className="sm:self-start">
          {pending ? t.enviando : t.enviar}
        </Button>
        <p className="text-body-sm text-acero">{t.privacidadPre}</p>
      </div>

      <div aria-live="polite" role="status">
        {state.status === "ok" && <p className="text-body text-exito">{t.ok}</p>}
        {state.status === "error" && !state.fields && (
          <p className="text-body text-error">
            {t.error}{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
