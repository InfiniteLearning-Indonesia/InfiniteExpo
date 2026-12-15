import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getProjects, siteUrl } from "@/lib/exhibition";
import { readMaintenance } from "@/lib/maintenance";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  if (process.env.VERCEL_ENV === "preview") return [];
  const { enabled } = await readMaintenance().catch(() => ({ enabled: true }));
  if (enabled) return [{ url: siteUrl + "/privacy" }];
  const projects = await getProjects().catch(() => []);
  return ["/", "/projects", "/programs", "/privacy", ...projects.filter(({ is_published }) => is_published).map(({ id }) => "/projects/" + id)]
    .map((path) => ({ url: siteUrl + path }));
}
