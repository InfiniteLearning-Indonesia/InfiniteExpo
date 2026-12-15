import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ExhibitionGallery from "@/components/ExhibitionGallery";
import { ProjectCover } from "@/components/ExhibitionCards";
import { getBatches, getProjects, mediaUrl, plainText } from "@/lib/exhibition";
import { programs } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Program",
  description: "Jelajahi program dan karya capstone Infinite Learning, dari pengembangan web dan game hingga AI.",
  alternates: { canonical: "/programs" },
};

export default async function ProgramsPage({ searchParams }: { searchParams: Promise<{ type?: string; batch?: string; q?: string }> }) {
  const params = await searchParams;
  const program = programs.find(({ id }) => id === params.type) ?? programs[0];
  const batches = await getBatches().catch(() => []);
  const latest = [...batches].sort((a, b) => b.batch_number - a.batch_number)[0]?.batch_number;
  const batch = params.batch === "all" || batches.some(({ batch_number }) => String(batch_number) === params.batch)
    ? String(params.batch)
    : String(latest ?? "all");
  const data = await getProjects(batch).catch(() => null);
  const projects = (data || []).filter(({ category }) => program.categories.some((item) => item === category))
    .map(({ id, title, team_name, description, category, batch, is_best_product, thumbnail }) => ({
      id, title, team_name, description: plainText(description).slice(0, 320), category, batch, is_best_product, image: mediaUrl(thumbnail),
    }));
  const feature = projects.find(({ image, is_best_product }) => image && is_best_product) ?? projects.find(({ image }) => image);

  return (
    <section className="expo-container expo-catalog">
      <header className="expo-page-intro">
        <p className="expo-kicker">InfiniteExpo</p>
        <h1>Program.</h1>
        <p>Pilih program untuk melihat karya peserta.</p>
      </header>
      <div className="expo-program-layout">
        <nav aria-label="Pilih program" className="expo-program-picker">
          {programs.map(({ id, name, icon: Icon, color }) => (
            <Link key={id} href={"/programs?type=" + id + "&batch=" + batch} scroll={false} aria-current={program.id === id ? "page" : undefined}>
              <Icon className={color} size={21} /><span>{name}</span><ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
        <div className="expo-program-stage" key={program.id}>
          <div className="expo-program-stage-copy">
            <program.icon className={program.color} size={28} />
            <h2>{program.name}</h2>
            <p>{program.description}</p>
            {feature && <Link href={"/projects/" + feature.id + "?from=" + encodeURIComponent("/programs?type=" + program.id + "&batch=" + batch)} className="expo-text-link">{feature.title} <ArrowUpRight size={16} /></Link>}
          </div>
          <div className="expo-program-stage-image">
            <ProjectCover src={feature?.image} title={feature ? "Poster " + feature.title : ""} sizes="(max-width: 810px) 80vw, 40vw" />
          </div>
        </div>
      </div>
      <ExhibitionGallery key={program.id} projects={projects} batches={batches} batch={batch} program={program.id} initialQuery={typeof params.q === "string" ? params.q.slice(0, 160) : ""} initialCategory="" failed={!data} />
    </section>
  );
}
