"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const tuluSamples = [
  { word: "Tulu", script: "ತುಳು / Tigalari", meaning: "Dravidian language of coastal Karnataka & Kasaragod" },
  { word: "Namaskara", script: "ನಮಸ್ಕಾರ", meaning: "Traditional greeting in the 1,000-word lexicon" },
  { word: "Basel 1886", script: "OCR Corpus", meaning: "Digitized historical dictionary entries for Tulu-NMT" },
];

export function CreativeHome() {
  const [skillFilter, setSkillFilter] = useState<"all" | "beyond" | "resume">("all");
  const [activeSample, setActiveSample] = useState(0);
  const [termInput, setTermInput] = useState("");
  const [termHistory, setTermHistory] = useState<{ cmd: string; out: string }[]>([
    {
      cmd: "whoami",
      out: "jayantha.nayak — ETL & Data Engineer (Snowflake, Azure, Databricks) + systems builder",
    },
    {
      cmd: "ls ./selected-work",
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
      help: "help | whoami | stack | projects | contact | clear",
      whoami: "Jayantha Nayak (BLR, IN) — ~3 yrs TietoEVRY + K8s ML Security, Tulu NLP & Microservices",
      stack: "Beyond Resume: Kubernetes, FastAPI, Redis, PostgreSQL, TypeScript, React, Terraform, x86 Assembly, NMT, OCR",
      projects: "k8s_security_assessment | tulu-model | ecommerce_microservices",
      contact: `${portfolioData.personal.email} | ${portfolioData.personal.github}`,
    };

    setTermHistory((prev) => [
      ...prev,
      { cmd, out: responses[cmd] ?? `command not found: ${cmd} (try 'help')` },
    ]);
    setTermInput("");
  };

  const [leadProject, tuluProject, ecomProject] = portfolioData.projects;

  return (
    <div className="dot-paper min-h-screen bg-[#ffffff] text-[#141316] selection:bg-[#efebfc] selection:text-[#6b4fd8]">
      <main id="top" className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:pt-14">
        {/* HERO: Sketchbook Display Typography + Embedded Dark Terminal */}
        <section className="grid gap-10 border-b border-[#e8e6e2] pb-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="sketch-pill inline-flex items-center gap-2 border border-[#141316]/20 bg-[#f6f5f2] px-3 py-1 font-mono text-xs text-[#4a484f]">
                <span className="h-2 w-2 rounded-full bg-[#1f8a52]" />
                {portfolioData.personal.location}
              </span>
              <span className="font-hand text-xl font-bold text-[#6b4fd8] -rotate-2">
                &larr; data by day, systems &amp; ML by night
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#141316] sm:text-6xl">
              Jayantha Nayak
              <span className="block font-hand text-3xl font-bold text-[#6b4fd8] sm:text-4xl">
                pipelines, k8s security &amp; regional NLP.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4a484f] sm:text-lg">
              Nearly 3 years architecting Snowflake, Azure, and Databricks workflows at TietoEVRY &mdash; paired with hands-on engineering in Kubernetes ML security, Unicode 16.0 Tulu translation, and FastAPI microservices.
            </p>

            {/* Handcrafted Tactile Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects/"
                className="sketch-pill inline-flex min-h-[44px] items-center gap-2.5 bg-[#141316] px-5 font-medium text-white shadow-[0_12px_24px_-14px_rgba(20,19,22,0.7)] transition-transform hover:-translate-y-0.5"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 17l6-6-6-6M12 19h8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Explore 3 Projects</span>
              </Link>

              <a
                href={portfolioData.personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-pill inline-flex min-h-[44px] items-center gap-2 bg-[#6b4fd8] px-5 font-medium text-white shadow-[0_12px_24px_-14px_rgba(107,79,216,0.7)] transition-transform hover:-translate-y-0.5"
              >
                <Code2 className="h-4 w-4" />
                <span>LeetCode @{portfolioData.personal.leetcodeHandle}</span>
              </a>

              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="sketch-pill inline-flex min-h-[44px] items-center gap-2 border border-[#141316] bg-white px-4 font-medium text-[#141316] transition-transform hover:-translate-y-0.5"
              >
                <span>Email Me</span>
              </a>

              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-2 font-mono text-xs text-[#4a484f] underline decoration-[#6b4fd8]/50 underline-offset-4 hover:text-[#6b4fd8]"
              >
                @{portfolioData.personal.handle} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded CRT / Dark Lab Screen inside Light Sketchbook */}
          <div className="lg:col-span-5">
            <div className="relative">
              <span className="font-hand absolute -top-7 right-3 hidden text-lg font-bold text-[#6b4fd8] rotate-2 sm:block">
                try typing &ldquo;stack&rdquo; &darr;
              </span>
              <div className="sketch-box overflow-hidden border-2 border-[#141316] bg-[#141316] text-[#e9e8e4] shadow-[0_20px_40px_-22px_rgba(20,19,22,0.55)]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-[#8e8c95]">
                  <span className="flex items-center gap-2 text-[#e9e8e4]">
                    <Terminal className="h-3.5 w-3.5 text-[#b8a8f5]" />
                    lab-console.sh
                  </span>
                  <span className="text-[#6ee7a0]">● interactive</span>
                </div>
                <div className="h-56 space-y-2.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
                  {termHistory.map((item, idx) => (
                    <div key={idx}>
                      <div className="text-[#b8a8f5]">
                        <span className="mr-1.5 text-[#8e8c95]">&gt;</span>
                        {item.cmd}
                      </div>
                      <div className="mt-0.5 text-[#e9e8e4]/90">{item.out}</div>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={handleTermSubmit}
                  className="flex items-center border-t border-white/10 bg-[#0b0a0d] px-4 py-2.5 font-mono text-xs"
                >
                  <span className="mr-2 text-[#6ee7a0]">$</span>
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder="help | whoami | stack | contact"
                    aria-label="Interactive developer shell"
                    className="w-full bg-transparent text-white placeholder-[#8e8c95] outline-none"
                  />
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: SELECTED WORK (Asymmetric Architecture + Interactive Previews) */}
        <section id="work" className="border-b border-[#e8e6e2] py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-hand text-xl font-bold text-[#6b4fd8]">01. things I&apos;ve built</span>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Selected Systems</h2>
            </div>
            <Link
              href="/projects/"
              className="font-mono text-xs text-[#4a484f] underline decoration-[#141316]/30 underline-offset-4 hover:text-[#6b4fd8]"
            >
              Read full case studies &rarr;
            </Link>
          </div>

          {/* Lead Flagship: K8s Security Assessment */}
          <article className="sketch-box mb-8 border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 shadow-[0_14px_30px_-22px_rgba(20,19,22,0.4)] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-md bg-[#efebfc] px-2 py-0.5 font-medium text-[#6b4fd8]">
                    FLAGSHIP // {leadProject.code}
                  </span>
                  <span className="text-[#1f8a52]">● 649 tests passing</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{leadProject.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {leadProject.githubUrl && (
                  <a
                    href={leadProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sketch-pill inline-flex items-center gap-1 border border-[#141316]/25 bg-white px-3 py-1.5 hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
                  >
                    Repo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects/${leadProject.slug}/`}
                  className="sketch-pill inline-flex items-center gap-1 bg-[#141316] px-3.5 py-1.5 text-white hover:bg-[#6b4fd8]"
                >
                  Inspect Architecture &rarr;
                </Link>
              </div>
            </div>

            <p className="mt-3 max-w-3xl text-base text-[#4a484f]">{leadProject.shortDescription}</p>

            {/* 3-Plane Interactive Blueprint Strip */}
            <div className="mt-6 grid gap-3 font-mono text-xs md:grid-cols-3">
              {leadProject.architecture.map((plane, idx) => (
                <div
                  key={idx}
                  className="sketch-pill border border-[#141316]/15 bg-white p-3.5 text-[#141316]"
                >
                  <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#6b4fd8]">
                    Plane 0{idx + 1}
                  </span>
                  <span className="leading-relaxed text-[#4a484f]">{plane}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] text-[#4a484f]">
              {leadProject.techStack.map((t) => (
                <span key={t} className="rounded-md border border-[#141316]/12 bg-white px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
          </article>

          {/* Two Distinct Asymmetric Cards Below */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Tulu Model with Interactive Script/Lexicon Explorer */}
            <article className="sketch-box flex flex-col justify-between border-[1.5px] border-[#141316] bg-white p-6 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#6b4fd8]">02 // {tuluProject.code}</span>
                  {tuluProject.githubUrl && (
                    <a
                      href={tuluProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#4a484f] hover:text-[#6b4fd8]"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold">{tuluProject.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a484f]">{tuluProject.shortDescription}</p>

                {/* Interactive Lexicon/Script Sampler */}
                <div className="sketch-pill mt-4 border border-[#141316]/15 bg-[#f6f5f2] p-3.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-hand text-base font-bold text-[#6b4fd8]">
                      interactive lexicon preview
                    </span>
                    <div className="flex gap-1.5 font-mono text-[11px]">
                      {tuluSamples.map((s, i) => (
                        <button
                          key={s.word}
                          type="button"
                          onClick={() => setActiveSample(i)}
                          className={`rounded-md px-2 py-0.5 transition-colors ${
                            activeSample === i
                              ? "bg-[#141316] text-white"
                              : "border border-[#141316]/15 bg-white text-[#4a484f]"
                          }`}
                        >
                          {s.word}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#141316]">{tuluSamples[activeSample].script}</span>
                    <span className="text-[#4a484f]">{tuluSamples[activeSample].meaning}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#e8e6e2] pt-4">
                <span className="font-mono text-[11px] text-[#8e8c95]">
                  Python &middot; JS &middot; Unicode 16.0 &middot; OCR &middot; NMT
                </span>
                <Link
                  href={`/projects/${tuluProject.slug}/`}
                  className="font-mono text-xs font-medium text-[#6b4fd8] underline underline-offset-4"
                >
                  Case study &rarr;
                </Link>
              </div>
            </article>

            {/* Ecommerce Microservices */}
            <article className="sketch-box flex flex-col justify-between border-[1.5px] border-[#141316] bg-[#efebfc]/45 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#1f8a52]">03 // {ecomProject.code}</span>
                  {ecomProject.githubUrl && (
                    <a
                      href={ecomProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#4a484f] hover:text-[#6b4fd8]"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold">{ecomProject.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a484f]">{ecomProject.shortDescription}</p>

                <div className="mt-4 space-y-2 font-mono text-xs">
                  <div className="rounded-lg border border-[#141316]/12 bg-white px-3 py-2">
                    FastAPI Services &harr; Redis Cache
                  </div>
                  <div className="rounded-lg border border-[#141316]/12 bg-white px-3 py-2">
                    PostgreSQL &bull; Docker Compose &bull; K8s
                  </div>
                  <div className="rounded-lg border border-[#141316]/12 bg-white px-3 py-2">
                    Razorpay Live Checkout Flow
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#141316]/10 pt-4">
                <span className="font-mono text-[11px] text-[#4a484f]">FastAPI &middot; K8s &middot; Redis</span>
                <Link
                  href={`/projects/${ecomProject.slug}/`}
                  className="font-mono text-xs font-medium text-[#141316] underline underline-offset-4 hover:text-[#6b4fd8]"
                >
                  Case study &rarr;
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 2: SKILLS MATRIX */}
        <section id="skills" className="border-b border-[#e8e6e2] py-14">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-hand text-xl font-bold text-[#6b4fd8]">02. tools in the drawer</span>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Technical Stack</h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {(["all", "beyond", "resume"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSkillFilter(f)}
                  className={`sketch-pill px-3.5 py-1.5 transition-colors ${
                    skillFilter === f
                      ? "bg-[#141316] text-white"
                      : "border border-[#141316]/20 bg-white text-[#4a484f] hover:border-[#6b4fd8]"
                  }`}
                >
                  {f === "all" ? "All Stacks" : f === "beyond" ? "Beyond Resume" : "Core Resume"}
                </button>
              ))}
            </div>
          </div>

          <div className="sketch-box divide-y divide-[#e8e6e2] border-[1.5px] border-[#141316] bg-white">
            {portfolioData.skills.map((group) => {
              const filtered = group.items.filter((i) => (skillFilter === "all" ? true : i.source === skillFilter));
              if (filtered.length === 0) return null;
              return (
                <div key={group.category} className="grid gap-3 p-5 sm:grid-cols-12 sm:items-baseline">
                  <div className="font-mono text-xs font-semibold text-[#4a484f] sm:col-span-3">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2 sm:col-span-9">
                    {filtered.map((item) => (
                      <span
                        key={item.name}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
                          item.source === "beyond"
                            ? "border-[#6b4fd8]/35 bg-[#efebfc]/70 text-[#141316]"
                            : "border-[#141316]/15 bg-[#f6f5f2] text-[#141316]"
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

        {/* SECTION 3: JOURNEY */}
        <section id="journey" className="border-b border-[#e8e6e2] py-14">
          <span className="font-hand text-xl font-bold text-[#6b4fd8]">03. timeline</span>
          <h2 className="mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Experience &amp; Milestones
          </h2>

          <div className="space-y-8 border-l-2 border-[#141316]/20 pl-6">
            {portfolioData.experience.map((exp) => (
              <div key={exp.role} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#6b4fd8] bg-white" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">
                    {exp.role} &mdash; {exp.company}
                  </h3>
                  <span className="font-mono text-xs font-medium text-[#6b4fd8]">{exp.period}</span>
                </div>
                <p className="font-mono text-xs text-[#8e8c95]">
                  {exp.unit} &bull; {exp.location}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[#4a484f]">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#141316] bg-white" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold">{portfolioData.education.degree}</h3>
                <span className="font-mono text-xs text-[#4a484f]">
                  {portfolioData.education.period} &bull; CGPA {portfolioData.education.cgpa}
                </span>
              </div>
              <p className="font-mono text-xs text-[#8e8c95]">
                {portfolioData.education.institution} &bull; {portfolioData.education.location}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: NOTE ABOUT ME + HOBBIES + CONTACT */}
        <section id="about-note" className="grid gap-8 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-hand text-xl font-bold text-[#6b4fd8]">04. a note about me</span>
            <h2 className="mt-1 mb-4 font-display text-3xl font-bold">Off the Clock &amp; Beyond Code</h2>
            <div className="space-y-3.5 text-base leading-relaxed text-[#4a484f]">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="font-hand text-lg font-bold text-[#6b4fd8]">hobbies:</span>
              {portfolioData.hobbies.map((hobby) => (
                <span key={hobby} className="sketch-pill border border-[#141316]/15 bg-[#f6f5f2] px-3 py-1 font-mono text-xs text-[#141316]">
                  {hobby}
                </span>
              ))}
            </div>
          </div>

          <div className="sketch-box flex flex-col justify-between border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 lg:col-span-5">
            <div>
              <span className="font-hand text-xl font-bold text-[#6b4fd8]">say hello</span>
              <h3 className="mt-1 font-display text-2xl font-bold">Get in touch</h3>
              <p className="mt-2 text-sm text-[#4a484f]">{portfolioData.personal.availability}</p>

              <div className="mt-5 space-y-2 font-mono text-xs">
                <div>
                  <span className="text-[#8e8c95]">email: </span>
                  <a href={`mailto:${portfolioData.personal.email}`} className="font-medium text-[#6b4fd8] underline">
                    {portfolioData.personal.email}
                  </a>
                </div>
                <div>
                  <span className="text-[#8e8c95]">github: </span>
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#141316] underline"
                  >
                    {portfolioData.personal.github}
                  </a>
                </div>
                <div>
                  <span className="text-[#8e8c95]">leetcode: </span>
                  <a
                    href={portfolioData.personal.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#6b4fd8] underline"
                  >
                    leetcode.com/u/{portfolioData.personal.leetcodeHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium">
              <a
                href={portfolioData.personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-pill inline-flex items-center gap-1.5 bg-[#141316] px-4 py-2.5 text-white"
              >
                <Code2 className="h-3.5 w-3.5" />
                LeetCode Profile
              </a>
              <Link
                href="/projects/"
                className="sketch-pill inline-flex items-center gap-1.5 border border-[#141316] bg-white px-4 py-2.5 text-[#141316]"
              >
                Projects &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
