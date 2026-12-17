"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Layers, Trophy } from "lucide-react";
import ProjectImage from "@/components/ProjectImage";
import type { Project } from "@/lib/api/project.api";
import { categoryLabels, type ProjectCategory } from "@/lib/api/project.api";
import PosterTransition, { posterNavigation } from "./PosterTransition";

export type Cover = Pick<Project, "id" | "title" | "team_name" | "category" | "batch" | "is_best_product"> & {
  image?: string;
};

export function categoryName(category?: string) {
  return categoryLabels[category as ProjectCategory] || "Capstone Project";
}

export function ProjectCover({ src, title, sizes, eager = false, contain = false }: {
  src?: string; title: string; sizes: string; eager?: boolean; contain?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  if (!src || failedSource === src) {
    return <div className="expo-cover-fallback" aria-hidden="true"><Layers strokeWidth={0.9} /></div>;
  }
  return (
    <ProjectImage
      src={src}
      alt={title}
      fill
      sizes={sizes}
      fetchPriority={eager ? "high" : undefined}
      loading={eager ? "eager" : "lazy"}
      className={contain ? "expo-cover-image contain" : "expo-cover-image"}
      onError={() => setFailedSource(src)}
    />
  );
}

export function ProjectCard({ project, returnTo }: { project: Cover; returnTo?: string }) {
  const href = "/projects/" + project.id + (returnTo ? "?from=" + encodeURIComponent(returnTo) : "");
  const media = (
    <div className="expo-card-media">
      <ProjectCover src={project.image} title={project.title} sizes="(max-width: 580px) 92vw, (max-width: 900px) 46vw, 31vw" />
      {project.is_best_product && <span className="expo-media-badge"><Trophy size={14} /> Best Project</span>}
    </div>
  );
  return (
    <article className="expo-card" data-project-frame={project.is_best_product ? "best" : "standard"}>
      <Link href={href} className="expo-card-link" transitionTypes={project.image ? posterNavigation : undefined}>
        {project.image ? <PosterTransition projectId={project.id} origin="gallery">{media}</PosterTransition> : media}
        <div className="expo-card-caption">
          <div>
            <p>{categoryName(project.category)}{project.batch ? " / Batch " + project.batch : ""}</p>
            <h3>{project.title}</h3>
            {project.team_name && <span>{project.team_name}</span>}
          </div>
          <span className="expo-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
        </div>
      </Link>
    </article>
  );
}
