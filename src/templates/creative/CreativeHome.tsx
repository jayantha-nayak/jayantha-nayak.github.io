"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Terminal, Download, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function CreativeHome() {
  const [skillFilter, setSkillFilter] = useState<"all" | "beyond" | "resume">("all");
  const [termInput, setTermInput] = useState("");
  const [termHistory, setTermHistory] = useState<{ cmd: string; out: string }[]>([
    {
      cmd: "whoami",
      out: "Jayantha Nayak — ETL & Data Engineer @ TietoEVRY (2022-2025) | K8s Security, NLP & Microservices Builder",
    },
    {
      cmd: "ls ./featured-work",
      out: "k8s_security_assessment/   tulu-model/   ecommerce_microservices/",
    },
  ]);

  const handleTermSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = termInput.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setTermHistory([]);
      setTermInput("");
      return;
    }

    const responses: Record<string, string> = {
      help: "Commands: help, whoami, stack, projects, contact, clear",
      whoami:
        "Jayantha Nayak (Bangalore, IN) — ~3 yrs Snowflake/Azure/Databricks/SQL + independent systems builder.",
      stack:
        "Beyond Resume: Kubernetes, FastAPI, Redis, PostgreSQL, TypeScript, React, Terraform, x86 Assembly, NMT, OCR, Unicode 16.0.",
      projects:
        "1. k8s_security_assessment  2. tulu-model  3. ecommerce_microservices (click any below for full case study)",
      contact: `Email: ${portfolioData.personal.email} | GitHub: ${portfolioData.personal.github}`,
    };

    setTermHistory((prev) => [
      ...prev,
      {
        cmd,
        out: responses[cmd] ?? `zsh: command not found: ${cmd}. Try 'help'.`,
      },
    ]);
    setTermInput("");
  };

  const [leadProject, ...otherProjects] = portfolioData.projects;

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-zinc-100 selection:bg-lime-400 selection:text-zinc-950">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        {/* HERO: Terminal Workspace Intro (5-second clarity) */}
        <section className="grid gap-8 border-b-2 border-zinc-800 pb-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 border border-lime-400/50 bg-lime-400/10 px-2.5 py-1 font-mono text-xs text-lime-300">
              <span>$ ./intro.sh</span>
              <span className="text-zinc-500">//</span>
              <span>{portfolioData.personal.location}</span>
            </div>

            <pre
              className="mb-4 hidden overflow-x-auto font-mono text-[11px] leading-tight text-zinc-500 sm:block"
              aria-hidden="true"
            >
{`   _                         _   _
  | | __ _ _   _  __ _ _ __ | |_| |__   __ _   _ __   __ _ _   _  __ _| | __
  | |/ _\` | | | |/ _\` | '_ \\| __| '_ \\ / _\` | | '_ \\ / _\` | | | |/ _\` | |/ /
 _/ | (_| | |_| | (_| | | | | |_| | | | (_| | | | | | (_| | |_| | (_| |   <
|__/ \\__,_|\\__, |\\__,_|_| |_|\\__|_| |_|\\__,_| |_| |_|\\__,_|\\__, |\\__,_|_|\\_\\`}
            </pre>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              ETL &amp; Data Engineer who builds{" "}
              <span className="bg-lime-400 px-1.5 text-zinc-950">K8s security</span>,{" "}
              <span className="underline decoration-lime-400 underline-offset-4">Tulu NLP</span> &amp;{" "}
              <span className="underline decoration-amber-400 underline-offset-4">microservices</span>.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
              Nearly 3 years shipping Snowflake, Azure, and Databricks pipelines at TietoEVRY &mdash; paired with hands-on engineering across Kubernetes ML security, Unicode 16.0 script engines, and FastAPI distributed systems.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs">
              <Link
                href="/projects/"
                className="border-2 border-lime-400 bg-lime-400 px-4 py-2.5 font-bold text-zinc-950 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                cd ./projects &rarr;
              </Link>
              <Link
                href="/resume/"
                className="inline-flex items-center gap-2 border-2 border-zinc-700 bg-zinc-900 px-4 py-2.5 text-zinc-200 transition-colors hover:border-lime-400 hover:text-lime-300"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View / Download Resume</span>
              </Link>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-2 border-zinc-800 px-4 py-2.5 text-zinc-400 transition-colors hover:border-zinc-500 hover:text-white"
              >
                <span>GitHub @{portfolioData.personal.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Shell Panel */}
          <div className="border-2 border-zinc-700 bg-[#111315] font-mono text-xs shadow-[6px_6px_0_#27272a] lg:col-span-5">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-3 py-2 text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-lime-400" />
                jayantha@blr: ~
              </span>
              <span className="text-[11px] text-zinc-500">try: help | stack | contact</span>
            </div>
            <div className="h-52 space-y-2 overflow-y-auto p-3.5">
              {termHistory.map((item, idx) => (
                <div key={idx}>
                  <div className="text-lime-400">
                    <span className="mr-1.5 text-zinc-500">$</span>
                    {item.cmd}
                  </div>
                  <div className="mt-0.5 text-zinc-300">{item.out}</div>
                </div>
              ))}
            </div>
            <form onSubmit={handleTermSubmit} className="flex items-center border-t border-zinc-800 bg-zinc-950 px-3 py-2.5">
              <span className="mr-2 text-lime-400">$</span>
              <input
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder="type command..."
                aria-label="Interactive portfolio terminal"
                className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 outline-none"
              />
            </form>
          </div>
        </section>

        {/* WORK: Asymmetric Project Showcase (Content Hierarchy #1) */}
        <section id="work" className="border-b-2 border-zinc-800 py-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-lime-400">01 // SELECTED_SYSTEMS</p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Featured Engineering Work</h2>
            </div>
            <Link href="/projects/" className="font-mono text-xs text-zinc-400 underline underline-offset-4 hover:text-lime-300">
              View all project specs &rarr;
            </Link>
          </div>

          {/* Lead Flagship Project: Full-Width Architectural Feature */}
          <article className="mb-6 border-2 border-zinc-700 bg-[#121417] p-6 transition-colors hover:border-lime-400">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-lime-400">FLAGSHIP // {leadProject.code}</span>
                <h3 className="mt-1 text-2xl font-bold text-white">{leadProject.name}</h3>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="border border-lime-400/50 bg-lime-400/10 px-2.5 py-1 text-lime-300">
                  649+ TESTS PASSING
                </span>
                <Link
                  href={`/projects/${leadProject.slug}/`}
                  className="border border-zinc-600 bg-zinc-900 px-3 py-1 text-white hover:border-lime-400 hover:text-lime-300"
                >
                  Read Case Study &rarr;
                </Link>
              </div>
            </div>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
              {leadProject.shortDescription}
            </p>

            <div className="mt-5 grid gap-3 font-mono text-xs md:grid-cols-3">
              {leadProject.architecture.map((layer, i) => (
                <div key={i} className="border border-zinc-800 bg-zinc-950/70 p-3 text-zinc-300">
                  {layer}
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400">
              {leadProject.techStack.map((t) => (
                <span key={t} className="border border-zinc-800 bg-zinc-900 px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
          </article>

          {/* Secondary Asymmetric 2-Column Projects */}
          <div className="grid gap-6 md:grid-cols-2">
            {otherProjects.map((proj, index) => (
              <article
                key={proj.slug}
                className="flex flex-col justify-between border-2 border-zinc-800 bg-[#111315] p-6 transition-colors hover:border-lime-400"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-amber-300">0{index + 2} // {proj.code}</span>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-400 hover:text-lime-300"
                      >
                        Repo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-white">{proj.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{proj.shortDescription}</p>
                </div>

                <div className="mt-5 border-t border-zinc-800 pt-4">
                  <div className="mb-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-zinc-400">
                    {proj.techStack.slice(0, 6).map((t) => (
                      <span key={t} className="border border-zinc-800 px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${proj.slug}/`}
                    className="font-mono text-xs text-lime-300 underline underline-offset-4 hover:text-lime-200"
                  >
                    Inspect architecture &amp; decisions &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS: Grouped Developer Matrix (No Progress Bars) */}
        <section id="skills" className="border-b-2 border-zinc-800 py-12">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-lime-400">02 // TECHNICAL_STACK</p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Skills &amp; Technologies</h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {(["all", "beyond", "resume"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSkillFilter(f)}
                  className={`border px-3 py-1.5 transition-colors ${
                    skillFilter === f
                      ? "border-lime-400 bg-lime-400 font-bold text-zinc-950"
                      : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {f === "all" ? "All Stacks" : f === "beyond" ? "Beyond Resume" : "Core Resume"}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-zinc-800 border-2 border-zinc-800 bg-[#111315]">
            {portfolioData.skills.map((group) => {
              const filteredItems = group.items.filter((i) =>
                skillFilter === "all" ? true : i.source === skillFilter
              );
              if (filteredItems.length === 0) return null;
              return (
                <div key={group.category} className="grid gap-3 p-4 sm:grid-cols-12 sm:items-baseline">
                  <div className="font-mono text-xs font-semibold text-zinc-400 sm:col-span-3">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2 sm:col-span-9">
                    {filteredItems.map((item) => (
                      <span
                        key={item.name}
                        className={`border px-2.5 py-1 font-mono text-xs ${
                          item.source === "beyond"
                            ? "border-amber-400/40 bg-amber-400/5 text-amber-200"
                            : "border-zinc-700 bg-zinc-900 text-zinc-200"
                        }`}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE & JOURNEY */}
        <section id="journey" className="border-b-2 border-zinc-800 py-12">
          <p className="font-mono text-xs text-lime-400">03 // EXPERIENCE_AND_MILESTONES</p>
          <h2 className="mt-1 mb-7 text-2xl font-bold text-white sm:text-3xl">Journey</h2>

          <div className="space-y-6 border-l-2 border-zinc-800 pl-6">
            {portfolioData.experience.map((exp) => (
              <div key={exp.role} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 border-2 border-lime-400 bg-[#0c0d0e]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">
                    {exp.role} &mdash; {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-lime-400">{exp.period}</span>
                </div>
                <p className="font-mono text-xs text-zinc-500">
                  {exp.unit} &bull; {exp.location}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-zinc-300">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 border-2 border-zinc-500 bg-[#0c0d0e]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-white">{portfolioData.education.degree}</h3>
                <span className="font-mono text-xs text-zinc-400">
                  {portfolioData.education.period} &bull; CGPA {portfolioData.education.cgpa}
                </span>
              </div>
              <p className="font-mono text-xs text-zinc-500">
                {portfolioData.education.institution} &bull; {portfolioData.education.location}
              </p>
            </div>
          </div>
        </section>

        {/* PERSONALITY: Note About Me + Resume + Contact */}
        <section className="grid gap-8 py-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-lime-400">04 // A_NOTE_ABOUT_ME</p>
            <h2 className="mt-1 mb-4 text-2xl font-bold text-white">Beyond the PDF</h2>
            <div className="space-y-3 text-sm leading-relaxed text-zinc-300">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between border-2 border-zinc-800 bg-[#111315] p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-lime-400">05 // RESUME_AND_CONTACT</p>
              <h3 className="mt-1 text-xl font-bold text-white">Get in touch</h3>
              <p className="mt-2 text-sm text-zinc-400">{portfolioData.personal.availability}</p>

              <div className="mt-5 space-y-2 font-mono text-xs">
                <div>
                  <span className="text-zinc-500">email: </span>
                  <a href={`mailto:${portfolioData.personal.email}`} className="text-lime-300 hover:underline">
                    {portfolioData.personal.email}
                  </a>
                </div>
                <div>
                  <span className="text-zinc-500">github: </span>
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-200 hover:text-lime-300"
                  >
                    {portfolioData.personal.github}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs">
              <Link
                href="/resume/"
                className="inline-flex items-center gap-1.5 border-2 border-lime-400 bg-lime-400 px-3.5 py-2 font-bold text-zinc-950"
              >
                <FileText className="h-3.5 w-3.5" />
                View Resume
              </Link>
              <Link
                href="/resume/?print=1"
                className="inline-flex items-center gap-1.5 border-2 border-zinc-700 px-3.5 py-2 text-zinc-200 hover:border-lime-400"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
