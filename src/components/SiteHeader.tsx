"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import { portfolioData } from "@/data/portfolio";

const sections = [
  { id: "top", label: "intro" },
  { id: "work", label: "projects" },
  { id: "skills", label: "stack" },
  { id: "journey", label: "journey" },
  { id: "about-note", label: "note" },
];

export function SiteHeader() {
  const { mode, setMode, setPaletteOpen } = useTemplate();
  const pathname = usePathname();
  const [scrollPct, setScrollPct] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setScrollPct(pct);

      if (pathname === "/") {
        let current = 0;
        sections.forEach((sec, i) => {
          const el = document.getElementById(sec.id);
          if (el && el.getBoundingClientRect().top <= 220) {
            current = i;
          }
        });
        setActiveIndex(current);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/projects/", label: "Projects" },
    { href: "/about/", label: "About" },
    { href: "/resume/", label: "Resume" },
  ];

  if (mode === "professional") {
    return (
      <header className="sticky top-0 z-40 border-b border-stone-300/90 bg-[#faf9f6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <Link href="/" className="font-serif text-lg font-semibold tracking-tight text-stone-950">
            {portfolioData.personal.name}
          </Link>

          <nav className="flex items-center gap-6 text-sm font-medium text-stone-600" aria-label="Primary">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors hover:text-stone-950 ${
                    active ? "text-stone-950 underline decoration-stone-900 underline-offset-4" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            className="inline-flex rounded-md border border-stone-300 bg-stone-100 p-0.5 text-xs font-medium"
            role="group"
            aria-label="Portfolio template mode"
          >
            <button
              type="button"
              onClick={() => setMode("creative")}
              className="rounded-sm px-2.5 py-1 text-stone-600 transition-colors hover:text-stone-950"
            >
              Creative
            </button>
            <button
              type="button"
              onClick={() => setMode("professional")}
              className="rounded-sm bg-stone-900 px-2.5 py-1 text-white"
              aria-pressed="true"
            >
              Professional
            </button>
          </div>
        </div>
      </header>
    );
  }

  const activeSection = sections[activeIndex] ?? sections[0];
  const nibX = 8 + scrollPct * 104;

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* Floating Frosted Sketch-Rail Bar */}
        <div className="pointer-events-auto flex min-w-0 items-center gap-3 rounded-2xl border border-[#141316]/15 bg-white/85 px-3.5 py-2 shadow-[0_10px_30px_-14px_rgba(20,19,22,0.28)] backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2 font-display text-sm font-bold tracking-tight text-[#141316]">
            <svg className="h-5 w-5" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="#141316" />
              <path d="M8 22 C12 11 18 23 24 10" fill="none" stroke="#9b85f5" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">jayantha</span>
          </Link>

          <span className="h-5 w-px bg-[#141316]/12" aria-hidden="true" />

          {/* Live Section Counter + Handwritten Label + SVG Progress Nib */}
          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="font-mono text-[11px] tabular-nums text-[#141316]">
                0{activeIndex + 1}
                <span className="text-[#8e8c95]">/05</span>
              </span>
              <span className="font-hand text-lg font-bold leading-none text-[#6b4fd8]">
                {pathname === "/" ? activeSection.label : pathname.replaceAll("/", "") || "page"}
              </span>
            </div>

            <svg width="120" height="16" viewBox="0 0 120 16" className="overflow-visible" aria-hidden="true">
              <path
                d="M 8 8 Q 35 4, 60 8 T 112 8"
                fill="none"
                stroke="#e8e6e2"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M 8 8 Q 35 4, 60 8 T 112 8"
                fill="none"
                stroke="#141316"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="110"
                strokeDashoffset={110 - scrollPct * 110}
              />
              <circle
                cx={nibX}
                cy="8"
                r="4.5"
                fill="#6b4fd8"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </svg>
          </div>

          <span className="hidden h-5 w-px bg-[#141316]/12 md:block" aria-hidden="true" />

          <nav className="flex items-center gap-3.5 text-xs font-medium text-[#4a484f]" aria-label="Primary">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors hover:text-[#6b4fd8] ${
                    active ? "font-semibold text-[#141316] underline decoration-[#6b4fd8] decoration-2 underline-offset-4" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Controls: Cmd+K & Template Switcher */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center gap-1.5 rounded-xl border border-[#141316]/15 bg-white/85 px-2.5 py-2 font-mono text-[11px] text-[#4a484f] shadow-sm backdrop-blur-md transition-colors hover:border-[#6b4fd8] hover:text-[#141316] sm:inline-flex"
            title="Command Palette (Cmd/Ctrl+K)"
          >
            <Terminal className="h-3.5 w-3.5 text-[#6b4fd8]" />
            <span>⌘K</span>
          </button>

          <div
            className="inline-flex rounded-xl border border-[#141316]/15 bg-white/85 p-1 text-xs font-medium shadow-sm backdrop-blur-md"
            role="group"
            aria-label="Portfolio template mode"
          >
            <button
              type="button"
              onClick={() => setMode("creative")}
              className="rounded-lg bg-[#141316] px-2.5 py-1 text-white"
              aria-pressed="true"
            >
              Creative
            </button>
            <button
              type="button"
              onClick={() => setMode("professional")}
              className="rounded-lg px-2.5 py-1 text-[#4a484f] transition-colors hover:text-[#141316]"
            >
              Professional
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
