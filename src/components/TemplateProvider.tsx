"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { TemplateMode } from "@/data/portfolio";

interface TemplateContextValue {
  mode: TemplateMode;
  setMode: (mode: TemplateMode) => void;
  toggleMode: () => void;
  paletteOpen: boolean;
  setPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const TemplateContext = createContext<TemplateContextValue | null>(null);

export function TemplateProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<TemplateMode>("creative");
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get("mode");
    const saved = localStorage.getItem("jn-template-mode");

    if (urlMode === "creative" || urlMode === "professional") {
      setModeState(urlMode);
    } else if (saved === "creative" || saved === "professional") {
      setModeState(saved);
    }

    // Console easter egg for inspecting developers
    console.log(
      "%c> jayantha.nayak // portfolio",
      "color: #a3e635; background: #0f172a; padding: 6px 10px; font-weight: bold; font-family: monospace;"
    );
    console.log(
      "Tip: Press Cmd/Ctrl+K for the command palette, or Shift+M to switch between Creative & Professional modes."
    );
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    localStorage.setItem("jn-template-mode", mode);
  }, [mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.shiftKey && e.key.toLowerCase() === "m" && document.activeElement?.tagName !== "INPUT") {
        setModeState((prev) => (prev === "creative" ? "professional" : "creative"));
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setMode = (next: TemplateMode) => {
    setModeState(next);
  };

  const toggleMode = () => {
    setModeState((prev) => (prev === "creative" ? "professional" : "creative"));
  };

  return (
    <TemplateContext.Provider
      value={{ mode, setMode, toggleMode, paletteOpen, setPaletteOpen }}
    >
      {children}
    </TemplateContext.Provider>
  );
}

export function useTemplate() {
  const ctx = useContext(TemplateContext);
  if (!ctx) {
    throw new Error("useTemplate must be used within TemplateProvider");
  }
  return ctx;
}
