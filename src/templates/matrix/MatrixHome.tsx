"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { JourneyFlow } from "@/components/JourneyFlow";
import { TravelMap } from "@/components/TravelMap";
import { ContactForm } from "@/components/ContactForm";
import { portfolioData } from "@/data/portfolio";

export function MatrixHome() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pill, setPill] = useState<"red" | "blue">("red");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const chars = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF";
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };
    resize();
    window.addEventListener("resize", resize);

    const interval = setInterval(() => {
      ctx.fillStyle = "rgba(0, 6, 2, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff41";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#000602] font-mono text-[#00ff41] selection:bg-[#00ff41] selection:text-black">
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-28" />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Matrix Decode Header */}
        <section className="border border-[#00ff41]/50 bg-black/80 p-6 shadow-[0_0_30px_rgba(0,255,65,0.12)] backdrop-blur-xs sm:p-8">
          <p className="text-xs text-[#00ff41]/70">WAKE UP, VISITOR... THE CONSTRUCT IS LIVE</p>
          <h1 className="anim-glitch mt-3 text-3xl font-bold tracking-wider text-[#00ff41] sm:text-5xl">
            {portfolioData.personal.name.toUpperCase()}
          </h1>
          <p className="mt-2 text-sm text-[#86efac]">
            &gt; {portfolioData.personal.title} // {portfolioData.personal.secondaryTitle}
          </p>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-[#bbf7d0]/90 sm:text-sm">
            {portfolioData.about.professional}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <button
              type="button"
              onClick={() => setPill("red")}
              className={`border px-4 py-2 font-bold transition-all ${
                pill === "red"
                  ? "border-red-500 bg-red-600 text-white shadow-[0_0_16px_rgba(239,68,68,0.6)]"
                  : "border-red-500/50 text-red-400 hover:bg-red-950/40"
              }`}
            >
              RED PILL: BEYOND RESUME
            </button>
            <button
              type="button"
              onClick={() => setPill("blue")}
              className={`border px-4 py-2 font-bold transition-all ${
                pill === "blue"
                  ? "border-sky-400 bg-sky-600 text-white shadow-[0_0_16px_rgba(56,189,248,0.6)]"
                  : "border-sky-500/50 text-sky-400 hover:bg-sky-950/40"
              }`}
            >
              BLUE PILL: ENTERPRISE CORE
            </button>
            <a href={portfolioData.personal.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-[#00ff41] px-4 py-2 hover:bg-[#00ff41] hover:text-black">
              <Code2 className="h-3.5 w-3.5" /> LEETCODE @{portfolioData.personal.leetcodeHandle}
            </a>
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-[#00ff41]/50 px-4 py-2 hover:border-[#00ff41]">
              GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Pill-Reactive Matrix View */}
        <section className="mt-8 border border-[#00ff41]/40 bg-black/85 p-6">
          <h2 className="text-xs uppercase tracking-widest text-[#00ff41]">
            {pill === "red"
              ? "// UNPLUGGED: STACKS & SYSTEMS BEYOND RESUME"
              : "// CORE SIMULATION: ENTERPRISE DATA & ETL"}
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.skills.map((group) => {
              const items = group.items.filter((i) =>
                pill === "red" ? i.source === "beyond" : i.source === "resume"
              );
              if (items.length === 0) return null;
              return (
                <div key={group.category} className="border border-[#00ff41]/30 bg-[#021205] p-4">
                  <div className="text-xs font-bold text-[#00ff41]">{group.category}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                    {items.map((item) => (
                      <span key={item.name} className="border border-[#00ff41]/30 px-2 py-0.5 text-[#bbf7d0]">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3 Decrypted Projects */}
        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {portfolioData.projects.map((p, idx) => (
            <article key={p.slug} className="flex flex-col justify-between border border-[#00ff41]/45 bg-black/85 p-5 transition-all hover:border-[#00ff41] hover:shadow-[0_0_20px_rgba(0,255,65,0.2)]">
              <div>
                <div className="flex justify-between text-xs text-[#00ff41]/70">
                  <span>NODE_0{idx + 1}</span>
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#00ff41]">
                      REPO <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <h3 className="mt-2 text-base font-bold text-white">{p.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#bbf7d0]/80">{p.shortDescription}</p>
              </div>
              <Link href={`/projects/${p.slug}/`} className="mt-4 inline-block text-xs text-[#00ff41] underline underline-offset-4">
                DECRYPT SPEC &rarr;
              </Link>
            </article>
          ))}
        </section>

        {/* Journey Flow */}
        <section className="mt-8 border border-[#00ff41]/35 bg-black/85 p-6">
          <p className="mb-4 text-xs text-[#00ff41]">// EXECUTION_FLOW: JOURNEY</p>
          <JourneyFlow variant="matrix" />
        </section>

        {/* Note About Me */}
        <section className="mt-8 border border-[#00ff41]/30 bg-black/85 p-6 text-xs leading-relaxed text-[#bbf7d0]">
          <p className="mb-2 text-[#00ff41]">// TRANSMISSION: A NOTE ABOUT ME</p>
          <div className="space-y-2">
            {portfolioData.about.creative.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="pt-2 text-[#00ff41]">
              &gt; HOBBIES: {portfolioData.hobbies.join(" // ")}
            </p>
          </div>
        </section>
        {/* Travel Map & Direct Message */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TravelMap variant="matrix" />
          </div>
          <div className="lg:col-span-5">
            <ContactForm variant="matrix" />
          </div>
        </section>
      </main>
    </div>
  );
}
