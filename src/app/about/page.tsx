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
          <h1 className="mt-2 font-serif text-4xl font-semibold text-stone-950">Background &amp; Interests</h1>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">{portfolioData.about.professional}</p>
          <div className="mt-6 space-y-4 border-t border-stone-300 pt-6 text-stone-700">
            {portfolioData.about.creative.map((p, i) => (
              <p key={i} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8 border-t border-stone-300 pt-6 text-sm text-stone-700">
            <strong className="text-stone-950">Hobbies &amp; Interests:</strong>{" "}
            {portfolioData.hobbies.join(" · ")}
          </div>
          <div className="mt-4 text-sm text-stone-700">
            <strong className="text-stone-950">LeetCode:</strong>{" "}
            <a href={portfolioData.personal.leetcode} target="_blank" rel="noopener noreferrer" className="underline">
              leetcode.com/u/{portfolioData.personal.leetcodeHandle}
            </a>
          </div>
        </div>
      </main>
    );
  }

  if (mode === "terminal" || mode === "pipeline" || mode === "matrix" || mode === "space" || mode === "arcade") {
    return (
      <main className="min-h-screen bg-[#07090d] px-4 py-10 font-mono text-xs text-[#c9d1d9] sm:px-6">
        <div className="mx-auto max-w-4xl border border-[#30363d] bg-[#0d1117] p-6">
          <p className="text-[#3fb950]">jayantha@blr:~$ cat ~/about.md</p>
          <div className="mt-4 space-y-3 leading-relaxed">
            {portfolioData.about.creative.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="border-t border-[#30363d] pt-3 text-[#58a6ff]">
              HOBBIES: {portfolioData.hobbies.join(" | ")}
            </p>
            <p>
              LEETCODE:{" "}
              <a href={portfolioData.personal.leetcode} target="_blank" rel="noopener noreferrer" className="text-[#3fb950] underline">
                {portfolioData.personal.leetcode}
              </a>
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (mode === "brutalist") {
    return (
      <main className="min-h-screen bg-[#f3f0e6] px-4 py-10 text-[#111111] sm:px-6">
        <div className="mx-auto max-w-4xl border-4 border-[#111111] bg-white p-6 shadow-[8px_8px_0_#111111]">
          <h1 className="border-b-4 border-[#111111] pb-2 font-display text-4xl font-extrabold uppercase">
            About Me
          </h1>
          <div className="mt-5 space-y-4 text-base font-medium">
            {portfolioData.about.creative.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="border-t-2 border-[#111111] pt-3 font-mono text-xs font-bold uppercase">
              HOBBIES: {portfolioData.hobbies.join(" / ")}
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (mode === "retro") {
    return (
      <main className="min-h-screen bg-[#008080] px-4 py-8 font-mono text-xs text-black">
        <div className="mx-auto max-w-4xl border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] p-1">
          <div className="bg-[#000080] px-3 py-1.5 font-bold text-white">About_Me.txt — Notepad</div>
          <div className="m-1.5 space-y-3 border-2 border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-white p-5">
            {portfolioData.about.creative.map((p, i) => (
              <p key={i} className="leading-relaxed">{p}</p>
            ))}
            <p><strong>Hobbies:</strong> {portfolioData.hobbies.join(", ")}</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="dot-paper min-h-screen bg-[#ffffff] px-4 py-12 text-[#141316] sm:px-6">
      <div className="sketch-box mx-auto max-w-4xl border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 sm:p-8">
        <span className="font-hand text-2xl font-bold text-[#6b4fd8]">a note about me</span>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Off the Clock &amp; Beyond Code</h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4a484f]">
          {portfolioData.about.creative.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#e8e6e2] pt-5">
          <span className="font-hand text-lg font-bold text-[#6b4fd8]">hobbies:</span>
          {portfolioData.hobbies.map((h) => (
            <span key={h} className="sketch-pill border border-[#141316]/15 bg-white px-3 py-1 font-mono text-xs">
              {h}
            </span>
          ))}
          <a
            href={portfolioData.personal.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-pill bg-[#6b4fd8] px-3 py-1 font-mono text-xs text-white"
          >
            LeetCode @{portfolioData.personal.leetcodeHandle} ↗
          </a>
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
