"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { Field, Words } from "@/components/ui";
import { site } from "@/lib/site";
import { sendLead, validateLead, type Channel, type Lead } from "@/lib/lead";

const empty: Lead = { name: "", phone: "", type: "Rice farmer", location: "", message: "" };

export default function Contact() {
  const [lead, setLead] = useState<Lead>(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validateLead>>({});
  const [status, setStatus] = useState("");

  const bind = (k: keyof Lead) => ({
    value: lead[k],
    onChange: (e: { target: { value: string } }) => {
      setLead((l) => ({ ...l, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    },
  });

  function send(channel: Channel) {
    const found = validateLead(lead);
    setErrors(found);
    if (Object.keys(found).length) return setStatus("");
    sendLead(lead, channel);
    setStatus(channel === "email" ? "Opening your email app…" : "Opening WhatsApp…");
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send("whatsapp");
  };

  const pills = [
    { label: "Call", value: site.phoneDisplay, href: `tel:${site.phoneIntl}` },
    { label: "WhatsApp", value: site.phoneDisplay, href: `https://wa.me/${site.whatsapp}` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <section id="contact" className="section on-dark contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="wrap">
        <Words text={"Protect your\nnext harvest."} className="t-h2" />
        <p className="t-lead" data-reveal style={{ "--d": "200ms", marginTop: 20 } as CSSProperties}>
          Free site visit. No commitment.
        </p>

        <div className="contact__pills" data-reveal style={{ "--d": "300ms" } as CSSProperties}>
          {pills.map((p) => (
            <a key={p.label} href={p.href} {...(p.label === "WhatsApp" ? { target: "_blank", rel: "noopener" } : {})}>
              <small>{p.label}</small>
              <b>{p.value}</b>
            </a>
          ))}
        </div>

        <form className="form" onSubmit={submit} noValidate data-reveal style={{ "--d": "400ms" } as CSSProperties}>
          <Field id="f-name" label="Your name" autoComplete="name" error={errors.name} {...bind("name")} />
          <Field id="f-phone" label="Phone number" type="tel" autoComplete="tel" error={errors.phone} {...bind("phone")} />
          <Field id="f-where" label="Where is your plot?" {...bind("location")} />
          <div className="form__actions">
            <button type="submit" className="btn">
              Send on WhatsApp
            </button>
            <button type="button" className="form__alt" onClick={() => send("email")}>
              or send by email
            </button>
          </div>
          <p className="form__status" role="status">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
