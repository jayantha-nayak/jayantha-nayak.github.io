"use client";

import Link from "next/link";
import { ArrowUpRight, Code2, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ProfessionalHome() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 selection:bg-stone-900 selection:text-white">
      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        {/* Editorial Monograph Header */}
        <section className="border-b border-stone-300 pb-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
                {portfolioData.personal.location} &bull; {portfolioData.personal.title}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-stone-950 sm:text-6xl">
                {portfolioData.personal.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
                {portfolioData.about.professional}
              </p>
            </div>

            <div className="border-l border-stone-300 pl-5 text-sm text-stone-600 lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-wider text-stone-400">Current Focus</p>
              <p className="mt-1 font-medium text-stone-900">
                Data Engineering (Snowflake, Azure, Databricks), Kubernetes Security &amp; Distributed Backends
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-medium">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="inline-flex items-center gap-2 bg-stone-900 px-4 py-2.5 text-white transition-colors hover:bg-stone-800"
            >
              <Mail className="h-4 w-4" />
              {portfolioData.personal.email}
            </a>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-4 py-2.5 text-stone-800 transition-colors hover:border-stone-900"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={portfolioData.personal.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-4 py-2.5 text-stone-800 transition-colors hover:border-stone-900"
            >
              <Code2 className="h-4 w-4" />
              LeetCode @{portfolioData.personal.leetcodeHandle}
            </a>
          </div>

          {/* Verified Impact Strip */}
          <div className="mt-10 grid grid-cols-2 border-y border-stone-300 sm:grid-cols-4">
            <div className="border-r border-stone-200 py-4 pr-4">
              <span className="font-serif text-2xl font-semibold text-stone-950">~3 yrs</span>
              <p className="mt-0.5 text-xs text-stone-500">Enterprise Data &amp; ETL</p>
            </div>
            <div className="border-r border-stone-200 px-4 py-4">
              <span className="font-serif text-2xl font-semibold text-stone-950">95%</span>
              <p className="mt-0.5 text-xs text-stone-500">Manual validation time saved</p>
            </div>
            <div className="border-r border-stone-200 px-4 py-4">
              <span className="font-serif text-2xl font-semibold text-stone-950">40%</span>
              <p className="mt-0.5 text-xs text-stone-500">Stored procedure load reduction</p>
            </div>
            <div className="py-4 pl-4">
              <span className="font-serif text-2xl font-semibold text-stone-950">8.9 / 10</span>
              <p className="mt-0.5 text-xs text-stone-500">B.E. ECE (MITE Karnataka)</p>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="border-b border-stone-300 py-12">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl font-semibold text-stone-950">Selected Projects</h2>
            <Link href="/projects/" className="text-sm font-medium text-stone-600 underline underline-offset-4 hover:text-stone-950">
              All project details &rarr;
            </Link>
          </div>

          <div className="divide-y divide-stone-200 border-t border-stone-200">
            {portfolioData.projects.map((proj) => (
              <article key={proj.slug} className="grid gap-5 py-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-stone-500">{proj.code}</p>
                  <h3 className="mt-1 text-lg font-semibold text-stone-950">{proj.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium">
                    <Link
                      href={`/projects/${proj.slug}/`}
                      className="text-stone-900 underline underline-offset-4 hover:text-stone-600"
                    >
                      Project Details
                    </Link>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-stone-600 underline underline-offset-4 hover:text-stone-950"
                      >
                        GitHub <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm leading-relaxed text-stone-700">{proj.shortDescription}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-stone-600">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  <p className="mt-3 font-mono text-xs text-stone-500">{proj.techStack.join(" · ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Expertise */}
        <section className="border-b border-stone-300 py-12">
          <h2 className="mb-6 font-serif text-2xl font-semibold text-stone-950">Technical Expertise</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.skills.map((group) => (
              <div key={group.category} className="border-t border-stone-300 pt-3">
                <h3 className="text-sm font-semibold text-stone-900">{group.category}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {group.items.map((i) => i.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section className="border-b border-stone-300 py-12">
          <h2 className="mb-8 font-serif text-2xl font-semibold text-stone-950">Experience &amp; Education</h2>
          <div className="space-y-8">
            {portfolioData.experience.map((exp) => (
              <div key={exp.role} className="grid gap-2 md:grid-cols-12">
                <div className="text-sm text-stone-500 md:col-span-4">
                  <p className="font-medium text-stone-800">{exp.period}</p>
                  <p>{exp.location}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="text-base font-semibold text-stone-950">
                    {exp.role} &mdash; {exp.company}
                  </h3>
                  <p className="text-sm text-stone-500">{exp.unit}</p>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-stone-700">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            <div className="grid gap-2 border-t border-stone-200 pt-6 md:grid-cols-12">
              <div className="text-sm text-stone-500 md:col-span-4">
                <p className="font-medium text-stone-800">{portfolioData.education.period}</p>
                <p>CGPA: {portfolioData.education.cgpa}</p>
              </div>
              <div className="md:col-span-8">
                <h3 className="text-base font-semibold text-stone-950">{portfolioData.education.degree}</h3>
                <p className="text-sm text-stone-600">
                  {portfolioData.education.institution}, {portfolioData.education.location}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications & Contact */}
        <section className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="mb-4 font-serif text-2xl font-semibold text-stone-950">Certifications &amp; Awards</h2>
            <ul className="space-y-2.5 text-sm text-stone-700">
              {portfolioData.certifications.map((c) => (
                <li key={c.title} className="flex flex-wrap justify-between gap-2 border-b border-stone-200 pb-2">
                  <span className="font-medium text-stone-900">{c.title}</span>
                  <span className="text-stone-500">{c.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-stone-100 p-6 md:col-span-5">
            <h2 className="font-serif text-xl font-semibold text-stone-950">Contact</h2>
            <p className="mt-2 text-sm text-stone-600">{portfolioData.personal.availability}</p>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <span className="text-stone-500">Email: </span>
                <a href={`mailto:${portfolioData.personal.email}`} className="font-medium underline underline-offset-4">
                  {portfolioData.personal.email}
                </a>
              </p>
              <p>
                <span className="text-stone-500">GitHub: </span>
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-4"
                >
                  github.com/{portfolioData.personal.handle}
                </a>
              </p>
              <p>
                <span className="text-stone-500">LeetCode: </span>
                <a
                  href={portfolioData.personal.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-4"
                >
                  leetcode.com/u/{portfolioData.personal.leetcodeHandle}
                </a>
              </p>
              <p className="pt-2 text-xs text-stone-500">
                <strong className="text-stone-700">Interests:</strong> {portfolioData.hobbies.join(" · ")}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
