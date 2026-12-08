"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Leaf, Sprout } from "lucide-react";
import { JourneyFlow } from "@/components/JourneyFlow";
import { TravelMap } from "@/components/TravelMap";
import { ContactForm } from "@/components/ContactForm";
import { portfolioData } from "@/data/portfolio";

export function NatureHome() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [season, setSeason] = useState<"spring" | "monsoon">("spring");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const motes = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -0.25 - Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      motes.forEach((m) => {
        m.x += m.vx + Math.sin(t * 0.001 + m.phase) * 0.3;
        m.y += season === "monsoon" ? 1.8 : m.vy;

        if (m.y < -10) m.y = canvas.height + 10;
        if (m.y > canvas.height + 10) m.y = -10;
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        const alpha = 0.35 + 0.35 * Math.sin(t * 0.003 + m.phase);
        ctx.fillStyle =
          season === "monsoon"
            ? `rgba(47, 111, 68, ${alpha})`
            : `rgba(217, 119, 6, ${alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [season]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f2f7f0] text-[#173324] selection:bg-[#2f6f44] selection:text-white">
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0" />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Botanical Hero */}
        <section className="grid items-center gap-8 border-b border-[#2f6f44]/20 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2f6f44]/30 bg-white/80 px-3 py-1 font-mono text-xs text-[#2f6f44]">
                <Sprout className="h-3.5 w-3.5" />
                {portfolioData.personal.location} &bull; Coastal Roots
              </span>
              <button
                type="button"
                onClick={() => setSeason((s) => (s === "spring" ? "monsoon" : "spring"))}
                className="rounded-full border border-[#2f6f44]/30 bg-[#e3efe0] px-3 py-1 font-mono text-xs font-medium text-[#173324] hover:bg-[#d3e7ce]"
              >
                Atmosphere: {season === "spring" ? "Sunlit Pollen" : "Western Ghats Monsoon"} (switch)
              </button>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#12291c] sm:text-6xl">
              {portfolioData.personal.name}
            </h1>
            <p className="mt-2 font-hand text-2xl font-bold text-[#2f6f44] sm:text-3xl">
              cultivating resilient data pipelines, security ecosystems &amp; living language tools
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#2c4d3b]">
              {portfolioData.about.professional}
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
              <a href={portfolioData.personal.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#173324] px-5 py-2.5 text-white hover:bg-[#2f6f44]">
                <Code2 className="h-4 w-4" /> LeetCode @{portfolioData.personal.leetcodeHandle}
              </a>
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#173324]/30 bg-white/85 px-5 py-2.5 text-[#173324] hover:border-[#173324]">
                GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Swaying Botanical SVG Illustration */}
          <div className="flex justify-center lg:col-span-4">
            <svg className="anim-sway h-56 w-56 text-[#2f6f44]" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <path d="M100 185 C98 135, 102 95, 100 35" stroke="#173324" strokeWidth="4" strokeLinecap="round" />
              <path d="M100 140 C65 130, 45 100, 55 75 C80 82, 95 108, 100 140 Z" fill="#4f9d69" fillOpacity="0.85" />
              <path d="M100 118 C135 108, 155 78, 145 52 C120 60, 105 85, 100 118 Z" fill="#2f6f44" fillOpacity="0.9" />
              <path d="M100 85 C72 72, 62 45, 76 28 C95 38, 100 62, 100 85 Z" fill="#84c38e" />
              <circle cx="100" cy="24" r="7" fill="#d97706" />
            </svg>
          </div>
        </section>

        {/* Animated Flowing River Divider */}
        <div className="my-6 overflow-hidden" aria-hidden="true">
          <svg className="h-8 w-full" viewBox="0 0 1200 32" preserveAspectRatio="none">
            <path d="M0 16 Q 150 2, 300 16 T 600 16 T 900 16 T 1200 16" stroke="#84c38e" strokeWidth="2" fill="none" />
            <path d="M0 16 Q 150 2, 300 16 T 600 16 T 900 16 T 1200 16" stroke="#2f6f44" strokeWidth="2" fill="none" className="anim-dash" />
          </svg>
        </div>

        {/* 3 Living Canopy Projects */}
        <section>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-serif text-3xl font-semibold text-[#12291c]">Rooted Projects (3)</h2>
            <Link href="/projects/" className="text-sm font-medium text-[#2f6f44] underline underline-offset-4">
              Full Case Studies &rarr;
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {portfolioData.projects.map((p, idx) => (
              <article
                key={p.slug}
                style={{ animationDelay: `${idx * 0.6}s` }}
                className="anim-float flex flex-col justify-between rounded-3xl border border-[#2f6f44]/25 bg-white/85 p-6 shadow-[0_14px_30px_-20px_rgba(23,51,36,0.35)] backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#2f6f44]">
                    <span className="inline-flex items-center gap-1"><Leaf className="h-3.5 w-3.5" /> {p.code}</span>
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        Repo ↗
                      </a>
                    )}
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#12291c]">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c4d3b]">{p.shortDescription}</p>
                </div>

                <div className="mt-5 border-t border-[#2f6f44]/15 pt-4">
                  <div className="mb-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-[#2f6f44]">
                    {p.techStack.slice(0, 5).map((t) => (
                      <span key={t} className="rounded-full bg-[#e3efe0] px-2.5 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link href={`/projects/${p.slug}/`} className="text-xs font-semibold text-[#173324] underline underline-offset-4">
                    Explore architecture &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Journey Growth Flow */}
        <section className="mt-12">
          <h2 className="mb-5 font-serif text-3xl font-semibold text-[#12291c]">Growth &amp; Journey Flow</h2>
          <JourneyFlow variant="nature" />
        </section>

        {/* Note About Me & Ecosystem Skills */}
        <section className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#2f6f44]/20 bg-white/85 p-6 lg:col-span-6">
            <h2 className="font-serif text-2xl font-semibold text-[#12291c]">A Note About Me</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#2c4d3b]">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {portfolioData.hobbies.map((h) => (
                  <span key={h} className="rounded-full bg-[#e3efe0] px-3 py-1 font-mono text-xs text-[#173324]">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#2f6f44]/20 bg-[#e3efe0]/80 p-6 lg:col-span-6">
            <h2 className="font-serif text-2xl font-semibold text-[#12291c]">Tech Ecosystem</h2>
            <div className="mt-3 space-y-3 text-xs">
              {portfolioData.skills.map((g) => (
                <div key={g.category}>
                  <strong className="text-[#12291c]">{g.category}: </strong>
                  <span className="text-[#2c4d3b]">{g.items.map((i) => i.name).join(" · ")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Travel Map & Direct Message */}
        <section className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TravelMap variant="nature" />
          </div>
          <div className="lg:col-span-5">
            <ContactForm variant="nature" />
          </div>
        </section>
      </main>
    </div>
  );
}
