"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, FileText, Gamepad2, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ArcadeHome() {
  const [stage, setStage] = useState(0);
  const current = portfolioData.projects[stage] ?? portfolioData.projects[0];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#10041e] font-mono text-cyan-100 selection:bg-fuchsia-500 selection:text-white">
      {/* Animated Retro Synth Horizon Sun & Scrolling Grid */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-72 overflow-hidden opacity-55">
        <div
          className="synth-grid h-full w-full"
          style={{ transform: "perspective(360px) rotateX(55deg)", transformOrigin: "bottom" }}
        />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Arcade Cabinet Header */}
        <section className="border-2 border-fuchsia-500 bg-[#18082e]/90 p-6 shadow-[0_0_32px_rgba(217,70,239,0.35)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-2 text-fuchsia-300">
              <Gamepad2 className="h-4 w-4" /> PLAYER_1: {portfolioData.personal.name.toUpperCase()}
            </span>
            <span className="text-amber-300">HI-SCORE: 95% VALIDATION_SAVED</span>
          </div>

          <h1 className="mt-4 bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text font-display text-4xl font-extrabold uppercase tracking-tight text-transparent sm:text-6xl">
            {portfolioData.personal.name}
          </h1>
          <p className="mt-2 text-sm text-cyan-300">
            LVL 3 DATA &amp; ETL ENGINEER // K8S SECURITY &amp; MICROSERVICES CHALLENGER
          </p>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            {portfolioData.about.professional}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <Link href="/resume/" className="inline-flex items-center gap-1.5 border-2 border-cyan-400 bg-cyan-400 px-4 py-2 font-bold text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.6)]">
              <FileText className="h-3.5 w-3.5" /> START // RESUME
            </Link>
            <Link href="/resume/?print=1" className="inline-flex items-center gap-1.5 border-2 border-fuchsia-400 px-4 py-2 font-bold text-fuchsia-200 hover:bg-fuchsia-500/20">
              <Download className="h-3.5 w-3.5" /> SAVE PDF
            </Link>
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border border-white/25 px-4 py-2 text-white hover:border-amber-300 hover:text-amber-300">
              GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Stage Select: 3 Projects */}
        <section className="mt-8 border-2 border-cyan-400/70 bg-[#140726]/90 p-6 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Zap className="h-4 w-4" /> STAGE SELECT (3 BOSS FIGHTS)
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {portfolioData.projects.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setStage(i)}
                  className={`border px-3 py-1 font-bold transition-all ${
                    stage === i
                      ? "border-amber-300 bg-amber-300 text-slate-950 shadow-[0_0_12px_rgba(252,211,77,0.7)]"
                      : "border-cyan-400/40 text-cyan-200 hover:border-cyan-300"
                  }`}
                >
                  STAGE 0{i + 1}: {p.code}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-fuchsia-500/40 bg-[#0c0318] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-white">{current.name}</h2>
              {current.githubUrl && (
                <a href={current.githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-300 underline">
                  SOURCE CODE ↗
                </a>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">{current.shortDescription}</p>
            <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
              {current.techStack.map((t) => (
                <span key={t} className="border border-fuchsia-400/40 bg-fuchsia-950/50 px-2 py-0.5 text-fuchsia-200">
                  {t}
                </span>
              ))}
            </div>
            <Link href={`/projects/${current.slug}/`} className="mt-4 inline-block text-xs font-bold text-amber-300 underline underline-offset-4">
              ENTER LEVEL SPEC &rarr;
            </Link>
          </div>
        </section>

        {/* Power-Ups (Skills) & Lore (About) */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="border-2 border-fuchsia-500/50 bg-[#140726]/90 p-6 lg:col-span-6">
            <h2 className="text-xs font-bold uppercase text-fuchsia-300">PLAYER LORE // NOTE ABOUT ME</h2>
            <div className="mt-3 space-y-3 text-xs leading-relaxed text-slate-200">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="border-2 border-cyan-400/50 bg-[#140726]/90 p-6 lg:col-span-6">
            <h2 className="text-xs font-bold uppercase text-cyan-300">EQUIPPED INVENTORY (ALL STACKS)</h2>
            <div className="mt-3 space-y-2.5 text-xs">
              {portfolioData.skills.map((g) => (
                <div key={g.category}>
                  <strong className="text-amber-300">{g.category}: </strong>
                  <span className="text-slate-300">{g.items.map((i) => i.name).join(" · ")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
