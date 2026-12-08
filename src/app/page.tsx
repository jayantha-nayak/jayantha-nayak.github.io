"use client";

import { useTemplate } from "@/components/TemplateProvider";
import { CreativeHome } from "@/templates/creative/CreativeHome";
import { ProfessionalHome } from "@/templates/professional/ProfessionalHome";
import { TerminalHome } from "@/templates/terminal/TerminalHome";
import { BrutalistHome } from "@/templates/brutalist/BrutalistHome";
import { RetroHome } from "@/templates/retro/RetroHome";
import { PipelineHome } from "@/templates/pipeline/PipelineHome";
import { MatrixHome } from "@/templates/matrix/MatrixHome";
import { SpaceHome } from "@/templates/space/SpaceHome";
import { NatureHome } from "@/templates/nature/NatureHome";
import { ArcadeHome } from "@/templates/arcade/ArcadeHome";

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
    case "pipeline":
      return <PipelineHome />;
    case "matrix":
      return <MatrixHome />;
    case "space":
      return <SpaceHome />;
    case "nature":
      return <NatureHome />;
    case "arcade":
      return <ArcadeHome />;
    case "creative":
    default:
      return <CreativeHome />;
  }
}
