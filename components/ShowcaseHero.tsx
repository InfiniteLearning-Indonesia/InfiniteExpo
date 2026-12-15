"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { categoryName, ProjectCover, type Cover } from "./ExhibitionCards";
import PosterTransition, { posterNavigation } from "./PosterTransition";

export default function ShowcaseHero({ projects, batch }: { projects: Cover[]; batch?: number | null }) {
  const [index, setIndex] = useState(0);
  const activeIndex = projects.length ? index % projects.length : 0;
  const project = projects[activeIndex];
  const change = (step: number) => setIndex((current) => (current + step + projects.length) % projects.length);
  const poster = (
    <div className="expo-stage-poster" key={project?.id ?? "empty"}>
      <ProjectCover src={project?.image} title={project ? "Poster " + project.title : ""} sizes="(max-width: 850px) 92vw, 57vw" eager={activeIndex === 0} />
    </div>
  );

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", ((event.clientX - bounds.left) / bounds.width * 100) + "%");
    event.currentTarget.style.setProperty("--spot-y", ((event.clientY - bounds.top) / bounds.height * 100) + "%");
  }

  return (
    <section className="expo-container expo-hero">
      <div className="expo-hero-copy">
        <p className="expo-event-label"><span aria-hidden="true" /> Pameran Capstone{batch ? " / Batch " + batch : ""}</p>
        <h1>Ide jadi<span> nyata.</span></h1>
        <p className="expo-hero-intro">Jelajahi game, aplikasi, dan eksperimen digital karya peserta Infinite Learning.</p>
        <Link href="/projects" className="expo-button expo-button-primary expo-press">Jelajahi proyek <ArrowUpRight size={18} /></Link>
        <a href="#pilihan" className="expo-hero-scroll">Lihat karya pilihan <ArrowDownRight size={16} /></a>
      </div>
      <div className="expo-stage" onPointerMove={followPointer}>
        <div className="expo-stage-rim" aria-hidden="true" />
        <div className="expo-stage-visual">
          <div className="expo-stage-depth">
            {project?.image ? <PosterTransition key={project.id} projectId={project.id} origin="hero">{poster}</PosterTransition> : poster}
          </div>
          <div className="expo-stage-light" aria-hidden="true" />
          <div className="expo-stage-vignette" aria-hidden="true" />
          {project && <Link
            className="expo-stage-link"
            href={"/projects/" + project.id + (project.image ? "?poster=hero" : "")}
            transitionTypes={project.image ? posterNavigation : undefined}
            aria-label={"Lihat proyek " + project.title}
          />}
        </div>
        {project ? (
          <div className="expo-stage-bar">
            <div className="expo-stage-caption" aria-live="polite">
              <span>{categoryName(project.category)}</span>
              <Link href={"/projects/" + project.id}>{project.title} <ArrowUpRight size={16} /></Link>
            </div>
            {projects.length > 1 && (
              <div className="expo-stage-controls">
                <button type="button" className="expo-icon-button expo-press" onClick={() => change(-1)} aria-label="Karya sebelumnya"><ArrowLeft size={17} /></button>
                <span>{activeIndex + 1}/{projects.length}</span>
                <button type="button" className="expo-icon-button expo-press" onClick={() => change(1)} aria-label="Karya berikutnya"><ArrowRight size={17} /></button>
              </div>
            )}
          </div>
        ) : <div className="expo-stage-bar"><p className="expo-stage-caption"><span>Best Project belum tersedia.</span></p></div>}
      </div>
    </section>
  );
}
