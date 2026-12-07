import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Geist_Mono,
  Caveat,
  Newsreader,
} from "next/font/google";
import "./globals.css";
import { TemplateProvider } from "@/components/TemplateProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CommandPalette } from "@/components/CommandPalette";
import { portfolioData } from "@/data/portfolio";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} · ${portfolioData.personal.title}`,
  description: portfolioData.about.professional,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${geistMono.variable} ${caveat.variable} ${newsreader.variable}`}
    >
      <body className="font-sans antialiased">
        <TemplateProvider>
          <SiteHeader />
          <CommandPalette />
          {children}
          <SiteFooter />
        </TemplateProvider>
      </body>
    </html>
  );
}
