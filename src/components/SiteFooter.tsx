"use client";

import Link from "next/link";
import { useTemplate } from "./TemplateProvider";
import { portfolioData, type TemplateMode } from "@/data/portfolio";

const DARK_MODES: TemplateMode[] = ["terminal", "pipeline", "matrix", "space", "arcade"];

export function SiteFooter() {
  const { mode } = useTemplate();

  if (mode === "retro") {
    return null;
  }

  const isDark = DARK_MODES.includes(mode);

  return (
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
  );
}
