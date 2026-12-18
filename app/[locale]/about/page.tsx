import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BloomMark, Eyebrow, NameMorph, Petals, Words } from "@/components/ui";
import { getDict, href, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: getDict(locale).about.metaTitle };
}

// how many petals each value card shows, building up to the full sunburst
const PETAL_COUNTS = [2, 4, 6, 8];
const PETAL_COLORS = ["#fdbf12", "#fdba12", "#fdb40f", "#ff8c05", "#fdb40c", "#ff7608", "#ff6f06", "#ff7a08"];

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const l = locale as Locale;
  const t = getDict(l).about;

  return (
    <>
      <section className="page-hero">
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="name-mark" data-reveal="fade" aria-hidden="true">
          <BloomMark />
        </div>
        <NameMorph as="h1" className="name-morph" label="Protéger le Riz — Proteri" />
        <p className="name-caption" data-reveal style={{ "--d": "2500ms" } as CSSProperties}>
          {t.nameText}
        </p>
      </section>

      <section className="section center">
        <Eyebrow style={{ marginBottom: 24 }}>{t.missionTitle}</Eyebrow>
        <p className="mission" data-reveal style={{ "--d": "120ms" } as CSSProperties}>
          {t.mission}
        </p>
      </section>

      <section className="section on-grey">
        <div className="wrap">
          <div className="center">
            <Words text={t.valuesTitle} className="t-h2" />
          </div>
          <div className="values">
            {t.values.map((v, i) => (
              <article key={v.t} data-reveal style={{ "--d": `${i * 100}ms` } as CSSProperties}>
                <svg viewBox="-100 -100 200 200" aria-hidden="true">
                  <Petals colors={PETAL_COLORS.map((c, k) => (k < PETAL_COUNTS[i] ? c : "#e5e5ea"))} />
                </svg>
                <h3>{v.t}</h3>
                <p>{v.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section center">
        <Words text={t.title} className="t-h2" />
        <p className="t-lead" data-reveal style={{ "--d": "200ms", marginTop: 18 } as CSSProperties}>
          {t.lead}
        </p>
        <p data-reveal style={{ "--d": "320ms", marginTop: 32 } as CSSProperties}>
          <Link className="btn" href={href(l, "/ikibaya")}>
            {t.cta}
          </Link>
        </p>
      </section>
    </>
  );
}
