import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site } from "@/lib/site";
import { MotionRoot } from "@/components/ui";
import "@/styles/proteri.css";
import "@/styles/motion.css";
import "@/styles/sections.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Proteri — Guards your rice. Powered by the sun.", template: "%s · Proteri" },
  description: site.description,
  openGraph: { title: "Proteri", description: site.description, type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <MotionRoot />
      </body>
    </html>
  );
}
