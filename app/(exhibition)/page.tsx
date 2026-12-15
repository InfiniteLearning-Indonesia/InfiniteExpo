import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import ShowcaseHero from "@/components/ShowcaseHero";
import { ProjectCard } from "@/components/ExhibitionCards";
import { getActiveBatch, getFeatured, getProjects, getStats, mediaUrl } from "@/lib/exhibition";
import { programs } from "@/lib/programs";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <Suspense fallback={
      <section className="expo-container expo-hero" aria-busy="true" aria-label="Memuat karya pilihan">
        <div className="expo-hero-copy">
          <p className="expo-event-label"><span aria-hidden="true" /> Pameran Capstone</p>
          <h1>Ide jadi<span> nyata.</span></h1>
          <p className="expo-hero-intro">Jelajahi game, aplikasi, dan eksperimen digital karya peserta Infinite Learning.</p>
          <Link href="/projects" className="expo-button expo-button-primary">Jelajahi proyek <ArrowUpRight size={18} /></Link>
        </div>
        <div className="expo-stage"><div className="expo-stage-visual" /><div className="expo-stage-bar" /></div>
      </section>
    }>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  await connection();
  const statsRequest = getStats().catch(() => null);
  const activeBatch = (await getActiveBatch().catch(() => null))?.batch_number;
  const featured = activeBatch ? await getFeatured(activeBatch).catch(() => []) : [];
  const spotlight = featured.map(({ id, title, team_name, category, batch, is_best_product, thumbnail }) => ({
    id, title, team_name, category, batch, is_best_product, image: mediaUrl(thumbnail),
  }));
  const projects = spotlight.length ? spotlight.slice(0, 5) : (await getProjects(activeBatch?.toString()).catch(() => []))
    .slice(0, 5).map(({ id, title, team_name, category, batch, is_best_product, thumbnail }) => ({
      id, title, team_name, category, batch, is_best_product, image: mediaUrl(thumbnail),
    }));
  const stats = await statsRequest;
  const numbers = [
    { heading: "Proyek", value: stats?.published_projects ?? stats?.totalProjects ?? stats?.batchProjects },
    { heading: "Tim", value: stats?.total_teams ?? stats?.totalTeams },
    { heading: "Peserta", value: stats?.total_mentees ?? stats?.totalMentees },
  ].filter(({ value }) => typeof value === "number");

  return (
    <>
      <ShowcaseHero key={activeBatch} projects={spotlight} batch={activeBatch} />
      <section id="pilihan" className="expo-feature-band">
        <div className="expo-container">
          <div className="expo-section-heading">
            <div>
              <span className="expo-kicker"><ArrowDownRight size={15} /> Galeri pameran</span>
              <h2>{featured.length ? "Karya pilihan." : "Karya peserta."}</h2>
            </div>
            <Link className="expo-text-link" href="/projects">Semua proyek <ArrowUpRight size={17} /></Link>
          </div>
          {projects.length ? (
            <div className="expo-card-grid expo-feature-grid">
              {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          ) : (
            <div className="expo-feedback"><p>Daftar karya belum bisa ditampilkan.</p><Link className="expo-text-link" href="/projects">Buka katalog <ArrowUpRight size={16} /></Link></div>
          )}
        </div>
      </section>
      <section className="expo-container expo-about" id="about">
        <div>
          <p className="expo-kicker">Infinite Learning Indonesia</p>
          <h2>Dari kelas<br />ke pameran.</h2>
          <p>Setiap tim membawa satu masalah nyata, lalu mengubahnya menjadi sesuatu yang bisa kamu lihat, coba, dan mainkan.</p>
          {numbers.length > 0 && (
            <dl className="expo-stats">
              {numbers.map(({ heading, value }) => (
                <div key={heading}><dt>{heading}</dt><dd>{value?.toLocaleString("id-ID")}</dd></div>
              ))}
            </dl>
          )}
        </div>
        <div className="expo-program-links">
          {programs.slice(0, 4).map(({ name, id, icon: Icon, color }) => (
            <Link href={"/programs?type=" + id} key={id} className="expo-program-link">
              <Icon className={color} size={21} /><span>{name}</span><ArrowUpRight size={17} />
            </Link>
          ))}
          <Link href="/programs" className="expo-text-link">Semua program <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
