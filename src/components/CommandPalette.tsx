"use client";

import { useRouter } from "next/navigation";
import { useTemplate } from "./TemplateProvider";
import { TEMPLATE_MODES, portfolioData } from "@/data/portfolio";

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, mode, setMode } = useTemplate();
  const router = useRouter();

  if (!paletteOpen) return null;

  const go = (path: string) => {
    setPaletteOpen(false);
    router.push(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#141316]/50 px-4 pt-20 backdrop-blur-xs"
      onClick={() => setPaletteOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="sketch-box max-h-[85vh] w-full max-w-lg overflow-y-auto border-2 border-[#141316] bg-white p-5 font-mono text-sm text-[#141316] shadow-[0_24px_48px_-18px_rgba(20,19,22,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between border-b border-[#e8e6e2] pb-2.5 text-xs text-[#8e8c95]">
          <span>COMMAND PALETTE // NAVIGATE &amp; TEMPLATES</span>
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            className="rounded border border-[#141316]/20 px-1.5 py-0.5 text-[#141316] hover:border-[#6b4fd8]"
          >
            ESC
          </button>
        </div>

        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => go("/")}
            className="flex w-full items-center justify-between rounded-lg border border-[#e8e6e2] bg-[#f6f5f2] px-3 py-2 text-left hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
          >
            <span>cd ~/home</span>
            <span className="text-xs text-[#8e8c95]">/</span>
          </button>
          <button
            type="button"
            onClick={() => go("/projects/")}
            className="flex w-full items-center justify-between rounded-lg border border-[#e8e6e2] bg-[#f6f5f2] px-3 py-2 text-left hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
          >
            <span>ls ~/projects (3 featured)</span>
            <span className="text-xs text-[#8e8c95]">/projects</span>
          </button>
          {portfolioData.projects.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(`/projects/${p.slug}/`)}
              className="flex w-full items-center justify-between rounded-lg border border-[#e8e6e2] bg-white px-3 py-1.5 text-left text-xs hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
            >
              <span>open {p.code}</span>
              <span className="text-[#8e8c95]">/projects/{p.slug}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => go("/about/")}
            className="flex w-full items-center justify-between rounded-lg border border-[#e8e6e2] bg-[#f6f5f2] px-3 py-2 text-left hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
          >
            <span>cat ~/about.md</span>
            <span className="text-xs text-[#8e8c95]">/about</span>
          </button>
          <a
            href={portfolioData.personal.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-lg border border-[#e8e6e2] bg-[#f6f5f2] px-3 py-2 text-left hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
          >
            <span>open leetcode/@{portfolioData.personal.leetcodeHandle}</span>
            <span className="text-xs text-[#8e8c95]">external ↗</span>
          </a>
        </div>

        <div className="mt-4 border-t border-[#e8e6e2] pt-3">
          <p className="mb-2 text-[11px] text-[#8e8c95]">SWITCH PROFILE TEMPLATE</p>
          <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            {TEMPLATE_MODES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setMode(t.id);
                  setPaletteOpen(false);
                }}
                className={`rounded-lg px-2.5 py-2 text-left transition-colors ${
                  mode === t.id
                    ? "bg-[#6b4fd8] font-medium text-white"
                    : "border border-[#141316]/20 text-[#141316] hover:bg-[#f6f5f2]"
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
      </div>
    </div>
  );
}
