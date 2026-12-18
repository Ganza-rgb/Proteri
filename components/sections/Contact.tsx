"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { Chevron, Words } from "@/components/ui";
import { site } from "@/lib/site";
import { isPhone, sendLead } from "@/lib/lead";
import { href, type Dict, type Locale } from "@/lib/i18n";

/** One-field "call me back" bar. */
export default function Contact({ locale, t, c }: { locale: Locale; t: Dict["cta"]; c: Dict["contact"] }) {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "error" | "sent">("idle");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isPhone(phone)) return setState("error");
    sendLead(`${t.message} ${phone}`, "whatsapp");
    setState("sent");
  }

  const links = [
    { label: c.call, href: `tel:${site.phoneIntl}` },
    { label: c.whatsapp, href: `https://wa.me/${site.whatsapp}`, ext: true },
    { label: c.email, href: `mailto:${site.email}` },
  ];

  return (
    <section id="contact" className="section on-dark callme">
      <div className="callme__glow" aria-hidden="true" />
      <div className="wrap center">
        <Words text={t.title} className="t-h2" />
        <p className="t-lead" data-reveal style={{ "--d": "200ms", marginTop: 20 } as CSSProperties}>
          {t.lead}
        </p>

        <form className="callme__bar" data-state={state} onSubmit={submit} noValidate data-reveal="scale" style={{ "--d": "320ms" } as CSSProperties}>
          <span className="callme__cc" aria-hidden="true">+250</span>
          <label htmlFor="callme-phone" className="sr-only">
            {t.phone}
          </label>
          <input
            id="callme-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t.phone}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (state !== "idle") setState("idle");
            }}
            aria-invalid={state === "error" || undefined}
            aria-describedby="callme-status"
          />
          <button type="submit" className="callme__go" aria-label={t.submit}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path className="callme__arrow" d="M5 12h14M13 6l6 6-6 6" />
              <path className="callme__check" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </button>
        </form>
        <p id="callme-status" className="callme__status" role="status">
          {state === "error" ? t.invalid : state === "sent" ? t.opening : " "}
        </p>

        <div className="callme__links" data-reveal style={{ "--d": "420ms" } as CSSProperties}>
          {links.map((l) => (
            <a key={l.label} href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener" } : {})}>
              {l.label}
            </a>
          ))}
        </div>

        <p data-reveal style={{ "--d": "500ms", marginTop: 28 } as CSSProperties}>
          <Link className="link" href={href(locale, "/ikibaya")}>
            {t.join} <Chevron />
          </Link>
        </p>
      </div>
    </section>
  );
}
