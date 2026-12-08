"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import { TEMPLATE_MODES, portfolioData, type TemplateMode } from "@/data/portfolio";

const sections = [
  { id: "top", label: "intro" },
  { id: "work", label: "projects" },
  { id: "skills", label: "stack" },
  { id: "journey", label: "journey" },
  { id: "about-note", label: "note" },
];

function ModeSwitcher({ variant }: { variant: TemplateMode }) {
  const { mode, setMode } = useTemplate();

  const wrapperClass: Record<TemplateMode, string> = {
    creative:
      "inline-flex items-center rounded-xl border border-[#141316]/15 bg-white/90 p-0.5 text-[11px] font-medium shadow-sm backdrop-blur-md",
    professional:
      "inline-flex items-center rounded-md border border-stone-300 bg-stone-100 p-0.5 text-[11px] font-medium",
    terminal:
      "inline-flex items-center border border-[#30363d] bg-[#0d1117] p-0.5 font-mono text-[11px]",
    brutalist:
      "inline-flex items-center border-2 border-[#111111] bg-white p-0.5 font-mono text-[11px] font-bold uppercase",
    retro:
      "inline-flex items-center border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] p-0.5 font-mono text-[11px]",
  };

  const activeBtnClass: Record<TemplateMode, string> = {
    creative: "rounded-lg bg-[#141316] text-white",
    professional: "rounded-sm bg-stone-900 text-white",
    terminal: "bg-[#3fb950] font-bold text-[#07090d]",
    brutalist: "bg-[#ffe600] text-[#111111]",
    retro: "bg-[#000080] font-bold text-white",
  };

  const idleBtnClass: Record<TemplateMode, string> = {
    creative: "rounded-lg text-[#4a484f] hover:text-[#141316]",
    professional: "rounded-sm text-stone-600 hover:text-stone-950",
    terminal: "text-[#8b949e] hover:text-[#c9d1d9]",
    brutalist: "text-[#111111] hover:bg-[#f3f0e6]",
    retro: "text-black hover:bg-[#dfdfdf]",
  };

  return (
    <>
      {/* Desktop multi-mode pill bar */}
      <div
        className={`hidden md:inline-flex ${wrapperClass[variant]}`}
        role="group"
        aria-label="Portfolio template mode"
      >
        {TEMPLATE_MODES.map((t) => {
          const isActive = mode === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              title={t.tag}
              aria-pressed={isActive}
              className={`px-2.5 py-1 transition-colors ${
                isActive ? activeBtnClass[variant] : idleBtnClass[variant]
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Compact mobile select */}
      <label className="md:hidden">
        <span className="sr-only">Portfolio template mode</span>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as TemplateMode)}
          className={`px-2 py-1.5 text-xs font-medium outline-none ${
            variant === "terminal"
              ? "border border-[#30363d] bg-[#0d1117] text-[#3fb950]"
              : variant === "brutalist"
                ? "border-2 border-[#111111] bg-[#ffe600] text-[#111111]"
                : variant === "retro"
                  ? "border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] text-black"
                  : "rounded-lg border border-stone-300 bg-white text-stone-900"
          }`}
        >
          {TEMPLATE_MODES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

export function SiteHeader() {
  const { mode, setPaletteOpen } = useTemplate();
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
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/" className="font-serif text-lg font-semibold tracking-tight text-stone-950">
            {portfolioData.personal.name}
          </Link>

          <nav className="flex items-center gap-5 text-sm font-medium text-stone-600" aria-label="Primary">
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

          <ModeSwitcher variant="professional" />
        </div>
      </header>
    );
  }

  if (mode === "terminal") {
    return (
      <header className="sticky top-0 z-40 border-b border-[#30363d] bg-[#07090d]/95 font-mono text-xs backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <Link href="/" className="font-bold text-[#3fb950]">
            jayantha@blr:~$
          </Link>

          <nav className="flex items-center gap-4 text-[#8b949e]" aria-label="Primary">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`hover:text-[#3fb950] ${active ? "text-[#3fb950] underline underline-offset-4" : ""}`}
                >
                  ./{item.label.toLowerCase()}
                </Link>
              );
            })}
          </nav>

          <ModeSwitcher variant="terminal" />
        </div>
      </header>
    );
  }

  if (mode === "brutalist") {
    return (
      <header className="sticky top-0 z-40 border-b-4 border-[#111111] bg-[#f3f0e6]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="font-display text-sm font-extrabold uppercase tracking-tight">
            {portfolioData.personal.name}
          </Link>

          <nav className="flex items-center gap-4 font-mono text-xs font-bold uppercase" aria-label="Primary">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-1.5 py-0.5 ${active ? "bg-[#ffe600]" : "hover:bg-[#ffe600]"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <ModeSwitcher variant="brutalist" />
        </div>
      </header>
    );
  }

  if (mode === "retro") {
    return (
      <header className="sticky top-0 z-40 border-b-2 border-[#808080] bg-[#c0c0c0] font-mono text-xs text-black">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2">
          <Link href="/" className="font-bold">
            C:\JAYANTHA
          </Link>

          <nav className="flex items-center gap-3" aria-label="Primary">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border px-2 py-0.5 ${
                    active
                      ? "border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-[#dfdfdf] font-bold"
                      : "border-transparent hover:border-[#808080]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <ModeSwitcher variant="retro" />
        </div>
      </header>
    );
  }

  // Creative (Sketchbook & Lab) default
  const activeSection = sections[activeIndex] ?? sections[0];
  const nibX = 8 + scrollPct * 104;

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
        <div className="pointer-events-auto flex min-w-0 items-center gap-3 rounded-2xl border border-[#141316]/15 bg-white/85 px-3.5 py-2 shadow-[0_10px_30px_-14px_rgba(20,19,22,0.28)] backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2 font-display text-sm font-bold tracking-tight text-[#141316]">
            <svg className="h-5 w-5" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="#141316" />
              <path d="M8 22 C12 11 18 23 24 10" fill="none" stroke="#9b85f5" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">jayantha</span>
          </Link>

          <span className="h-5 w-px bg-[#141316]/12" aria-hidden="true" />

          <div className="hidden items-center gap-2.5 lg:flex">
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="font-mono text-[11px] tabular-nums text-[#141316]">
                0{activeIndex + 1}
                <span className="text-[#8e8c95]">/05</span>
              </span>
              <span className="font-hand text-lg font-bold leading-none text-[#6b4fd8]">
                {pathname === "/" ? activeSection.label : pathname.replaceAll("/", "") || "page"}
              </span>
            </div>

            <svg width="110" height="16" viewBox="0 0 120 16" className="overflow-visible" aria-hidden="true">
              <path d="M 8 8 Q 35 4, 60 8 T 112 8" fill="none" stroke="#e8e6e2" strokeWidth="2.5" strokeLinecap="round" />
              <path
                d="M 8 8 Q 35 4, 60 8 T 112 8"
                fill="none"
                stroke="#141316"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="110"
                strokeDashoffset={110 - scrollPct * 110}
              />
              <circle cx={nibX} cy="8" r="4.5" fill="#6b4fd8" stroke="#ffffff" strokeWidth="2" />
            </svg>
          </div>

          <span className="hidden h-5 w-px bg-[#141316]/12 lg:block" aria-hidden="true" />

          <nav className="flex items-center gap-3 text-xs font-medium text-[#4a484f]" aria-label="Primary">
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

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center gap-1.5 rounded-xl border border-[#141316]/15 bg-white/85 px-2.5 py-2 font-mono text-[11px] text-[#4a484f] shadow-sm backdrop-blur-md transition-colors hover:border-[#6b4fd8] hover:text-[#141316] xl:inline-flex"
            title="Command Palette (Cmd/Ctrl+K)"
          >
            <Terminal className="h-3.5 w-3.5 text-[#6b4fd8]" />
            <span>⌘K</span>
          </button>

          <ModeSwitcher variant="creative" />
        </div>
      </div>
    </header>
  );
}
