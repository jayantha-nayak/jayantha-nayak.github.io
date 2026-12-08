"use client";

import { useTemplate } from "@/components/TemplateProvider";
import { CreativeHome } from "@/templates/creative/CreativeHome";
import { ProfessionalHome } from "@/templates/professional/ProfessionalHome";
import { TerminalHome } from "@/templates/terminal/TerminalHome";
import { BrutalistHome } from "@/templates/brutalist/BrutalistHome";
import { RetroHome } from "@/templates/retro/RetroHome";

export default function HomePage() {
  const { mode } = useTemplate();

  switch (mode) {
    case "professional":
      return <ProfessionalHome />;
    case "terminal":
      return <TerminalHome />;
    case "brutalist":
      return <BrutalistHome />;
    case "retro":
      return <RetroHome />;
    case "creative":
    default:
      return <CreativeHome />;
  }
}
