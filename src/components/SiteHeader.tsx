"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, FileText } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export function SiteHeader() {
  const { mode, setMode, setPaletteOpen } = useTemplate();
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/projects/", label: "Projects" },
    { href: "/about/", label: "About" },
    { href: "/resume/", label: "Resume" },
  ];

  if (mode === "professional") {
    return (
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-[#fafaf8]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="font-serif text-lg font-semibold tracking-tight text-stone-900">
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
                    active ? "text-stone-950 underline underline-offset-4" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            className="inline-flex border border-stone-300 bg-stone-100 p-0.5 text-xs font-medium"
            role="group"
            aria-label="Portfolio template mode"
          >
            <button
              type="button"
              onClick={() => setMode("creative")}
              className="px-2.5 py-1 text-stone-600 transition-colors hover:text-stone-950"
            >
              Creative
            </button>
            <button
              type="button"
              onClick={() => setMode("professional")}
              className="bg-stone-900 px-2.5 py-1 text-white"
              aria-pressed="true"
            >
              Professional
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-zinc-800 bg-[#0c0d0e]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 font-mono text-xs sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-wider text-lime-300">
          <span className="inline-block h-2.5 w-2.5 bg-lime-400" aria-hidden="true" />
          <span>~/jayantha</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-zinc-400" aria-label="Primary">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-lime-300 ${
                  active ? "text-lime-300 underline decoration-lime-400 underline-offset-4" : ""
                }`}
              >
                {item.label.toLowerCase()}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center gap-1.5 border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-zinc-300 transition-colors hover:border-lime-400 hover:text-lime-300 sm:inline-flex"
            title="Open Command Palette (Cmd/Ctrl+K)"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>cmd+k</span>
          </button>

          <div
            className="inline-flex border border-zinc-700 bg-zinc-900 p-0.5"
            role="group"
            aria-label="Portfolio template mode"
          >
            <button
              type="button"
              onClick={() => setMode("creative")}
              className="bg-lime-400 px-2.5 py-1 font-bold text-zinc-950"
              aria-pressed="true"
            >
              Creative
            </button>
            <button
              type="button"
              onClick={() => setMode("professional")}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <FileText className="h-3 w-3" />
              <span>Professional</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
