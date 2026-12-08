"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { portfolioData, type TemplateMode } from "@/data/portfolio";

export function JourneyFlow({ variant = "creative" }: { variant?: TemplateMode }) {
  const [activeIdx, setActiveIdx] = useState(2); // Default focus on Associate Software Engineer
  const current = portfolioData.journey[activeIdx] ?? portfolioData.journey[0];

  const isDark = variant === "matrix" || variant === "space" || variant === "terminal";

  const nodeCardClass = (active: boolean) => {
    switch (variant) {
      case "professional":
        return active
          ? "border-stone-900 bg-stone-900 text-white"
          : "border-stone-300 bg-white text-stone-900 hover:border-stone-600";
      case "matrix":
        return active
          ? "border-[#00ff41] bg-[#00ff41]/15 text-[#00ff41] shadow-[0_0_16px_rgba(0,255,65,0.25)]"
          : "border-[#00ff41]/30 bg-black/80 text-[#bbf7d0] hover:border-[#00ff41]";
      case "space":
        return active
          ? "rounded-2xl border-indigo-400 bg-indigo-950/80 text-white shadow-[0_0_20px_rgba(99,102,241,0.35)]"
          : "rounded-2xl border-white/15 bg-[#080b1f]/80 text-slate-300 hover:border-indigo-400/60";
      case "nature":
        return active
          ? "rounded-2xl border-[#173324] bg-[#173324] text-white"
          : "rounded-2xl border-[#2f6f44]/25 bg-white/85 text-[#173324] hover:border-[#2f6f44]";
      case "brutalist":
        return active
          ? "border-2 border-[#111111] bg-[#ffe600] text-[#111111] shadow-[4px_4px_0_#111111]"
          : "border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#f3f0e6]";
      case "terminal":
        return active
          ? "border-[#3fb950] bg-[#161b22] text-[#3fb950]"
          : "border-[#30363d] bg-[#0d1117] text-[#c9d1d9] hover:border-[#58a6ff]";
      case "retro":
        return active
          ? "border-2 border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-[#000080] text-white"
          : "border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] text-black";
      case "creative":
      default:
        return active
          ? "sketch-pill border-[1.5px] border-[#141316] bg-[#141316] text-white shadow-[0_12px_24px_-14px_rgba(20,19,22,0.6)]"
          : "sketch-pill border-[1.5px] border-[#141316]/20 bg-white text-[#141316] hover:border-[#6b4fd8]";
    }
  };

  const detailBoxClass = () => {
    switch (variant) {
      case "professional":
        return "border border-stone-300 bg-stone-50 text-stone-800";
      case "matrix":
        return "border border-[#00ff41]/45 bg-black/85 text-[#bbf7d0]";
      case "space":
        return "rounded-2xl border border-indigo-400/30 bg-[#080b1f]/85 text-slate-200 backdrop-blur-md";
      case "nature":
        return "rounded-3xl border border-[#2f6f44]/25 bg-white/90 text-[#173324]";
      case "brutalist":
        return "border-2 border-[#111111] bg-white text-[#111111] shadow-[6px_6px_0_#111111]";
      case "terminal":
        return "border border-[#30363d] bg-[#0d1117] text-[#c9d1d9]";
      case "retro":
        return "border-2 border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-white text-black";
      case "creative":
      default:
        return "sketch-box border-[1.5px] border-[#141316] bg-[#f6f5f2] text-[#141316]";
    }
  };

  const lineStroke =
    variant === "matrix"
      ? "#00ff41"
      : variant === "space"
        ? "#818cf8"
        : variant === "nature"
          ? "#2f6f44"
          : variant === "professional"
            ? "#44403c"
            : "#6b4fd8";

  return (
    <div>
      {/* Animated SVG Flow Line (Desktop) */}
      <svg
        className="mb-3 hidden h-6 w-full md:block"
        viewBox="0 0 1000 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M 100 12 L 900 12" stroke={lineStroke} strokeOpacity="0.22" strokeWidth="2" fill="none" />
        <path
          d="M 100 12 L 900 12"
          stroke={lineStroke}
          strokeWidth="2.5"
          fill="none"
          className={variant === "professional" ? "" : "anim-dash"}
        />
        {[125, 375, 625, 875].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy="12"
            r={i === activeIdx ? "6" : "4"}
            fill={i === activeIdx ? lineStroke : isDark ? "#0d1117" : "#ffffff"}
            stroke={lineStroke}
            strokeWidth="2"
          />
        ))}
      </svg>

      {/* Connected 4-Stage Flow Nodes */}
      <div className="grid gap-3 md:grid-cols-4">
        {portfolioData.journey.map((node, idx) => {
          const active = idx === activeIdx;
          return (
            <div key={node.step} className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full flex-col justify-between border p-4 text-left transition-all ${nodeCardClass(active)}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] opacity-80">
                    <span>STAGE {node.step}</span>
                    <span>{node.period}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug">{node.title}</h3>
                  <p className="mt-1 text-xs opacity-80">{node.org}</p>
                </div>
                <div className="mt-3 font-mono text-[11px] font-semibold opacity-90">{node.badge}</div>
              </button>
              {idx < portfolioData.journey.length - 1 && (
                <div className="hidden items-center justify-center md:flex lg:hidden" aria-hidden="true">
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Stage Detail Panel */}
      <div className={`mt-4 p-5 ${detailBoxClass()}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-xs opacity-70">
              {current.step} // {current.period}
            </span>
            <h4 className="text-lg font-bold">
              {current.title} &mdash; {current.org}
            </h4>
          </div>
          <span className="font-mono text-xs font-semibold opacity-85">{current.badge}</span>
        </div>
        <p className="mt-2 text-sm opacity-85">{current.summary}</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm opacity-90">
          {current.details.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
