import type { Metadata } from "next";
import ExhibitionGallery from "@/components/ExhibitionGallery";
import { allCategories } from "@/lib/api/project.api";
import { getBatches, getProjects, mediaUrl, plainText } from "@/lib/exhibition";

export const metadata: Metadata = {
  title: "Galeri Proyek",
  description: "Temukan proyek capstone Infinite Learning dari berbagai batch dan kategori.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ batch?: string; q?: string; category?: string }> }) {
  const params = await searchParams;
  const batches = await getBatches().catch(() => []);
  const activeBatch = batches.find((batch) => batch.is_active)?.batch_number ?? batches[0]?.batch_number;
  const batch = params.batch === "all" || batches.some(({ batch_number }) => String(batch_number) === params.batch)
    ? String(params.batch)
    : String(activeBatch ?? "all");
  const data = await getProjects(batch).catch(() => null);
  const projects = (data || []).map(({ id, title, team_name, description, category, batch, is_best_product, thumbnail }) => ({
    id, title, team_name, description: plainText(description).slice(0, 320), category, batch, is_best_product, image: mediaUrl(thumbnail),
  }));
  const categories = [...new Set([...allCategories, ...projects.flatMap(({ category }) => category ? [category] : [])])];

  return (
    <section className="expo-container expo-catalog">
      <header className="expo-page-intro">
        <p className="expo-kicker">InfiniteExpo</p>
        <h1>Galeri proyek.</h1>
        <p>Temukan karya berdasarkan program, batch, atau nama tim.</p>
      </header>
      <ExhibitionGallery projects={projects} batches={batches} batch={batch} categories={categories} initialQuery={typeof params.q === "string" ? params.q.slice(0, 160) : ""} initialCategory={typeof params.category === "string" && categories.includes(params.category) ? params.category : ""} failed={!data} />
    </section>
  );
}
