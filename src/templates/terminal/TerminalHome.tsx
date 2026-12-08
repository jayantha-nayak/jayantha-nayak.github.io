"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type FileKey = "overview" | "projects" | "skills" | "experience" | "about" | "contact";

export function TerminalHome() {
  const [activeFile, setActiveFile] = useState<FileKey>("overview");
  const [input, setInput] = useState("");
  const [log, setLog] = useState<{ cmd: string; out: string }[]>([
    {
      cmd: "uname -a",
      out: "JayanthaOS 2026.12 Bangalore-IN x86_64 — ETL/Data + K8s Security + Tulu NLP",
    },
  ]);

  const files: { key: FileKey; label: string; cmd: string }[] = [
    { key: "overview", label: "README.md", cmd: "cat README.md" },
    { key: "projects", label: "projects/", cmd: "ls -la projects/" },
    { key: "skills", label: "skills.json", cmd: "jq . skills.json" },
    { key: "experience", label: "journey.log", cmd: "cat journey.log" },
    { key: "about", label: "about.txt", cmd: "cat about.txt" },
    { key: "contact", label: "contact.env", cmd: "cat contact.env" },
  ];

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim().toLowerCase();
    if (!raw) return;

    if (raw === "clear") {
      setLog([]);
      setInput("");
      return;
    }

    const map: Record<string, FileKey> = {
      readme: "overview",
      "cat readme.md": "overview",
      projects: "projects",
      "ls projects": "projects",
      "ls projects/": "projects",
      skills: "skills",
      stack: "skills",
      "cat skills.json": "skills",
      experience: "experience",
      journey: "experience",
      about: "about",
      "cat about.txt": "about",
      contact: "contact",
    };

    if (map[raw]) {
      setActiveFile(map[raw]);
      setLog((prev) => [...prev, { cmd: raw, out: `Opened ${map[raw]} in main buffer.` }]);
    } else if (raw === "help") {
      setLog((prev) => [
        ...prev,
        {
          cmd: raw,
          out: "Commands: readme | projects | skills | experience | about | contact | clear",
        },
      ]);
    } else {
      setLog((prev) => [
        ...prev,
        { cmd: raw, out: `bash: ${raw}: command not found (try 'help')` },
      ]);
    }
    setInput("");
  };

  return (
    <div className="min-h-screen bg-[#07090d] font-mono text-sm text-[#c9d1d9] selection:bg-[#3fb950] selection:text-[#07090d]">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Session Banner */}
        <div className="border border-[#30363d] bg-[#0d1117] px-4 py-2.5 text-xs text-[#8b949e]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <span className="text-[#3fb950]">●</span> ssh jayantha@blr-workstation &mdash;{" "}
              {portfolioData.personal.title}
            </span>
            <span>{portfolioData.personal.location}</span>
          </div>
        </div>

        {/* Split Shell Frame */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          {/* Left File Tree & Command History */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="border border-[#30363d] bg-[#0d1117] p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#58a6ff]">
                ~/workspace
              </p>
              <ul className="space-y-1 text-xs">
                {files.map((f) => {
                  const active = activeFile === f.key;
                  return (
                    <li key={f.key}>
                      <button
                        type="button"
                        onClick={() => setActiveFile(f.key)}
                        className={`flex w-full items-center justify-between px-2.5 py-2 text-left transition-colors ${
                          active
                            ? "bg-[#1f2937] text-[#3fb950]"
                            : "text-[#c9d1d9] hover:bg-[#161b22]"
                        }`}
                      >
                        <span>
                          {active ? "> " : "  "}
                          {f.label}
                        </span>
                        <span className="text-[10px] text-[#8b949e]">{f.cmd}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#30363d] pt-4 text-xs">
                <a
                  href={portfolioData.personal.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#3fb950] px-2.5 py-1.5 text-[#3fb950] hover:bg-[#3fb950] hover:text-[#07090d]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  leetcode/{portfolioData.personal.leetcodeHandle}
                </a>
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-[#30363d] px-2.5 py-1.5 text-[#c9d1d9] hover:border-[#58a6ff]"
                >
                  github ↗
                </a>
              </div>
            </div>

            {/* Interactive Prompt Box */}
            <div className="border border-[#30363d] bg-[#0d1117] p-4 text-xs">
              <p className="mb-2 text-[#8b949e]"># interactive buffer (try: help, projects, skills)</p>
              <div className="mb-3 max-h-40 space-y-2 overflow-y-auto">
                {log.map((entry, idx) => (
                  <div key={idx}>
                    <div className="text-[#3fb950]">
                      <span className="text-[#58a6ff]">$</span> {entry.cmd}
                    </div>
                    <div className="text-[#8b949e]">{entry.out}</div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleRun} className="flex items-center border-t border-[#30363d] pt-2.5">
                <span className="mr-2 text-[#3fb950]">$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="enter command..."
                  aria-label="Terminal command input"
                  className="w-full bg-transparent text-white placeholder-[#484f58] outline-none"
                />
              </form>
            </div>
          </aside>

          {/* Right Main Terminal Buffer */}
          <section className="border border-[#30363d] bg-[#0d1117] p-5 sm:p-7 lg:col-span-8">
            <div className="mb-5 border-b border-[#30363d] pb-3 text-xs text-[#8b949e]">
              <span className="text-[#3fb950]">jayantha@blr</span>:
              <span className="text-[#58a6ff]">~</span>$ {files.find((f) => f.key === activeFile)?.cmd}
            </div>

            {activeFile === "overview" && (
              <div className="space-y-6">
                <pre className="overflow-x-auto text-[11px] leading-tight text-[#58a6ff]">
{`     _                         _   _
    | | __ _ _   _  __ _ _ __ | |_| |__   __ _
    | |/ _\` | | | |/ _\` | '_ \\| __| '_ \\ / _\` |
   _/ | (_| | |_| | (_| | | | | |_| | | | (_| |
  |__/ \\__,_|\\__, |\\__,_|_| |_|\\__|_| |_|\\__,_|`}
                </pre>

                <div>
                  <h1 className="text-xl font-bold text-white">
                    {portfolioData.personal.name} &mdash; {portfolioData.personal.title}
                  </h1>
                  <p className="mt-2 leading-relaxed text-[#c9d1d9]">
                    {portfolioData.about.professional}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {portfolioData.projects.map((p) => (
                    <div key={p.slug} className="border border-[#30363d] bg-[#161b22] p-3.5 text-xs">
                      <span className="text-[#3fb950]">{p.code}</span>
                      <p className="mt-1 font-semibold text-white">{p.name}</p>
                      <Link
                        href={`/projects/${p.slug}/`}
                        className="mt-2 inline-block text-[#58a6ff] underline underline-offset-4"
                      >
                        inspect &rarr;
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveFile("projects")}
                    className="border border-[#3fb950] bg-[#3fb950]/10 px-3 py-1.5 text-[#3fb950]"
                  >
                    ls projects/
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFile("skills")}
                    className="border border-[#30363d] px-3 py-1.5 text-[#c9d1d9] hover:border-[#58a6ff]"
                  >
                    jq . skills.json
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFile("about")}
                    className="border border-[#30363d] px-3 py-1.5 text-[#c9d1d9] hover:border-[#58a6ff]"
                  >
                    cat about.txt
                  </button>
                </div>
              </div>
            )}

            {activeFile === "projects" && (
              <div className="space-y-6">
                {portfolioData.projects.map((p, i) => (
                  <article key={p.slug} className="border border-[#30363d] bg-[#161b22] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[#3fb950]">drwxr-xr-x 0{i + 1} {p.code}/</span>
                      <div className="flex gap-3">
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#58a6ff] hover:underline"
                          >
                            git_remote <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <Link href={`/projects/${p.slug}/`} className="text-[#3fb950] hover:underline">
                          cat SPEC.md &rarr;
                        </Link>
                      </div>
                    </div>
                    <h2 className="mt-2 text-base font-bold text-white">{p.name}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8b949e]">{p.shortDescription}</p>
                    <p className="mt-3 text-[11px] text-[#c9d1d9]">
                      stack: [{p.techStack.join(", ")}]
                    </p>
                  </article>
                ))}
              </div>
            )}

            {activeFile === "skills" && (
              <div className="space-y-4 text-xs">
                <p className="text-[#8b949e]">{"{"}</p>
                {portfolioData.skills.map((group) => (
                  <div key={group.category} className="pl-4">
                    <span className="text-[#58a6ff]">&quot;{group.category}&quot;</span>: [
                    <div className="flex flex-wrap gap-1.5 py-1.5 pl-4">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className={`border px-2 py-0.5 ${
                            item.source === "beyond"
                              ? "border-[#3fb950]/40 text-[#3fb950]"
                              : "border-[#30363d] text-[#c9d1d9]"
                          }`}
                        >
                          &quot;{item.name}&quot;
                        </span>
                      ))}
                    </div>
                    ],
                  </div>
                ))}
                <p className="text-[#8b949e]">{"}"}</p>
              </div>
            )}

            {activeFile === "experience" && (
              <div className="space-y-6 text-xs">
                {portfolioData.experience.map((exp) => (
                  <div key={exp.role} className="border-l-2 border-[#3fb950] pl-4">
                    <div className="flex flex-wrap justify-between gap-2 text-white">
                      <strong>
                        {exp.role} @ {exp.company}
                      </strong>
                      <span className="text-[#3fb950]">{exp.period}</span>
                    </div>
                    <p className="text-[#8b949e]">
                      {exp.unit} &bull; {exp.location}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-[#c9d1d9]">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="border-l-2 border-[#58a6ff] pl-4">
                  <strong className="text-white">{portfolioData.education.degree}</strong>
                  <p className="text-[#8b949e]">
                    {portfolioData.education.institution} &bull; {portfolioData.education.period} &bull; CGPA{" "}
                    {portfolioData.education.cgpa}
                  </p>
                </div>
              </div>
            )}

            {activeFile === "about" && (
              <div className="space-y-4 text-xs leading-relaxed text-[#c9d1d9]">
                {portfolioData.about.creative.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p className="border-t border-[#30363d] pt-3 text-[#3fb950]">
                  HOBBIES: {portfolioData.hobbies.join(" | ")}
                </p>
              </div>
            )}

            {activeFile === "contact" && (
              <div className="space-y-2 text-xs">
                <p>
                  <span className="text-[#8b949e]">NAME=</span>
                  <span className="text-white">&quot;{portfolioData.personal.name}&quot;</span>
                </p>
                <p>
                  <span className="text-[#8b949e]">EMAIL=</span>
                  <a href={`mailto:${portfolioData.personal.email}`} className="text-[#3fb950] underline">
                    &quot;{portfolioData.personal.email}&quot;
                  </a>
                </p>
                <p>
                  <span className="text-[#8b949e]">GITHUB=</span>
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#58a6ff] underline"
                  >
                    &quot;{portfolioData.personal.github}&quot;
                  </a>
                </p>
                <p>
                  <span className="text-[#8b949e]">LEETCODE=</span>
                  <a
                    href={portfolioData.personal.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3fb950] underline"
                  >
                    &quot;{portfolioData.personal.leetcode}&quot;
                  </a>
                </p>
                <p>
                  <span className="text-[#8b949e]">LOCATION=</span>
                  <span className="text-white">&quot;{portfolioData.personal.location}&quot;</span>
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
