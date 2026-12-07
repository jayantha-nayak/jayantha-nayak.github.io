"use client";

import { useEffect } from "react";
import { Printer } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ResumePage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      window.print();
    }
  }, []);

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-10 text-stone-900">
      <div className="mx-auto max-w-4xl">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-stone-950">Resume</h1>
            <p className="text-sm text-stone-600">Clean print-ready format &mdash; click Download / Print PDF to save.</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-800"
          >
            <Printer className="h-4 w-4" />
            Download / Print PDF
          </button>
        </div>

        <article className="border border-stone-300 bg-white p-8 shadow-sm sm:p-10">
          <header className="border-b border-stone-300 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-stone-950">
              {portfolioData.personal.name.toUpperCase()}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {portfolioData.personal.location} &bull; {portfolioData.personal.phone} &bull;{" "}
              {portfolioData.personal.email} &bull; {portfolioData.personal.github}
            </p>
          </header>

          <section className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500">Summary</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-700">{portfolioData.about.professional}</p>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500">Work History</h3>
            <div className="mt-2 space-y-4">
              {portfolioData.experience.map((exp) => (
                <div key={exp.role}>
                  <div className="flex flex-wrap justify-between text-sm font-semibold text-stone-900">
                    <span>
                      {exp.company} &mdash; {exp.role} ({exp.unit})
                    </span>
                    <span className="font-normal text-stone-500">{exp.period}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-stone-700">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500">Featured Projects</h3>
            <div className="mt-2 space-y-3">
              {portfolioData.projects.map((p) => (
                <div key={p.slug}>
                  <div className="text-sm font-semibold text-stone-900">
                    {p.name} <span className="font-mono text-xs font-normal text-stone-500">({p.code})</span>
                  </div>
                  <p className="text-sm text-stone-700">{p.shortDescription}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500">Technical Skills</h3>
            <div className="mt-2 space-y-1.5 text-sm text-stone-700">
              {portfolioData.skills.map((g) => (
                <p key={g.category}>
                  <strong className="text-stone-900">{g.category}:</strong>{" "}
                  {g.items.map((i) => i.name).join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500">Education</h3>
              <p className="mt-1.5 text-sm font-semibold text-stone-900">{portfolioData.education.institution}</p>
              <p className="text-sm text-stone-700">
                {portfolioData.education.degree} (CGPA: {portfolioData.education.cgpa}) &bull;{" "}
                {portfolioData.education.period}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500">Certifications &amp; Awards</h3>
              <ul className="mt-1.5 space-y-1 text-sm text-stone-700">
                {portfolioData.certifications.map((c) => (
                  <li key={c.title}>
                    {c.title} ({c.date})
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
