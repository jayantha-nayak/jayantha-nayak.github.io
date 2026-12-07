"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTemplate } from "@/components/TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export default function ProjectsPage() {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="min-h-screen bg-[#faf9f6] px-5 py-12 text-stone-900">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-500">Work</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-stone-950">Projects</h1>
          <p className="mt-3 max-w-2xl text-stone-600">
            Selected engineering projects across Kubernetes ML security, low-resource NLP, and distributed microservices.
          </p>

          <div className="mt-10 divide-y divide-stone-200 border-t border-stone-300">
            {portfolioData.projects.map((proj) => (
              <article key={proj.slug} className="grid gap-4 py-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="font-mono text-xs text-stone-500">{proj.code}</p>
                  <h2 className="mt-1 text-xl font-semibold text-stone-950">{proj.name}</h2>
                  <div className="mt-3 flex gap-4 text-sm font-medium">
                    <Link href={`/projects/${proj.slug}/`} className="underline underline-offset-4">
                      Case Study
                    </Link>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-stone-600 underline underline-offset-4 hover:text-stone-950"
                      >
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="text-stone-700">{proj.shortDescription}</p>
                  <p className="mt-3 text-sm text-stone-600">
                    <strong className="text-stone-900">Problem:</strong> {proj.problem}
                  </p>
                  <p className="mt-2 text-sm text-stone-600">
                    <strong className="text-stone-900">Solution:</strong> {proj.solution}
                  </p>
                  <p className="mt-3 font-mono text-xs text-stone-500">{proj.techStack.join(" · ")}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="dot-paper min-h-screen bg-[#ffffff] px-4 py-12 text-[#141316] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <span className="font-hand text-2xl font-bold text-[#6b4fd8]">selected engineering systems</span>
        <h1 className="mt-1 font-display text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-3 max-w-2xl text-base text-[#4a484f]">
          Three systems built outside enterprise ETL: Kubernetes ML security, Tulu/Tigalari NLP, and FastAPI microservices.
        </p>

        <div className="mt-10 space-y-6">
          {portfolioData.projects.map((proj, idx) => (
            <article
              key={proj.slug}
              className="sketch-box border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#6b4fd8]">0{idx + 1} // {proj.code}</span>
                  <h2 className="mt-1 font-display text-2xl font-bold">{proj.name}</h2>
                </div>
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sketch-pill inline-flex items-center gap-1 border border-[#141316]/25 bg-white px-3 py-1.5 hover:border-[#6b4fd8] hover:text-[#6b4fd8]"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${proj.slug}/`}
                    className="sketch-pill bg-[#141316] px-3.5 py-1.5 font-medium text-white hover:bg-[#6b4fd8]"
                  >
                    Case Study &rarr;
                  </Link>
                </div>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4a484f]">{proj.shortDescription}</p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[#4a484f]">
                {proj.techStack.map((t) => (
                  <span key={t} className="rounded-md border border-[#141316]/12 bg-white px-2 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
