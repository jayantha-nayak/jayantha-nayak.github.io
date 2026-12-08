"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TEMPLATE_MODES, type TemplateMode } from "@/data/portfolio";

interface TemplateContextValue {
  mode: TemplateMode;
  setMode: (mode: TemplateMode) => void;
  toggleMode: () => void;
  paletteOpen: boolean;
  setPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const TemplateContext = createContext<TemplateContextValue | null>(null);
const VALID_MODES = new Set<TemplateMode>(TEMPLATE_MODES.map((m) => m.id));

export function TemplateProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<TemplateMode>("creative");
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get("mode") as TemplateMode | null;
    const saved = localStorage.getItem("jn-template-mode") as TemplateMode | null;

    if (urlMode && VALID_MODES.has(urlMode)) {
      setModeState(urlMode);
    } else if (saved && VALID_MODES.has(saved)) {
      setModeState(saved);
    }

    console.log(
      "%c> jayantha.nayak // 5-template portfolio",
      "color: #b8a8f5; background: #141316; padding: 6px 10px; font-weight: bold; font-family: monospace;"
    );
    console.log(
      "Templates: creative | professional | terminal | brutalist | retro — Press Cmd/Ctrl+K or Shift+M to switch."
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
      } else if (
        e.shiftKey &&
        e.key.toLowerCase() === "m" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        setModeState((prev) => {
          const idx = TEMPLATE_MODES.findIndex((m) => m.id === prev);
          return TEMPLATE_MODES[(idx + 1) % TEMPLATE_MODES.length].id;
        });
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setMode = (next: TemplateMode) => {
    if (VALID_MODES.has(next)) setModeState(next);
  };

  const toggleMode = () => {
    setModeState((prev) => {
      const idx = TEMPLATE_MODES.findIndex((m) => m.id === prev);
      return TEMPLATE_MODES[(idx + 1) % TEMPLATE_MODES.length].id;
    });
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
