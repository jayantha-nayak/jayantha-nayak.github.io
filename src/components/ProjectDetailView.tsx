"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="min-h-screen bg-[#fafaf8] px-5 py-12 text-stone-900">
        <div className="mx-auto max-w-4xl">
          <Link href="/projects/" className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-950">
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>

          <p className="mt-6 font-mono text-xs uppercase tracking-wider text-stone-500">{project.code}</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-stone-950 sm:text-4xl">{project.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">{project.shortDescription}</p>

          {project.githubUrl && (
            <div className="mt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800"
              >
                View Repository <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}

          <div className="mt-10 space-y-8 border-t border-stone-300 pt-8">
            <section>
              <h2 className="font-serif text-xl font-semibold text-stone-950">Problem</h2>
              <p className="mt-2 leading-relaxed text-stone-700">{project.problem}</p>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-stone-950">Solution</h2>
              <p className="mt-2 leading-relaxed text-stone-700">{project.solution}</p>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-stone-950">Architecture</h2>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
                {project.architecture.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-stone-950">Key Engineering Decisions</h2>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
                {project.engineeringDecisions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-stone-950">Tech Stack</h2>
              <p className="mt-2 font-mono text-xs text-stone-600">{project.techStack.join(" · ")}</p>
            </section>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0c0d0e] px-4 py-12 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/projects/" className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-lime-300">
          <ArrowLeft className="h-3.5 w-3.5" /> cd ../projects
        </Link>

        <div className="mt-6 border-2 border-zinc-800 bg-[#111315] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-lime-400">PROJECT_SPEC // {project.code}</span>
              <h1 className="mt-1 text-3xl font-bold text-white">{project.name}</h1>
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-2 border-lime-400 bg-lime-400 px-3.5 py-1.5 font-mono text-xs font-bold text-zinc-950"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{project.shortDescription}</p>

          <div className="mt-8 grid gap-6 border-t border-zinc-800 pt-6 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs text-amber-300">01 // PROBLEM</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.problem}</p>
            </div>
            <div>
              <h2 className="font-mono text-xs text-lime-400">02 // SOLUTION</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.solution}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-zinc-800 pt-6">
            <h2 className="font-mono text-xs text-lime-400">03 // ARCHITECTURE_LAYERS</h2>
            <div className="mt-3 space-y-2 font-mono text-xs">
              {project.architecture.map((layer, i) => (
                <div key={i} className="border border-zinc-800 bg-zinc-950 p-3 text-zinc-300">
                  {layer}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-zinc-800 pt-6">
            <h2 className="font-mono text-xs text-lime-400">04 // ENGINEERING_DECISIONS</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
              {project.engineeringDecisions.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-zinc-800 pt-6">
            <h2 className="font-mono text-xs text-zinc-400">05 // STACK</h2>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
              {project.techStack.map((t) => (
                <span key={t} className="border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-zinc-200">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
