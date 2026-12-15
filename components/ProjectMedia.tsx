"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Play, X } from "lucide-react";
import { ProjectCover } from "./ExhibitionCards";
import PosterTransition, { type PosterOrigin } from "./PosterTransition";
import type { ShowcaseSource } from "@/lib/media";

export default function ProjectMedia({ title, poster, screenshots, video, videoLink, transition }: {
  title: string;
  poster?: string;
  screenshots: string[];
  video: ShowcaseSource | null;
  videoLink?: string;
  transition?: { projectId: number; origin: PosterOrigin };
}) {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function step(direction: number) {
    setIndex((current) => (current + direction + screenshots.length) % screenshots.length);
  }

  const player = (
    <div className="expo-project-poster" data-has-video={video ? true : undefined} data-playing={playing ? video?.type : undefined}>
      {playing && video ? (
        <div className="expo-project-player">
          {video.type === "video" ? (
            <video src={video.src} controls autoPlay playsInline poster={poster} aria-label={"Showcase " + title} />
          ) : (
            <div className={video.type === "drive" ? "expo-embed-viewport is-drive" : "expo-embed-viewport"}>
              <iframe src={video.src} title={"Showcase " + title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          )}
        </div>
      ) : (
        <>
          <ProjectCover src={poster || screenshots[0]} title={"Poster " + title} sizes="(max-width: 720px) 94vw, 90vw" eager contain />
          {video && (
            <button type="button" className="expo-play" onClick={() => setPlaying(true)}>
              <span><Play fill="currentColor" size={18} /> Putar showcase</span>
            </button>
          )}
        </>
      )}
    </div>
  );

  return (
    <section aria-label="Media proyek" className="expo-project-media">
      {transition && poster ? <PosterTransition {...transition}>{player}</PosterTransition> : player}
      {videoLink && <a href={videoLink} target="_blank" rel="noopener noreferrer" className="expo-text-link expo-video-source">Buka sumber video <ArrowUpRight size={16} /></a>}
      {screenshots.length > 0 && (
        <>
          <div className="expo-screenshot-rail" aria-label="Tangkapan layar" tabIndex={0}>
            {screenshots.map((src, position) => (
              <button type="button" key={src + position} onClick={(event) => {
                trigger.current = event.currentTarget;
                setIndex(position);
                dialog.current?.showModal();
              }} aria-label={"Perbesar tangkapan layar " + (position + 1)}>
                <ProjectCover src={src} title={"Tangkapan layar " + (position + 1) + " " + title} sizes="(max-width: 620px) 38vw, 200px" />
                <Maximize2 size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
          <dialog
            ref={dialog}
            className="expo-lightbox"
            aria-labelledby="lightbox-caption"
            onClose={() => trigger.current?.focus()}
            onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                step(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <div className="expo-lightbox-content">
              <div className="expo-lightbox-image">
                <ProjectCover src={screenshots[index]} title={"Tangkapan layar " + (index + 1) + " " + title} sizes="90vw" contain />
              </div>
              <div className="expo-lightbox-bar">
                <p id="lightbox-caption" aria-live="polite">Tangkapan layar {index + 1} / {screenshots.length}</p>
                <div>
                  {screenshots.length > 1 && <>
                    <button type="button" className="expo-icon-button" onClick={() => step(-1)} aria-label="Tangkapan layar sebelumnya"><ArrowLeft size={18} /></button>
                    <button type="button" className="expo-icon-button" onClick={() => step(1)} aria-label="Tangkapan layar berikutnya"><ArrowRight size={18} /></button>
                  </>}
                  <button type="button" className="expo-icon-button" onClick={() => dialog.current?.close()} aria-label="Tutup galeri"><X size={18} /></button>
                </div>
              </div>
            </div>
          </dialog>
        </>
      )}
    </section>
  );
}
