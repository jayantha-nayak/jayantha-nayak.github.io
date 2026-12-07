"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTemplate } from "./TemplateProvider";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="min-h-screen bg-[#faf9f6] px-5 py-12 text-stone-900">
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
    <main className="dot-paper min-h-screen bg-[#ffffff] px-4 py-12 text-[#141316] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/projects/" className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4a484f] hover:text-[#6b4fd8]">
          <ArrowLeft className="h-3.5 w-3.5" /> back to projects
        </Link>

        <div className="sketch-box mt-6 border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#6b4fd8]">SPEC // {project.code}</span>
              <h1 className="mt-1 font-display text-3xl font-bold">{project.name}</h1>
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-pill inline-flex items-center gap-1.5 bg-[#6b4fd8] px-3.5 py-2 font-mono text-xs font-medium text-white"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="mt-4 text-base leading-relaxed text-[#4a484f]">{project.shortDescription}</p>

          <div className="mt-8 grid gap-6 border-t border-[#e8e6e2] pt-6 md:grid-cols-2">
            <div className="sketch-pill border border-[#141316]/12 bg-white p-4">
              <h2 className="font-mono text-xs font-semibold text-[#6b4fd8]">01 // PROBLEM</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a484f]">{project.problem}</p>
            </div>
            <div className="sketch-pill border border-[#141316]/12 bg-white p-4">
              <h2 className="font-mono text-xs font-semibold text-[#1f8a52]">02 // SOLUTION</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a484f]">{project.solution}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-[#e8e6e2] pt-6">
            <h2 className="font-mono text-xs font-semibold text-[#6b4fd8]">03 // ARCHITECTURE</h2>
            <div className="mt-3 space-y-2 font-mono text-xs">
              {project.architecture.map((layer, i) => (
                <div key={i} className="rounded-lg border border-[#141316]/12 bg-white p-3.5 text-[#4a484f]">
                  {layer}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-[#e8e6e2] pt-6">
            <h2 className="font-mono text-xs font-semibold text-[#6b4fd8]">04 // ENGINEERING DECISIONS</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#4a484f]">
              {project.engineeringDecisions.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-[#e8e6e2] pt-6">
            <h2 className="font-mono text-xs text-[#8e8c95]">05 // TECH STACK</h2>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
              {project.techStack.map((t) => (
                <span key={t} className="rounded-md border border-[#141316]/15 bg-white px-2.5 py-1">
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
