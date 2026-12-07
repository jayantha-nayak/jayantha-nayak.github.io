import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/ProjectDetailView";

export function generateStaticParams() {
  return portfolioData.projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
