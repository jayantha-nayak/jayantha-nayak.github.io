"use client";

import { useTemplate } from "@/components/TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export default function AboutPage() {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="min-h-screen bg-[#faf9f6] px-5 py-12 text-stone-900">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-500">About</p>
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
    <main className="dot-paper min-h-screen bg-[#ffffff] px-4 py-12 text-[#141316] sm:px-6">
      <div className="sketch-box mx-auto max-w-4xl border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 sm:p-8">
        <span className="font-hand text-2xl font-bold text-[#6b4fd8]">a note about me</span>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Beyond the Resume</h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4a484f]">
          {portfolioData.about.creative.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-8 border-t border-[#e8e6e2] pt-6">
          <h2 className="font-mono text-xs font-semibold text-[#6b4fd8]">CERTIFICATIONS &amp; AWARDS</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {portfolioData.certifications.map((c) => (
              <div key={c.title} className="sketch-pill border border-[#141316]/12 bg-white p-4">
                <span className="font-mono text-[11px] text-[#6b4fd8]">{c.date}</span>
                <h3 className="mt-1 font-display text-base font-bold">{c.title}</h3>
                <p className="mt-1 text-xs text-[#4a484f]">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
