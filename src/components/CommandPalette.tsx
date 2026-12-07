"use client";

import { useRouter } from "next/navigation";
import { useTemplate } from "./TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, setMode } = useTemplate();
  const router = useRouter();

  if (!paletteOpen) return null;

  const go = (path: string) => {
    setPaletteOpen(false);
    router.push(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-xs"
      onClick={() => setPaletteOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg border-2 border-lime-400 bg-[#0d0f10] p-4 font-mono text-sm text-zinc-100 shadow-[6px_6px_0_#a3e635]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2 text-xs text-zinc-400">
          <span>COMMAND_PALETTE // NAVIGATE OR SWITCH MODE</span>
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            className="border border-zinc-700 px-1.5 py-0.5 text-zinc-300 hover:border-lime-400"
          >
            ESC
          </button>
        </div>

        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => go("/")}
            className="flex w-full items-center justify-between border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-left hover:border-lime-400 hover:text-lime-300"
          >
            <span>cd ~/home</span>
            <span className="text-xs text-zinc-500">/</span>
          </button>
          <button
            type="button"
            onClick={() => go("/projects/")}
            className="flex w-full items-center justify-between border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-left hover:border-lime-400 hover:text-lime-300"
          >
            <span>ls ~/projects (3 featured)</span>
            <span className="text-xs text-zinc-500">/projects</span>
          </button>
          {portfolioData.projects.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(`/projects/${p.slug}/`)}
              className="flex w-full items-center justify-between border border-zinc-800 bg-zinc-900/40 px-3 py-1.5 text-left text-xs hover:border-lime-400 hover:text-lime-300"
            >
              <span>open {p.code}</span>
              <span className="text-zinc-500">/projects/{p.slug}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => go("/about/")}
            className="flex w-full items-center justify-between border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-left hover:border-lime-400 hover:text-lime-300"
          >
            <span>cat ~/about.md</span>
            <span className="text-xs text-zinc-500">/about</span>
          </button>
          <button
            type="button"
            onClick={() => go("/resume/")}
            className="flex w-full items-center justify-between border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-left hover:border-lime-400 hover:text-lime-300"
          >
            <span>open ~/resume.pdf</span>
            <span className="text-xs text-zinc-500">/resume</span>
          </button>
        </div>

        <div className="mt-3 flex gap-2 border-t border-zinc-800 pt-3 text-xs">
          <button
            type="button"
            onClick={() => {
              setMode("creative");
              setPaletteOpen(false);
            }}
            className="flex-1 border border-lime-400 bg-lime-400/10 py-1.5 text-lime-300 hover:bg-lime-400 hover:text-zinc-950"
          >
            Mode: Creative
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("professional");
              setPaletteOpen(false);
            }}
            className="flex-1 border border-zinc-700 py-1.5 text-zinc-300 hover:border-zinc-400"
          >
            Mode: Professional
          </button>
        </div>
      </div>
    </div>
  );
}
