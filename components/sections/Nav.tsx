"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui";
import { LangMenu, LangSegment } from "@/components/ui/LangSwitch";
import { pages } from "@/lib/site";
import { href, type Dict, type Locale } from "@/lib/i18n";

export default function Nav({ locale, t }: { locale: Locale; t: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = pages.map((p) => ({ to: href(locale, p.path), label: t[p.key], on: rest === p.path }));

  return (
    <header className={`nav${open ? " is-open" : ""}`}>
      <div className="wrap nav__row">
        <Logo href={href(locale)} animate />
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} href={l.to} aria-current={l.on ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <LangMenu locale={locale} path={rest} label={t.language} />
        <Link href={href(locale, "/ikibaya")} className="btn btn--sm nav__cta">
          {t.join}
        </Link>
        <button className="nav__burger" aria-label={open ? t.close : t.open} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i />
        </button>
      </div>
      <nav className="nav__sheet" aria-label="Mobile" aria-hidden={!open}>
        {[...links, { to: href(locale, "/ikibaya"), label: t.join, on: rest === "/ikibaya" }].map((l, i) => (
          <Link key={l.to} href={l.to} tabIndex={open ? 0 : -1} style={{ "--d": `${80 + i * 50}ms` } as CSSProperties}>
            {l.label}
          </Link>
        ))}
        <div className="nav__lang-sheet">
          <LangSegment locale={locale} path={rest} label={t.language} />
        </div>
      </nav>
    </header>
  );
}
