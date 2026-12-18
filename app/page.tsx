import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Story from "@/components/sections/Story";
import Features from "@/components/sections/Features";
import Value from "@/components/sections/Value";
import Steps from "@/components/sections/Steps";
import Audience from "@/components/sections/Audience";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Features />
        <Value />
        <Steps />
        <Audience />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
