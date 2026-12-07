"use client";

import { useTemplate } from "@/components/TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export default function AboutPage() {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="min-h-screen bg-[#fafaf8] px-5 py-12 text-stone-900">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">About</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-stone-950">Background &amp; Approach</h1>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">{portfolioData.about.professional}</p>
          <div className="mt-6 space-y-4 border-t border-stone-300 pt-6 text-stone-700">
            {portfolioData.about.creative.map((p, i) => (
              <p key={i} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0c0d0e] px-4 py-12 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-4xl border-2 border-zinc-800 bg-[#111315] p-6 sm:p-8">
        <p className="font-mono text-xs text-lime-400">cat ~/about.md</p>
        <h1 className="mt-2 text-3xl font-bold text-white">A Note About Me</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300">
          {portfolioData.about.creative.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-8 border-t border-zinc-800 pt-6">
          <h2 className="font-mono text-xs text-amber-300">CERTIFICATIONS &amp; AWARDS</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {portfolioData.certifications.map((c) => (
              <div key={c.title} className="border border-zinc-800 bg-zinc-950 p-3.5">
                <span className="font-mono text-[11px] text-lime-400">{c.date}</span>
                <h3 className="mt-1 text-sm font-bold text-white">{c.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
