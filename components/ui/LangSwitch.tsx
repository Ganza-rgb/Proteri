"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { href, localeNames, locales, type Locale } from "@/lib/i18n";

const Globe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

type Props = { locale: Locale; path: string; label: string };

/** Desktop: globe button with a frosted popover menu. */
export function LangMenu({ locale, path, label }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lsw" ref={ref} data-open={open || undefined}>
      <button className="lsw__btn" aria-haspopup="menu" aria-expanded={open} aria-label={`${label}: ${localeNames[locale]}`} onClick={() => setOpen((o) => !o)}>
        <Globe />
        <span>{locale.toUpperCase()}</span>
      </button>
      <div className="lsw__menu" role="menu" aria-label={label}>
        <p className="lsw__title">{label}</p>
        {locales.map((l, i) => (
          <Link
            key={l}
            role="menuitemradio"
            aria-checked={l === locale}
            href={href(l, path)}
            hrefLang={l}
            lang={l}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            style={{ "--i": i } as CSSProperties}
          >
            <span className="lsw__code">{l.toUpperCase()}</span>
            <span className="lsw__name">{localeNames[l]}</span>
            {l === locale && <Check />}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Mobile: segmented control with a sliding thumb. */
export function LangSegment({ locale, path, label }: Props) {
  const idx = locales.indexOf(locale);
  return (
    <div className="lseg" role="group" aria-label={label} style={{ "--n": locales.length, "--i": idx } as CSSProperties}>
      <span className="lseg__thumb" aria-hidden="true" />
      {locales.map((l) => (
        <Link key={l} href={href(l, path)} hrefLang={l} lang={l} aria-current={l === locale ? "true" : undefined}>
          {localeNames[l]}
        </Link>
      ))}
    </div>
  );
}
