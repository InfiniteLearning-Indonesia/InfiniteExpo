import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Trophy } from "lucide-react";
import { categoryLabels, type Project, type ProjectCategory, parseDemoLinks, parseRepoLinks } from "@/lib/api/project.api";
import { roleLabels, type MenteeRole } from "@/lib/api/mentee.api";
import { mediaUrl, screenshotUrls, showcaseSource, webUrl } from "@/lib/media";
import ProjectMedia from "./ProjectMedia";
import type { PosterOrigin } from "./PosterTransition";

export default function ProjectDetail({ project, back, backLabel, preview = false, posterOrigin }: {
  project: Project;
  back: string;
  backLabel: string;
  preview?: boolean;
  posterOrigin?: PosterOrigin;
}) {
  const demo = parseDemoLinks(project.frontend_demo);
  const repositories = parseRepoLinks(project.repository);
  const actions = [
    ["Coba demo", demo ? demo.web_demo : project.frontend_demo],
    ["Unduh aplikasi", demo?.mobile_apk],
    ["Coba model AI", demo?.ai_huggingface],
    ["Mainkan atau unduh", demo?.game_download],
    ...Object.entries(repositories ?? {}).map(([key, url]) => ["Repositori " + key.replace(/_repo$/, "").toUpperCase(), url]),
    ...(repositories ? [] : [["Repositori", project.repository]]),
  ].flatMap(([label, value]) => {
    const link = webUrl(value);
    return link ? [{ label, href: link.href }] : [];
  });
  const category = categoryLabels[project.category as ProjectCategory] || "Capstone Project";
  const projectFrame = project.is_best_product ? "best" : "standard";
  const video = showcaseSource(project.showcase_video);
  const image = mediaUrl(project.thumbnail);
  const specifications = [
    { title: "Genre", value: project.genre },
    { title: "Platform", value: project.platforms },
    { title: "Teknologi AI", value: project.ai_technology },
  ].filter(({ value }) => value);

  return (
    <article className="expo-container expo-detail" data-project-frame={preview ? undefined : projectFrame}>
      {!preview && <div className="expo-reading-progress" aria-hidden="true"><div /></div>}
      <Link href={back} className="expo-text-link expo-back"><ArrowLeft size={17} /> {backLabel}</Link>
      <header className="expo-detail-head">
        <div className="expo-detail-title">
          <p className="expo-kicker">{category}{project.batch ? " / Batch " + project.batch : ""}</p>
          <h1>{project.title}</h1>
          {project.team_name && <p>{project.team_name}</p>}
        </div>
        {project.is_best_product && <div className="expo-award"><Trophy size={19} /> Best Project</div>}
      </header>
      <ProjectMedia title={project.title} poster={image} screenshots={screenshotUrls(project.screenshots)} video={video} videoLink={webUrl(project.showcase_video)?.href} transition={posterOrigin ? { projectId: project.id, origin: posterOrigin } : undefined} />
      <div className="expo-detail-columns">
        <div className="expo-detail-story">
          <section id="tentang">
            <h2>Tentang proyek.</h2>
            <p className="expo-project-description">{project.description || "Deskripsi proyek belum tersedia."}</p>
          </section>
          {project.big_idea && <section><h2>Di balik ide.</h2><p className="expo-project-description">{project.big_idea}</p></section>}
        </div>
        {(actions.length > 0 || specifications.length > 0) && (
          <aside className="expo-detail-aside" aria-label="Tautan dan informasi proyek">
            {actions.length > 0 && <div className="expo-action-list">{actions.map(({ label, href }, index) => (
              <a key={label + href} href={href} target="_blank" rel="noopener noreferrer" className={"expo-button expo-press " + (index === 0 ? "expo-button-primary" : "expo-button-secondary")}>
                {label} <ArrowUpRight size={16} />
              </a>
            ))}</div>}
            {specifications.length > 0 && <dl className="expo-specs">{specifications.map(({ title, value }) => <div key={title}><dt>{title}</dt><dd>{value}</dd></div>)}</dl>}
          </aside>
        )}
      </div>
      {!!project.members?.length && (
        <section className="expo-team-list">
          <h2>Tim proyek.</h2>
          <ul>{project.members.map((member) => {
            const linkedin = webUrl(member.linkedin_url);
            const isLinkedin = linkedin?.protocol === "https:" && !linkedin.port && (linkedin.hostname === "linkedin.com" || linkedin.hostname.endsWith(".linkedin.com"));
            return (
              <li key={member.id}>
                <span aria-hidden="true" className="expo-avatar">{member.name?.trim().charAt(0).toUpperCase()}</span>
                <div><h3>{member.name}</h3><p>{roleLabels[member.role as MenteeRole] || member.role}{member.is_scrum_master ? " / Scrum Master" : ""}</p></div>
                {isLinkedin && <a className="expo-icon-button" href={linkedin.href} target="_blank" rel="noopener noreferrer" aria-label={"LinkedIn " + member.name}><ArrowUpRight size={17} /></a>}
              </li>
            );
          })}</ul>
        </section>
      )}
    </article>
  );
}
