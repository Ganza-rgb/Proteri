import type { CSSProperties } from "react";
import Link from "next/link";
import { Chevron, Sunburst, Words } from "@/components/ui";
import { href, type Dict, type Locale } from "@/lib/i18n";

export default function Value({ locale, t }: { locale: Locale; t: Dict["value"] }) {
  return (
    <section id="value" className="section center">
      <div className="wrap">
        <Words text={t.title} className="t-h2" />
        <p className="t-lead" data-reveal style={{ "--d": "200ms", marginTop: 20 } as CSSProperties}>
          {t.lead}
        </p>

        <div className="versus">
          <div className="versus__col versus__col--them" data-reveal="left">
            <h3>{t.guard}</h3>
            <ul>
              {t.rows.map((r) => (
                <li key={r.guard}>
                  <b aria-hidden="true">–</b>
                  {r.guard}
                </li>
              ))}
            </ul>
          </div>
          <div className="versus__col versus__col--us" data-reveal="right" style={{ "--d": "120ms" } as CSSProperties}>
            <h3>
              <Sunburst /> Proteri
            </h3>
            <ul>
              {t.rows.map((r) => (
                <li key={r.proteri}>
                  <b aria-hidden="true">✓</b>
                  {r.proteri}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p data-reveal style={{ marginTop: 32 }}>
          <Link className="link" href={href(locale, "/pricing")}>
            {t.cta} <Chevron />
          </Link>
        </p>
      </div>
    </section>
  );
}
