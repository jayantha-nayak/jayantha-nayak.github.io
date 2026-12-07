import type { Metadata } from "next";
import { Inter, Newsreader, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { TemplateProvider } from "@/components/TemplateProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CommandPalette } from "@/components/CommandPalette";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.title}`,
  description: portfolioData.about.professional,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${mono.variable} ${space.variable}`}>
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
