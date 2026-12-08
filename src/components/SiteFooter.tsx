"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import { portfolioData, type TemplateMode } from "@/data/portfolio";

const DARK_MODES: TemplateMode[] = ["terminal", "matrix", "space"];

export function SiteFooter() {
  const { mode } = useTemplate();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (mode === "retro") {
    return null;
  }

  const isDark = DARK_MODES.includes(mode);

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className={`fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-lg transition-transform hover:-translate-y-0.5 ${
            isDark
              ? "border-white/25 bg-[#121622] text-white"
              : "border-[#141316]/20 bg-white text-[#141316]"
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <footer
        className={`border-t py-8 font-mono text-xs ${
          isDark
            ? "border-white/10 bg-[#05070c] text-slate-400"
            : mode === "nature"
              ? "border-[#2f6f44]/20 bg-[#e3efe0] text-[#173324]"
              : "border-stone-300 bg-[#faf9f6] text-stone-500"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>
            &copy; {new Date().getFullYear()} {portfolioData.personal.name} &middot; {portfolioData.personal.location}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/projects/" className="hover:underline">
              Projects
            </Link>
            <Link href="/about/" className="hover:underline">
              About
            </Link>
            <a href={portfolioData.personal.leetcode} target="_blank" rel="noopener noreferrer" className="hover:underline">
              LeetCode
            </a>
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
              GitHub
            </a>
            <span className="opacity-70">Cmd/Ctrl+K palette &middot; Shift+M next template</span>
          </div>
        </div>
      </footer>
    </>
  );
}
