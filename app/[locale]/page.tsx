import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Story from "@/components/sections/Story";
import Features from "@/components/sections/Features";
import Value from "@/components/sections/Value";
import Steps from "@/components/sections/Steps";
import Audience from "@/components/sections/Audience";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import { getDict, type Locale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = locale as Locale;
  const d = getDict(l);

  return (
    <>
      <Hero locale={l} t={d.hero} />
      <Marquee items={d.marquee} />
      <Story t={d.story} />
      <Features t={d.features} />
      <Value locale={l} t={d.value} />
      <Steps t={d.steps} />
      <Audience t={d.audience} />
      <Faq title={d.faq.title} items={d.faq.items} />
      <Contact locale={l} t={d.cta} c={d.contact} />
    </>
  );
}
