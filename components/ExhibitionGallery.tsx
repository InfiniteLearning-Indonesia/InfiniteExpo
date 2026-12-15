"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { ProjectCard, categoryName, type Cover } from "./ExhibitionCards";
import type { Batch } from "@/lib/api/batch.api";

export type CatalogProject = Cover & { description?: string };

export default function ExhibitionGallery({ projects, batches, batch, initialQuery, initialCategory, categories, program, failed }: {
  projects: CatalogProject[];
  batches: Batch[];
  batch: string;
  initialQuery: string;
  initialCategory: string;
  categories?: string[];
  program?: string;
  failed?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [pending, startTransition] = useTransition();
  const activeQuery = query.trim().toLocaleLowerCase("id");
  const filtered = useMemo(() => projects.filter((project) => (
    (!category || project.category === category) && (
      !activeQuery || [project.title, project.team_name, project.description, categoryName(project.category)]
        .some((field) => field?.toLocaleLowerCase("id").includes(activeQuery))
    )
  )), [projects, category, activeQuery]);

  function href(nextQuery: string, nextCategory: string, nextBatch: string) {
    const params = new URLSearchParams();
    if (program) params.set("type", program);
    if (nextBatch) params.set("batch", nextBatch);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextCategory) params.set("category", nextCategory);
    return pathname + (params.size ? "?" + params : "");
  }

  function applyFilters(nextQuery: string, nextCategory: string) {
    setQuery(nextQuery);
    setCategory(nextCategory);
    window.history.replaceState(null, "", href(nextQuery, nextCategory, batch));
  }

  return (
    <section className="expo-gallery" aria-busy={pending} aria-labelledby="gallery-results-heading">
      <h2 id="gallery-results-heading" className="sr-only">Daftar proyek</h2>
      <div className="expo-filters">
        <div className="expo-search">
          <Search size={18} aria-hidden="true" />
          <input aria-label="Cari proyek" type="search" value={query} onChange={(event) => applyFilters(event.target.value, category)} placeholder="Cari proyek atau tim" />
          {query && <button type="button" onClick={() => applyFilters("", category)} aria-label="Bersihkan pencarian"><X size={16} /></button>}
        </div>
        <div className="expo-filter-selects">
          {categories && (
            <label>
              <span>Kategori</span>
              <select value={category} onChange={(event) => applyFilters(query, event.target.value)}>
                <option value="">Semua kategori</option>
                {categories.map((item) => <option key={item} value={item}>{categoryName(item)}</option>)}
              </select>
            </label>
          )}
          <label>
            <span>Batch</span>
            <select value={batch} disabled={pending} onChange={(event) => {
              const next = href(query, category, event.target.value);
              startTransition(() => router.replace(next, { scroll: false }));
            }}>
              <option value="all">Semua batch</option>
              {batches.map(({ batch_number }) => <option key={batch_number} value={batch_number}>Batch {batch_number}</option>)}
            </select>
          </label>
        </div>
      </div>
      {!failed && <p className="expo-result" role="status">{pending ? "Memuat proyek…" : Intl.NumberFormat("id-ID").format(filtered.length) + " proyek"}</p>}
      {failed ? (
        <div className="expo-feedback" role="alert">
          <h2>Katalog belum bisa dimuat.</h2>
          <p>Coba muat ulang halaman untuk mengambil daftar terbaru.</p>
          <button type="button" className="expo-button expo-button-primary" onClick={() => window.location.reload()}>Coba lagi</button>
        </div>
      ) : filtered.length ? (
        <div className="expo-card-grid" data-pending={pending}>
          {filtered.map((project) => <ProjectCard project={project} key={project.id} returnTo={href(query, category, batch)} />)}
        </div>
      ) : (
        <div className="expo-feedback">
          <h2>Belum ada hasil.</h2>
          <p>{query || category ? "Coba kata kunci lain atau bersihkan filter." : "Periksa batch lain untuk melihat karya yang tersedia."}</p>
          {(query || category) && <button type="button" className="expo-button expo-button-primary" onClick={() => applyFilters("", "")}>Bersihkan filter</button>}
        </div>
      )}
    </section>
  );
}
