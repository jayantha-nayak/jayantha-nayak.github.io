"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function BrutalistHome() {
  const [filter, setFilter] = useState<"all" | "beyond" | "resume">("all");

  return (
    <div className="min-h-screen bg-[#f3f0e6] text-[#111111] selection:bg-[#ffe600] selection:text-[#111111]">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Raw Poster Masthead */}
        <section className="border-4 border-[#111111] bg-white p-6 shadow-[8px_8px_0_#111111] sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111111] pb-4 font-mono text-xs font-bold uppercase">
            <span>INDEX // {portfolioData.personal.location}</span>
            <span className="bg-[#ffe600] px-2 py-0.5">{portfolioData.personal.title}</span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tighter sm:text-7xl">
            {portfolioData.personal.name}
          </h1>

          <div className="mt-6 grid gap-6 border-t-2 border-[#111111] pt-6 lg:grid-cols-12">
            <p className="text-base font-medium leading-relaxed lg:col-span-8">
              {portfolioData.about.professional}
            </p>
            <div className="flex flex-col gap-2.5 font-mono text-xs font-bold uppercase lg:col-span-4">
              <a
                href={portfolioData.personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between border-2 border-[#111111] bg-[#ff3b1d] px-4 py-3 text-white shadow-[4px_4px_0_#111111] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <span>LeetCode @{portfolioData.personal.leetcodeHandle}</span>
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between border-2 border-[#111111] bg-[#ffe600] px-4 py-3 text-[#111111] shadow-[4px_4px_0_#111111] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <span>GitHub @{portfolioData.personal.handle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Stark Impact Strip */}
        <section className="mt-8 grid grid-cols-2 border-2 border-[#111111] bg-[#111111] text-white sm:grid-cols-4">
          <div className="border-b border-r border-white/20 p-5 sm:border-b-0">
            <div className="font-mono text-3xl font-bold text-[#ffe600]">~3 YRS</div>
            <div className="mt-1 font-mono text-xs uppercase">Data &amp; ETL</div>
          </div>
          <div className="border-b border-white/20 p-5 sm:border-b-0 sm:border-r">
            <div className="font-mono text-3xl font-bold text-[#ffe600]">95%</div>
            <div className="mt-1 font-mono text-xs uppercase">Validation Saved</div>
          </div>
          <div className="border-r border-white/20 p-5">
            <div className="font-mono text-3xl font-bold text-[#ff3b1d]">649+</div>
            <div className="mt-1 font-mono text-xs uppercase">K8s Security Tests</div>
          </div>
          <div className="p-5">
            <div className="font-mono text-3xl font-bold text-white">8.9/10</div>
            <div className="mt-1 font-mono text-xs uppercase">B.E. ECE CGPA</div>
          </div>
        </section>

        {/* Numbered Project Posters */}
        <section className="mt-12">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b-4 border-[#111111] pb-2">
            <h2 className="font-display text-3xl font-extrabold uppercase">01 / Projects (3)</h2>
            <Link href="/projects/" className="font-mono text-xs font-bold uppercase underline">
              All Specs &rarr;
            </Link>
          </div>

          <div className="space-y-6">
            {portfolioData.projects.map((proj, idx) => (
              <article
                key={proj.slug}
                className="grid border-2 border-[#111111] bg-white shadow-[6px_6px_0_#111111] md:grid-cols-12"
              >
                <div className="flex flex-col justify-between border-b-2 border-[#111111] bg-[#ffe600] p-5 md:col-span-3 md:border-b-0 md:border-r-2">
                  <span className="font-display text-5xl font-extrabold">0{idx + 1}</span>
                  <div className="mt-4 font-mono text-xs font-bold uppercase">
                    <div className="break-all">{proj.code}</div>
                    <div className="mt-3 flex flex-col gap-1.5">
                      <Link href={`/projects/${proj.slug}/`} className="underline">
                        Open Case Study &rarr;
                      </Link>
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline"
                        >
                          GitHub <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 md:col-span-9">
                  <h3 className="font-display text-2xl font-extrabold uppercase">{proj.name}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#333]">{proj.shortDescription}</p>
                  <div className="mt-4 grid gap-2 font-mono text-xs sm:grid-cols-2">
                    <div className="border border-[#111111] bg-[#f3f0e6] p-3">
                      <strong>PROBLEM:</strong> {proj.problem}
                    </div>
                    <div className="border border-[#111111] bg-[#f3f0e6] p-3">
                      <strong>SOLUTION:</strong> {proj.solution}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] font-bold">
                    {proj.techStack.map((t) => (
                      <span key={t} className="border border-[#111111] px-2 py-0.5 uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Raw Tech Matrix */}
        <section className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#111111] pb-2">
            <h2 className="font-display text-3xl font-extrabold uppercase">02 / Tech Matrix</h2>
            <div className="flex gap-2 font-mono text-xs font-bold uppercase">
              {(["all", "beyond", "resume"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`border-2 border-[#111111] px-3 py-1 ${
                    filter === f ? "bg-[#111111] text-white" : "bg-white text-[#111111]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="border-2 border-[#111111] bg-white">
            {portfolioData.skills.map((group) => {
              const items = group.items.filter((i) => (filter === "all" ? true : i.source === filter));
              if (items.length === 0) return null;
              return (
                <div
                  key={group.category}
                  className="grid border-b border-[#111111] last:border-b-0 sm:grid-cols-12"
                >
                  <div className="border-b border-[#111111] bg-[#f3f0e6] p-4 font-mono text-xs font-bold uppercase sm:col-span-3 sm:border-b-0 sm:border-r">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2 p-4 font-mono text-xs sm:col-span-9">
                    {items.map((item) => (
                      <span
                        key={item.name}
                        className={`border border-[#111111] px-2 py-0.5 font-semibold ${
                          item.source === "beyond" ? "bg-[#ffe600]" : "bg-white"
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

        {/* Note About Me + Experience */}
        <section className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="border-2 border-[#111111] bg-white p-6 shadow-[6px_6px_0_#111111] lg:col-span-5">
            <h2 className="border-b-2 border-[#111111] pb-2 font-display text-2xl font-extrabold uppercase">
              03 / Note About Me
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              {portfolioData.about.creative.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="border-t-2 border-[#111111] pt-3 font-mono text-xs font-bold uppercase">
                HOBBIES: {portfolioData.hobbies.join(" / ")}
              </p>
            </div>
          </div>

          <div className="border-2 border-[#111111] bg-white p-6 shadow-[6px_6px_0_#111111] lg:col-span-7">
            <h2 className="border-b-2 border-[#111111] pb-2 font-display text-2xl font-extrabold uppercase">
              04 / Experience
            </h2>
            <div className="mt-4 space-y-5">
              {portfolioData.experience.map((exp) => (
                <div key={exp.role} className="border-b border-[#111111]/20 pb-4 last:border-b-0">
                  <div className="flex flex-wrap justify-between gap-2 font-mono text-xs font-bold">
                    <span>
                      {exp.role} &mdash; {exp.company}
                    </span>
                    <span className="bg-[#ffe600] px-1.5">{exp.period}</span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
