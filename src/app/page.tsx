"use client";

import { useTemplate } from "@/components/TemplateProvider";
import { CreativeHome } from "@/templates/creative/CreativeHome";
import { ProfessionalHome } from "@/templates/professional/ProfessionalHome";

export default function HomePage() {
  const { mode } = useTemplate();
  return mode === "professional" ? <ProfessionalHome /> : <CreativeHome />;
}
