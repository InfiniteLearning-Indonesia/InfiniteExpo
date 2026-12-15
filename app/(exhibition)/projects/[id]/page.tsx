import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, mediaUrl, plainText } from "@/lib/exhibition";
import ProjectDetail from "@/components/ProjectDetail";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string; poster?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id).catch(() => null);
  if (!project) return { title: "Proyek" };
  const description = plainText(project.description).slice(0, 165) || "Karya capstone Infinite Learning Indonesia.";
  const thumbnail = mediaUrl(project.thumbnail);
  return {
    title: project.title,
    description,
    alternates: { canonical: "/projects/" + id },
    openGraph: { title: project.title, description, url: "/projects/" + id, ...(thumbnail && { images: [{ url: thumbnail, alt: project.title }] }) },
  };
}

export default async function ProjectDetailsPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { from, poster } = await searchParams;
  const project = await getProject(id);
  if (!project) notFound();
  const back = typeof from === "string" && /^\/(?:projects|programs)(?:\?[^#\r\n]*)?$/.test(from) ? from : "/projects";
  return <ProjectDetail project={project} back={back} backLabel={back.startsWith("/programs") ? "Kembali ke program" : "Kembali ke galeri"} posterOrigin={poster === "hero" ? "hero" : "gallery"} />;
}
