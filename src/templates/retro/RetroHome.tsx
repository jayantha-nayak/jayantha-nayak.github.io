"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Folder, Terminal, User, Cpu, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type WindowId = "about" | "projects" | "skills" | "experience" | "profiles";

export function RetroHome() {
  const [activeWin, setActiveWin] = useState<WindowId>("projects");
  const [startOpen, setStartOpen] = useState(false);

  const desktopIcons: { id: WindowId; label: string; icon: React.ReactNode }[] = [
    { id: "projects", label: "Projects.dir", icon: <Folder className="h-7 w-7 text-[#facc15]" /> },
    { id: "about", label: "About_Me.txt", icon: <User className="h-7 w-7 text-white" /> },
    { id: "skills", label: "Tech_Stack.ini", icon: <Cpu className="h-7 w-7 text-[#93c5fd]" /> },
    { id: "experience", label: "Career.log", icon: <Briefcase className="h-7 w-7 text-[#fca5a5]" /> },
    { id: "profiles", label: "Links.url", icon: <Code2 className="h-7 w-7 text-[#ffffff]" /> },
  ];

  const windowTitles: Record<WindowId, string> = {
    projects: "C:\\Jayantha\\Projects — Explorer",
    about: "About_Me.txt — Notepad",
    skills: "Tech_Stack.ini — System Info",
    experience: "Career.log — Event Viewer",
    profiles: "Links.url — Coding Profiles",
  };

  return (
    <div className="min-h-screen bg-[#008080] pb-16 font-mono text-xs text-black selection:bg-[#000080] selection:text-white">
      <main className="mx-auto grid max-w-6xl gap-6 px-4 pt-6 lg:grid-cols-12">
        {/* Desktop Icons Column */}
        <aside className="flex flex-wrap gap-4 lg:col-span-2 lg:flex-col lg:gap-5">
          {desktopIcons.map((item) => {
            const selected = activeWin === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWin(item.id)}
                className={`flex w-24 flex-col items-center gap-1.5 p-2 text-center text-white ${
                  selected ? "border border-dotted border-white bg-[#000080]/70" : "hover:bg-black/15"
                }`}
              >
                {item.icon}
                <span className="leading-tight drop-shadow-[1px_1px_0_#000]">{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Classic Beveled Window Frame */}
        <section className="border-2 border-b-[#000000] border-l-[#ffffff] border-r-[#000000] border-t-[#ffffff] bg-[#c0c0c0] p-1 shadow-[4px_4px_0_rgba(0,0,0,0.4)] lg:col-span-10">
          {/* Titlebar */}
          <div className="flex items-center justify-between bg-[#000080] px-2.5 py-1.5 text-white">
            <span className="flex items-center gap-2 font-bold">
              <Terminal className="h-3.5 w-3.5" />
              {windowTitles[activeWin]}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveWin("about")}
                className="border border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-1.5 text-[10px] font-bold text-black"
                aria-label="Minimize to About"
              >
                _
              </button>
              <button
                type="button"
                onClick={() => setActiveWin("projects")}
                className="border border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-1.5 text-[10px] font-bold text-black"
                aria-label="Switch to Projects"
              >
                □
              </button>
            </div>
          </div>

          {/* Menu Bar */}
          <div className="flex flex-wrap gap-4 border-b border-[#808080] px-3 py-1.5 text-[11px]">
            {desktopIcons.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWin(item.id)}
                className={`underline-offset-2 ${
                  activeWin === item.id ? "font-bold underline" : "hover:underline"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Window Content Area (Inset Field) */}
          <div className="m-1.5 min-h-[440px] border-2 border-b-[#ffffff] border-l-[#808080] border-r-[#ffffff] border-t-[#808080] bg-white p-5 sm:p-6">
            {activeWin === "projects" && (
              <div className="space-y-5">
                <div className="border-b border-[#808080] pb-3">
                  <h1 className="text-base font-bold">
                    {portfolioData.personal.name} &mdash; Selected Systems (3)
                  </h1>
                  <p className="mt-1 text-[#444]">{portfolioData.about.professional}</p>
                </div>

                <div className="space-y-4">
                  {portfolioData.projects.map((p) => (
                    <div
                      key={p.slug}
                      className="border border-[#808080] bg-[#f4f4f4] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="text-sm text-[#000080]">{p.name}</strong>
                        <div className="flex gap-2">
                          {p.githubUrl && (
                            <a
                              href={p.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-2 py-0.5 text-[11px]"
                            >
                              GitHub <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                          <Link
                            href={`/projects/${p.slug}/`}
                            className="border border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-2 py-0.5 text-[11px] font-bold"
                          >
                            Open Spec
                          </Link>
                        </div>
                      </div>
                      <p className="mt-2 leading-relaxed text-[#222]">{p.shortDescription}</p>
                      <p className="mt-2 text-[11px] text-[#555]">Stack: {p.techStack.join(", ")}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeWin === "about" && (
              <div className="space-y-4">
                <h2 className="border-b border-[#808080] pb-2 text-base font-bold">A Note About Me</h2>
                {portfolioData.about.creative.map((p, i) => (
                  <p key={i} className="leading-relaxed text-[#222]">
                    {p}
                  </p>
                ))}
                <div className="border border-[#808080] bg-[#ffffe1] p-3 text-[11px] space-y-1">
                  <div>
                    <strong>Hobbies:</strong> {portfolioData.hobbies.join(", ")}
                  </div>
                  <div>
                    <strong>Contact:</strong>{" "}
                    <a href={`mailto:${portfolioData.personal.email}`} className="text-[#000080] underline">
                      {portfolioData.personal.email}
                    </a>{" "}
                    |{" "}
                    <a
                      href={portfolioData.personal.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#000080] underline"
                    >
                      LeetCode
                    </a>{" "}
                    |{" "}
                    <a
                      href={portfolioData.personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#000080] underline"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            )}

            {activeWin === "skills" && (
              <div className="space-y-4">
                <h2 className="border-b border-[#808080] pb-2 text-base font-bold">
                  System Configuration &amp; Tech Stack
                </h2>
                {portfolioData.skills.map((group) => (
                  <div key={group.category} className="border border-[#808080] p-3">
                    <div className="font-bold text-[#000080]">[{group.category}]</div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className={`border px-2 py-0.5 ${
                            item.source === "beyond"
                              ? "border-[#000080] bg-[#e6ecff]"
                              : "border-[#808080] bg-[#f4f4f4]"
                          }`}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeWin === "experience" && (
              <div className="space-y-5">
                <h2 className="border-b border-[#808080] pb-2 text-base font-bold">
                  Work History &amp; Education
                </h2>
                {portfolioData.experience.map((exp) => (
                  <div key={exp.role} className="border-b border-[#d4d4d4] pb-3">
                    <div className="flex flex-wrap justify-between font-bold text-[#000080]">
                      <span>
                        {exp.role} &mdash; {exp.company}
                      </span>
                      <span>{exp.period}</span>
                    </div>
                    <p className="text-[#555]">
                      {exp.unit} &bull; {exp.location}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-[#222]">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <strong className="text-[#000080]">{portfolioData.education.degree}</strong>
                  <p className="text-[#444]">
                    {portfolioData.education.institution} ({portfolioData.education.period}) &bull; CGPA{" "}
                    {portfolioData.education.cgpa}
                  </p>
                </div>
              </div>
            )}

            {activeWin === "profiles" && (
              <div className="space-y-4">
                <h2 className="border-b border-[#808080] pb-2 text-base font-bold">Coding Profiles &amp; Contact</h2>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={portfolioData.personal.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-4 py-2 font-bold"
                  >
                    <Code2 className="h-3.5 w-3.5" /> LeetCode (@{portfolioData.personal.leetcodeHandle})
                  </a>
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-4 py-2 font-bold"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" /> GitHub (@{portfolioData.personal.handle})
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Retro Taskbar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t-2 border-white bg-[#c0c0c0] px-2 py-1">
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStartOpen((s) => !s)}
            className="border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] px-3 py-1 font-bold"
          >
            Start
          </button>

          {startOpen && (
            <div className="absolute bottom-9 left-0 w-48 border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] p-1 shadow-md">
              {desktopIcons.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveWin(item.id);
                    setStartOpen(false);
                  }}
                  className="block w-full px-3 py-1.5 text-left hover:bg-[#000080] hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <span className="border border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-[#dfdfdf] px-2.5 py-0.5 text-[11px]">
            {windowTitles[activeWin]}
          </span>
        </div>

        <span className="border border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] px-2 py-0.5 text-[11px]">
          BLR // IN
        </span>
      </div>
    </div>
  );
}
