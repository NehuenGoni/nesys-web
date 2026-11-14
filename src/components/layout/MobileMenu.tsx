"use client";

import { useEffect, useRef, useState } from "react";

type Link = { href: string; label: string };

export function MobileMenu({ links, openLabel, closeLabel }: { links: Link[]; openLabel: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
        className="inline-flex size-11 items-center justify-center rounded-pill text-tinta hover:bg-hielo"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <nav
          id="menu-movil"
          className="absolute inset-x-0 top-[var(--header-h)] border-b border-linea bg-fondo px-4 py-4 shadow-flotante"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="text-body-lg block py-3 text-tinta">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
