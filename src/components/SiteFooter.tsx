"use client";

import Link from "next/link";
import { useTemplate } from "./TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export function SiteFooter() {
  const { mode } = useTemplate();

  if (mode === "retro") {
    return null; // Retro OS uses its own fixed taskbar
  }

  if (mode === "professional") {
    return (
      <footer className="border-t border-stone-300 bg-[#faf9f6] py-8 text-xs text-stone-500">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5">
          <span>
            &copy; {new Date().getFullYear()} {portfolioData.personal.name}
          </span>
          <div className="flex gap-5">
            <Link href="/projects/" className="hover:text-stone-900">
              Projects
            </Link>
            <Link href="/about/" className="hover:text-stone-900">
              About
            </Link>
            <Link href="/resume/" className="hover:text-stone-900">
              Resume
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  if (mode === "terminal") {
    return (
      <footer className="border-t border-[#30363d] bg-[#07090d] py-6 font-mono text-xs text-[#8b949e]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>
            [EOF] &copy; {new Date().getFullYear()} {portfolioData.personal.name}
          </span>
          <span>Cmd/Ctrl+K palette &middot; Shift+M cycle template</span>
        </div>
      </footer>
    );
  }

  if (mode === "brutalist") {
    return (
      <footer className="border-t-4 border-[#111111] bg-[#111111] py-7 font-mono text-xs text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>
            &copy; {new Date().getFullYear()} {portfolioData.personal.name.toUpperCase()}
          </span>
          <span className="text-[#ffe600]">SHIFT+M TO CYCLE TEMPLATES</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#e8e6e2] bg-[#f6f5f2] py-8 font-mono text-xs text-[#4a484f]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <span>
          &copy; {new Date().getFullYear()} {portfolioData.personal.name} &middot; {portfolioData.personal.location}
        </span>
        <span className="text-[#8e8c95]">
          <kbd className="rounded border border-[#141316]/20 bg-white px-1.5 py-0.5 text-[#141316]">Cmd/Ctrl+K</kbd>{" "}
          palette &middot;{" "}
          <kbd className="rounded border border-[#141316]/20 bg-white px-1.5 py-0.5 text-[#141316]">Shift+M</kbd>{" "}
          cycle 5 modes
        </span>
      </div>
    </footer>
  );
}
