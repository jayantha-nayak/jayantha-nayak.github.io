"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTemplate } from "@/components/TemplateProvider";
import { portfolioData } from "@/data/portfolio";

export default function ProjectsPage() {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="min-h-screen bg-[#fafaf8] px-5 py-12 text-stone-900">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">Work</p>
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
    <main className="min-h-screen bg-[#0c0d0e] px-4 py-12 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs text-lime-400">ls -la ~/projects</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Selected Engineering Systems</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Three deep-dive systems built outside enterprise ETL: Kubernetes ML security, Tulu/Tigalari NLP, and FastAPI microservices.
        </p>

        <div className="mt-10 space-y-6">
          {portfolioData.projects.map((proj, idx) => (
            <article
              key={proj.slug}
              className="border-2 border-zinc-800 bg-[#111315] p-6 transition-colors hover:border-lime-400"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-amber-300">0{idx + 1} // {proj.code}</span>
                  <h2 className="mt-1 text-2xl font-bold text-white">{proj.name}</h2>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-zinc-700 px-3 py-1.5 text-zinc-300 hover:border-lime-400 hover:text-lime-300"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${proj.slug}/`}
                    className="border border-lime-400 bg-lime-400 px-3 py-1.5 font-bold text-zinc-950"
                  >
                    Open Spec &rarr;
                  </Link>
                </div>
              </div>
              <p className="mt-3 max-w-3xl text-sm text-zinc-300">{proj.shortDescription}</p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400">
                {proj.techStack.map((t) => (
                  <span key={t} className="border border-zinc-800 bg-zinc-900 px-2 py-0.5">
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
