"use client";

import { useTemplate } from "@/components/TemplateProvider";
import { CreativeHome } from "@/templates/creative/CreativeHome";
import { ProfessionalHome } from "@/templates/professional/ProfessionalHome";
import { TerminalHome } from "@/templates/terminal/TerminalHome";
import { BrutalistHome } from "@/templates/brutalist/BrutalistHome";
import { RetroHome } from "@/templates/retro/RetroHome";
import { MatrixHome } from "@/templates/matrix/MatrixHome";
import { SpaceHome } from "@/templates/space/SpaceHome";
import { NatureHome } from "@/templates/nature/NatureHome";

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
    case "matrix":
      return <MatrixHome />;
    case "space":
      return <SpaceHome />;
    case "nature":
      return <NatureHome />;
    case "creative":
    default:
      return <CreativeHome />;
  }
}
