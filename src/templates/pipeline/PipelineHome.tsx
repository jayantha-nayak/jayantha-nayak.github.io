"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, Download, FileText, Play, Pause, GitBranch, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type StageId = "ingest" | "transform" | "validate" | "serve";

export function PipelineHome() {
  const [activeStage, setActiveStage] = useState<StageId>("transform");
  const [flowing, setFlowing] = useState(true);
  const [packetsProcessed, setPacketsProcessed] = useState(14820);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!flowing) return;
    const timer = setInterval(() => {
      setPacketsProcessed((p) => p + Math.floor(Math.random() * 17 + 8));
    }, 650);
    return () => clearInterval(timer);
  }, [flowing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 420;
    };
    resize();
    window.addEventListener("resize", resize);

    const lanes = [70, 140, 210, 280, 350];
    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: lanes[i % lanes.length],
      speed: 1.4 + Math.random() * 2.4,
      len: 18 + Math.random() * 28,
      color: i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#38bdf8" : "#34d399",
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      lanes.forEach((y) => {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      });

      particles.forEach((p) => {
        if (flowing) p.x += p.speed;
        if (p.x > canvas.width + 40) p.x = -40;
        const grad = ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, p.color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(p.x - p.len, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [flowing]);

  const stages: {
    id: StageId;
    title: string;
    subtitle: string;
    metric: string;
    tools: string[];
    detail: string;
  }[] = [
    {
      id: "ingest",
      title: "01. Extract & Ingest",
      subtitle: "SQL Server · S3 · XML · JSON · CSV",
      metric: "Multi-format connectors",
      tools: ["SQL Server (SSMS)", "MySQL", "AWS Glue & S3", "Informatica Cloud", "SnapLogic"],
      detail:
        "Ingested relational tables and serialized payloads (XML, JSON, CSV, flat files) across healthcare & insurance data sources at TietoEVRY.",
    },
    {
      id: "transform",
      title: "02. Transform & Warehouse",
      subtitle: "Snowflake · Azure · Databricks · PySpark",
      metric: "+30% processing efficiency",
      tools: ["Snowflake", "Databricks", "PySpark", "Azure Synapse", "Stored Procedures (-40% load)"],
      detail:
        "Architected Snowflake storage integrated with Azure services and Databricks (+30% efficiency) and revamped legacy stored procedures (-40% load times).",
    },
    {
      id: "validate",
      title: "03. Reconcile & Deploy",
      subtitle: "Data Validation Tool · Python Git CI",
      metric: "-95% validation · -60% deploy",
      tools: ["Python Automation", "Azure Pipelines", "Azure DevOps", "Git Version Control"],
      detail:
        "Built an automated Data Validation Tool saving up to 95% manual effort, plus a Snowflake-to-Git Python deployment utility saving 60% deploy time.",
    },
    {
      id: "serve",
      title: "04. Serve & Harden",
      subtitle: "K8s ML Security · Tulu NLP · Microservices",
      metric: "3 Flagship Systems",
      tools: ["Kubernetes", "FastAPI", "Redis", "PostgreSQL", "Python ML", "Unicode 16.0"],
      detail:
        "Beyond enterprise ETL: engineered a 649-test Kubernetes CNAPP scanner, a Unicode 16.0 Tulu translation pipeline, and FastAPI microservices.",
    },
  ];

  const current = stages.find((s) => s.id === activeStage) ?? stages[1];

  return (
    <div className="min-h-screen bg-[#07111a] text-slate-100 selection:bg-cyan-400 selection:text-slate-950">
      {/* Animated Canvas Stream Backdrop */}
      <div className="relative overflow-hidden border-b border-cyan-500/20">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-75" />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 border border-cyan-400/40 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-300">
              <span className={`h-2 w-2 rounded-full ${flowing ? "animate-ping bg-emerald-400" : "bg-amber-400"}`} />
              STREAM_STATUS: {flowing ? "STREAMING" : "PAUSED"} &bull; {packetsProcessed.toLocaleString()} RECORDS
            </span>

            <button
              type="button"
              onClick={() => setFlowing((f) => !f)}
              className="inline-flex items-center gap-1.5 border border-cyan-400/40 bg-[#0b1926] px-3 py-1.5 font-mono text-xs text-cyan-200 hover:border-cyan-300"
            >
              {flowing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {flowing ? "Pause Stream" : "Resume Stream"}
            </button>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {portfolioData.personal.name}
            <span className="block text-2xl font-normal text-cyan-300 sm:text-3xl">
              Data Movement, ETL Orchestration &amp; Cloud-Native Systems
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {portfolioData.about.professional}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs">
            <Link href="/resume/" className="inline-flex items-center gap-1.5 bg-cyan-400 px-4 py-2.5 font-bold text-slate-950">
              <FileText className="h-3.5 w-3.5" /> View Resume
            </Link>
            <Link href="/resume/?print=1" className="inline-flex items-center gap-1.5 border border-cyan-400/40 bg-[#0b1926] px-4 py-2.5 text-cyan-200">
              <Download className="h-3.5 w-3.5" /> Download PDF
            </Link>
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border border-slate-700 px-4 py-2.5 text-slate-300 hover:border-cyan-400">
              GitHub @{portfolioData.personal.handle} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Animated DAG Pipeline */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            INTERACTIVE_PIPELINE_DAG // CLICK ANY NODE TO INSPECT
          </h2>
          <span className="font-mono text-xs text-emerald-400">4 STAGES ACTIVE</span>
        </div>

        {/* SVG Animated Connecting Lines (Desktop) */}
        <svg className="mb-2 hidden h-8 w-full md:block" viewBox="0 0 1000 32" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 125 16 L 875 16" stroke="rgba(34,211,238,0.2)" strokeWidth="2" fill="none" />
          <path d="M 125 16 L 875 16" stroke="#22d3ee" strokeWidth="2.5" fill="none" className={flowing ? "anim-dash" : ""} />
          {[125, 375, 625, 875].map((cx) => (
            <circle key={cx} cx={cx} cy="16" r="5" fill="#34d399" />
          ))}
        </svg>

        <div className="grid gap-4 md:grid-cols-4">
          {stages.map((stage) => {
            const active = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage.id)}
                className={`flex flex-col justify-between border p-4 text-left transition-all ${
                  active
                    ? "border-cyan-400 bg-[#0d2133] shadow-[0_0_24px_rgba(34,211,238,0.2)]"
                    : "border-slate-800 bg-[#0b1622] hover:border-cyan-500/50"
                }`}
              >
                <div>
                  <span className="font-mono text-[11px] text-emerald-400">{stage.metric}</span>
                  <h3 className="mt-1 font-display text-base font-bold text-white">{stage.title}</h3>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">{stage.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector */}
        <div className="mt-5 border border-cyan-500/30 bg-[#0b1926] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
              <Database className="h-4 w-4" /> NODE_INSPECTOR: {current.title}
            </span>
            <span className="font-mono text-xs text-emerald-400">{current.metric}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">{current.detail}</p>
          <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
            {current.tools.map((t) => (
              <span key={t} className="border border-cyan-500/30 bg-cyan-950/50 px-2.5 py-1 text-cyan-200">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Downstream Production Systems */}
        <section className="mt-12">
          <h2 className="mb-5 font-mono text-xs uppercase tracking-widest text-cyan-300">
            DOWNSTREAM_SYSTEMS // 3 FEATURED BUILDS
          </h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {portfolioData.projects.map((p) => (
              <article key={p.slug} className="flex flex-col justify-between border border-slate-800 bg-[#0b1622] p-5 transition-colors hover:border-cyan-400">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-emerald-400">
                    <span className="inline-flex items-center gap-1"><GitBranch className="h-3.5 w-3.5" /> {p.code}</span>
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                        Repo ↗
                      </a>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{p.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.shortDescription}</p>
                </div>
                <div className="mt-4 border-t border-slate-800 pt-3">
                  <Link href={`/projects/${p.slug}/`} className="font-mono text-xs text-cyan-300 hover:underline">
                    Inspect DAG &amp; Spec &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Note About Me */}
        <section className="mt-12 grid gap-6 border-t border-slate-800 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="inline-flex items-center gap-2 font-mono text-xs uppercase text-cyan-300">
              <ShieldCheck className="h-4 w-4" /> NOTE_ABOUT_ME
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="border border-slate-800 bg-[#0b1622] p-5 lg:col-span-5">
            <h3 className="font-mono text-xs uppercase text-emerald-400">ALL TECH STACKS</h3>
            <div className="mt-3 space-y-2.5 text-xs">
              {portfolioData.skills.map((g) => (
                <div key={g.category}>
                  <strong className="text-white">{g.category}: </strong>
                  <span className="text-slate-400">{g.items.map((i) => i.name).join(", ")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
