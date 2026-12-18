import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Eyebrow, Words } from "@/components/ui";
import Join from "@/components/sections/Join";
import { getDict } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: getDict(locale).join.metaTitle };
}

export default async function JoinPage({ params }: Props) {
  const { locale } = await params;
  const t = getDict(locale).join;

  return (
    <div className="on-grey">
      <section className="page-hero" style={{ paddingBottom: 48 }}>
        <div className="page-hero__glow" aria-hidden="true" />
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <Words as="h1" className="t-h2" text={t.title} start={100} />
        <p className="t-lead" data-reveal style={{ "--d": "400ms" } as CSSProperties}>
          {t.lead}
        </p>
      </section>
      <div className="join" data-reveal style={{ "--d": "500ms" } as CSSProperties}>
        <Join t={t} />
      </div>
    </div>
  );
}
