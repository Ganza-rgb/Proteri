import type { CSSProperties } from "react";
import Link from "next/link";
import { Chevron, Eyebrow, Sunburst, Words } from "@/components/ui";
import { Unit } from "@/components/product/Unit";
import { href, type Dict, type Locale } from "@/lib/i18n";

// [flight x, flight y, delay] for each bird leaving the field
const birds: [number, number, number][] = [
  [-420, -260, 0],
  [380, -300, 0.9],
  [-300, -380, 1.8],
  [460, -180, 2.6],
  [-480, -120, 3.4],
  [260, -400, 4.3],
];

const Bird = () => (
  <svg viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 10 Q11 0 20 10 Q29 0 38 10" />
  </svg>
);

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero({ locale, t }: { locale: Locale; t: Dict["hero"] }) {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <Eyebrow>Proteri</Eyebrow>
        <Words as="h1" className="t-hero" text={t.title} start={120} />
        <p className="t-lead" data-reveal style={d(600)}>
          {t.lead}
        </p>
        <div className="hero__ctas" data-reveal style={d(750)}>
          <Link className="btn" href={href(locale, "/ikibaya")}>
            {t.cta}
          </Link>
          <a className="link" href="#story">
            {t.more} <Chevron />
          </a>
        </div>
      </div>

      <div className="hero__stage" data-reveal="scale" style={d(300)}>
        <div className="hero__aura" />
        <Sunburst className="hero__halo" />
        <div className="birds" aria-hidden="true">
          {birds.map(([x, y, delay], i) => (
            <span key={i} className="bird" style={{ "--fx": `${x}px`, "--fy": `${y}px`, "--delay": `${delay}s` } as CSSProperties}>
              <Bird />
            </span>
          ))}
        </div>
        <div className="hero__unit">
          <Unit id="hero" fx={{ sound: true, motion: true }} />
        </div>
      </div>
    </section>
  );
}
