"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Sparkles, Terminal } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import { TEMPLATE_MODES, portfolioData, type TemplateMode } from "@/data/portfolio";

const sections = [
  { id: "top", label: "intro" },
  { id: "work", label: "projects" },
  { id: "skills", label: "stack" },
  { id: "journey", label: "journey" },
  { id: "about-note", label: "about" },
];

function TemplateDropdown({ dark }: { dark?: boolean }) {
  const { mode, setMode, toggleMode } = useTemplate();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const activeMeta = TEMPLATE_MODES.find((m) => m.id === mode) ?? TEMPLATE_MODES[0];
  const coreModes = TEMPLATE_MODES.filter((m) => m.group === "core");
  const funkyModes = TEMPLATE_MODES.filter((m) => m.group === "funky");

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1.5">
      {/* Quick 1-click toggle for Creative vs Professional */}
      <div
        className={`hidden items-center rounded-xl border p-0.5 font-mono text-[11px] xl:inline-flex ${
          dark ? "border-white/15 bg-white/5 text-white/80" : "border-[#141316]/15 bg-white/85 text-[#4a484f]"
        }`}
        role="group"
        aria-label="Quick mode switch"
      >
        {coreModes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-lg px-2 py-1 transition-colors ${
              mode === t.id
                ? dark
                  ? "bg-white text-black font-semibold"
                  : "bg-[#141316] text-white font-semibold"
                : "hover:opacity-80"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
          dark
            ? "border-white/20 bg-white/10 text-white hover:border-white/50"
            : "border-[#141316]/20 bg-white/90 text-[#141316] shadow-xs hover:border-[#6b4fd8]"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5 opacity-80" />
        <span>{activeMeta.label}</span>
        <ChevronDown className={`h-3.5 w-3.5 opacity-70 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <button
        type="button"
        onClick={toggleMode}
        title="Next template (Shift+M)"
        className={`hidden rounded-xl border px-2 py-1.5 font-mono text-[11px] sm:inline-flex ${
          dark
            ? "border-white/15 bg-white/5 text-white/80 hover:text-white"
            : "border-[#141316]/15 bg-white/80 text-[#4a484f] hover:text-[#141316]"
        }`}
      >
        Next &rarr;
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-11 z-50 w-72 rounded-2xl border border-[#141316]/20 bg-white p-3 text-left text-[#141316] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.4)]"
        >
          <p className="mb-1.5 px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8e8c95]">
            Core Modes (2)
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {coreModes.map((t) => (
              <button
                key={t.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setMode(t.id);
                  setOpen(false);
                }}
                className={`rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                  mode === t.id
                    ? "bg-[#141316] font-semibold text-white"
                    : "bg-[#f6f5f2] text-[#141316] hover:bg-[#efebfc]"
                }`}
              >
                <div>{t.label}</div>
                <div className={`text-[10px] ${mode === t.id ? "text-white/75" : "text-[#8e8c95]"}`}>
                  {t.tag}
                </div>
              </button>
            ))}
          </div>

          <p className="mb-1.5 mt-3 px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6b4fd8]">
            Funky &amp; Animated (6)
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {funkyModes.map((t) => (
              <button
                key={t.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setMode(t.id);
                  setOpen(false);
                }}
                className={`rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                  mode === t.id
                    ? "bg-[#6b4fd8] font-semibold text-white"
                    : "border border-[#e8e6e2] bg-white text-[#141316] hover:border-[#6b4fd8]"
                }`}
              >
                <div>{t.label}</div>
                <div className={`text-[10px] ${mode === t.id ? "text-white/80" : "text-[#8e8c95]"}`}>
                  {t.tag}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const DARK_MODES: TemplateMode[] = ["terminal", "matrix", "space"];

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
  ];

  const isDark = DARK_MODES.includes(mode);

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

          <TemplateDropdown />
        </div>
      </header>
    );
  }

  if (mode === "creative") {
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
              className="hidden items-center gap-1.5 rounded-xl border border-[#141316]/15 bg-white/85 px-2.5 py-2 font-mono text-[11px] text-[#4a484f] shadow-sm backdrop-blur-md transition-colors hover:border-[#6b4fd8] hover:text-[#141316] md:inline-flex"
              title="Command Palette (Cmd/Ctrl+K)"
            >
              <Terminal className="h-3.5 w-3.5 text-[#6b4fd8]" />
              <span>⌘K</span>
            </button>

            <TemplateDropdown />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md ${
        isDark
          ? "border-white/10 bg-black/75 text-white"
          : mode === "retro"
            ? "border-[#808080] bg-[#c0c0c0] text-black"
            : mode === "nature"
              ? "border-[#2f6f44]/20 bg-[#f2f7f0]/90 text-[#173324]"
              : "border-[#111111] bg-[#f3f0e6]/95 text-[#111111]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link href="/" className="font-mono text-xs font-bold tracking-wider">
          {portfolioData.personal.name}
        </Link>

        <nav className="flex items-center gap-4 font-mono text-xs" aria-label="Primary">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:underline ${active ? "font-bold underline underline-offset-4" : "opacity-80"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className={`hidden rounded-xl border px-2 py-1.5 font-mono text-[11px] md:inline-flex ${
              isDark ? "border-white/15 bg-white/5 text-white/80" : "border-black/15 bg-white/70 text-black/80"
            }`}
            title="Command Palette (Cmd/Ctrl+K)"
          >
            ⌘K
          </button>
          <TemplateDropdown dark={isDark} />
        </div>
      </div>
    </header>
  );
}
