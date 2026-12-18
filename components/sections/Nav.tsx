"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Logo } from "@/components/ui";
import { nav } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${open ? " is-open" : ""}`}>
      <div className="wrap nav__row">
        <Logo href="#top" />
        <nav className="nav__links" aria-label="Main">
          {nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--sm nav__cta">
          Book a visit
        </a>
        <button className="nav__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i />
        </button>
      </div>
      <nav className="nav__sheet" aria-label="Mobile" aria-hidden={!open}>
        {[...nav, { href: "#contact", label: "Contact" }].map((l, i) => (
          <a key={l.href} href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} style={{ "--d": `${80 + i * 50}ms` } as CSSProperties}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
