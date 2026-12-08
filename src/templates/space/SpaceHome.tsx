"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Orbit, Rocket } from "lucide-react";
import { JourneyFlow } from "@/components/JourneyFlow";
import { TravelMap } from "@/components/TravelMap";
import { ContactForm } from "@/components/ContactForm";
import { portfolioData } from "@/data/portfolio";

export function SpaceHome() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [warp, setWarp] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);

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

    const stars = Array.from({ length: 180 }, () => ({
      x: (Math.random() - 0.5) * window.innerWidth,
      y: (Math.random() - 0.5) * window.innerHeight,
      z: Math.random() * 1000 + 1,
    }));

    const render = () => {
      ctx.fillStyle = warp ? "rgba(3, 4, 15, 0.25)" : "rgba(3, 4, 15, 0.7)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const speed = warp ? 18 : 2.6;

      stars.forEach((s) => {
        s.z -= speed;
        if (s.z <= 1) {
          s.z = 1000;
          s.x = (Math.random() - 0.5) * canvas.width;
          s.y = (Math.random() - 0.5) * canvas.height;
        }
        const px = cx + (s.x / s.z) * 420;
        const py = cy + (s.y / s.z) * 420;
        const size = Math.max(0.6, (1 - s.z / 1000) * 2.8);

        ctx.fillStyle = warp ? "#93c5fd" : "#e2e8f0";
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [warp]);

  const activeProject = portfolioData.projects[selectedIdx] ?? portfolioData.projects[0];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#03040f] text-slate-100 selection:bg-indigo-400 selection:text-slate-950">
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0" />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Orbital Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-950/60 px-3 py-1 font-mono text-xs text-indigo-300">
              <Rocket className="h-3.5 w-3.5" />
              MISSION_CONTROL // {portfolioData.personal.location}
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {portfolioData.personal.name}
              <span className="mt-1 block bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-2xl font-medium text-transparent sm:text-3xl">
                Navigating Data Galaxies &amp; Cloud Systems
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {portfolioData.about.professional}
            </p>

            <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs">
              <button
                type="button"
                onClick={() => setWarp((w) => !w)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-bold transition-all ${
                  warp
                    ? "border-fuchsia-400 bg-fuchsia-500 text-white shadow-[0_0_24px_rgba(217,70,239,0.6)]"
                    : "border-indigo-400 bg-indigo-600/80 text-white hover:bg-indigo-500"
                }`}
              >
                <Orbit className="h-3.5 w-3.5" />
                {warp ? "Disengage Warp" : "Engage Warp Drive"}
              </button>

              <a href={portfolioData.personal.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-sm hover:border-sky-300">
                <Code2 className="h-3.5 w-3.5" /> LeetCode
              </a>
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-sm hover:border-sky-300">
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Animated CSS Solar System of Projects */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              {/* Outer Orbit */}
              <div className="anim-orbit absolute inset-0 rounded-full border border-indigo-400/25">
                <button
                  type="button"
                  onClick={() => setSelectedIdx(2)}
                  title="ecommerce_microservices"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-emerald-300 bg-emerald-500 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.7)]"
                >
                  E-Com
                </button>
              </div>

              {/* Middle Orbit */}
              <div className="anim-orbit-reverse absolute inset-9 rounded-full border border-sky-400/30">
                <button
                  type="button"
                  onClick={() => setSelectedIdx(1)}
                  title="tulu-model"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-amber-300 bg-amber-400 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-950 shadow-[0_0_15px_rgba(251,191,36,0.7)]"
                >
                  Tulu-NMT
                </button>
              </div>

              {/* Inner Orbit */}
              <div className="anim-orbit absolute inset-20 rounded-full border border-fuchsia-400/35">
                <button
                  type="button"
                  onClick={() => setSelectedIdx(0)}
                  title="k8s_security_assessment"
                  className="absolute -right-5 top-1/2 -translate-y-1/2 rounded-full border border-fuchsia-300 bg-fuchsia-500 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white shadow-[0_0_15px_rgba(217,70,239,0.7)]"
                >
                  K8s-ML
                </button>
              </div>

              {/* Core Star */}
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 font-mono text-xs font-bold text-white shadow-[0_0_40px_rgba(99,102,241,0.85)]">
                JN-CORE
              </div>
            </div>
            <p className="mt-2 font-mono text-[11px] text-indigo-300">
              Click an orbiting satellite to inspect mission telemetry
            </p>
          </div>
        </section>

        {/* Docked Project Telemetry Card */}
        <section className="mt-10 rounded-2xl border border-indigo-400/30 bg-[#080b1f]/85 p-6 backdrop-blur-md">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {portfolioData.projects.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`rounded-full px-3 py-1 transition-colors ${
                    selectedIdx === idx
                      ? "bg-indigo-500 font-bold text-white"
                      : "border border-white/15 text-slate-300 hover:border-indigo-400"
                  }`}
                >
                  {p.code}
                </button>
              ))}
            </div>
            {activeProject.githubUrl && (
              <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-sky-300 hover:underline">
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <h2 className="font-display text-2xl font-bold text-white">{activeProject.name}</h2>
          <p className="mt-2 text-sm text-slate-300">{activeProject.shortDescription}</p>
          <div className="mt-4 grid gap-3 font-mono text-xs md:grid-cols-3">
            {activeProject.architecture.map((a, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300">
                {a}
              </div>
            ))}
          </div>
          <Link href={`/projects/${activeProject.slug}/`} className="mt-4 inline-block font-mono text-xs text-sky-300 underline">
            Open Full Mission Dossier &rarr;
          </Link>
        </section>

        {/* Journey Trajectory Flow */}
        <section className="mt-10 rounded-2xl border border-indigo-400/25 bg-[#080b1f]/80 p-6 backdrop-blur-md">
          <h2 className="mb-4 font-mono text-xs uppercase text-sky-300">TRAJECTORY_FLOW // JOURNEY</h2>
          <JourneyFlow variant="space" />
        </section>

        {/* About & Tech Constellations */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-[#080b1f]/80 p-6 backdrop-blur-md lg:col-span-6">
            <h2 className="font-mono text-xs uppercase text-sky-300">CAPTAIN&apos;S LOG // ABOUT ME</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="font-mono text-xs text-sky-300">
                OFF-ORBIT HOBBIES: {portfolioData.hobbies.join(" · ")}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#080b1f]/80 p-6 backdrop-blur-md lg:col-span-6">
            <h2 className="font-mono text-xs uppercase text-sky-300">TECH CONSTELLATIONS</h2>
            <div className="mt-3 space-y-3 text-xs">
              {portfolioData.skills.map((g) => (
                <div key={g.category}>
                  <span className="font-bold text-indigo-300">{g.category}: </span>
                  <span className="text-slate-300">{g.items.map((i) => i.name).join(" · ")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Travel Map & Direct Message */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TravelMap variant="space" />
          </div>
          <div className="lg:col-span-5">
            <ContactForm variant="space" />
          </div>
        </section>
      </main>
    </div>
  );
}
