import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Saira } from "next/font/google";
import { MotionRoot } from "@/components/ui";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { getDict, isLocale, locales } from "@/lib/i18n";
import "@/styles/proteri.css";
import "@/styles/motion.css";
import "@/styles/sections.css";
import "@/styles/pages.css";

// Brand wordmark font: Saira at its widest, closest free match to the logo's extended squared letters.
const brand = Saira({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-brand", display: "swap" });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  return {
    title: { default: d.meta.title, template: "%s · Proteri" },
    description: d.meta.description,
    icons: { icon: "/icon.svg" },
    openGraph: { title: "Proteri", description: d.meta.description, type: "website", locale },
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={brand.variable}>
      <body>
        <Nav locale={locale} t={d.nav} />
        <main>{children}</main>
        <Footer locale={locale} t={d.footer} />
        <MotionRoot />
      </body>
    </html>
  );
}
