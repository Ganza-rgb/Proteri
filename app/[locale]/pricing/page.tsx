import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Sunburst, Words } from "@/components/ui";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import DayTimeline from "@/components/sections/DayTimeline";
import { getDict, href, type Locale } from "@/lib/i18n";
import { currency, formatPrice, prices } from "@/lib/pricing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: getDict(locale).pricing.metaTitle };
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  const l = locale as Locale;
  const dict = getDict(l);
  const t = dict.pricing;

  return (
    <>
      <section className="page-hero">
        <div className="page-hero__glow" aria-hidden="true" />
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <Words as="h1" className="t-hero" text={t.title} start={100} />
        <p className="t-lead" data-reveal style={d(500)}>
          {t.lead}
        </p>
      </section>

      <section style={{ padding: "0 var(--gutter)" }}>
        <div className="plans2">
          {t.plans.map((p, i) => {
            const price = prices[p.id];
            const hot = i === t.plans.length - 1;
            return (
              <article key={p.id} className={`plan2${hot ? " plan2--hot" : ""}`} data-reveal style={d(150 + i * 120)}>
                {hot && <span className="plan2__tag">{t.popular}</span>}
                <div>
                  <h2 className="plan2__name">{p.name}</h2>
                  <p className="plan2__for">{p.for}</p>
                </div>
                <div className="plan2__price">
                  {price == null ? (
                    <b>{t.quote}</b>
                  ) : (
                    <>
                      <small>{t.from}</small>
                      <b>
                        {formatPrice(price, l)} {currency}
                        <span>{t.perMonth}</span>
                      </b>
                    </>
                  )}
                </div>
                <ul>
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <Link className="btn" href={href(l, "/ikibaya")}>
                  {p.cta}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section center">
        <Words text={t.includedTitle} className="t-h2" />
        <div className="chips">
          {t.included.map((x, i) => (
            <span key={x} data-reveal="scale" style={{ ...d(i * 70), background: "var(--bg-2)" }}>
              <Sunburst />
              {x}
            </span>
          ))}
        </div>
      </section>

      <section className="section on-dark">
        <div className="wrap vs-band">
          <div>
            <Words text={t.vsTitle} className="t-h2" />
            <p data-reveal style={{ ...d(200), marginTop: 20 }}>
              {t.vsText}
            </p>
          </div>
          <DayTimeline
            label={t.day.label}
            ticks={t.day.ticks}
            gap={t.day.gap}
            guard={{ name: dict.value.guard, note: dict.value.rows[0].guard }}
            proteri={{ name: "Proteri", note: dict.value.rows[0].proteri }}
          />
        </div>
      </section>

      <Faq title={dict.faq.title} items={t.faq} grey={false} />
      <Contact locale={l} t={dict.cta} c={dict.contact} />
    </>
  );
}
