import { cache } from "react";
import type { Batch } from "@/lib/api/batch.api";
import type { DashboardStats, Project } from "@/lib/api/project.api";
import { apiBaseUrl as apiOrigin } from "@/lib/api/base-url";

export const siteUrl = "https://exhibition.infinitelearningstudent.id";

async function request<T>(path: string, missing: T, revalidate = 90): Promise<T> {
  const response = await fetch(apiOrigin + path, {
    next: { revalidate },
    signal: AbortSignal.timeout(6000),
  });
  if (response.status === 404) return missing;
  if (!response.ok) throw new Error("Exhibition API returned " + response.status);
  const body = await response.json() as T | { data: T };
  return body && typeof body === "object" && "data" in body ? body.data : body as T;
}

export const getProject = cache(async (id: string) => {
  if (!/^\d+$/.test(id)) return null;
  const project = await request<Project | null>("/api/projects/" + id, null);
  return project?.is_published ? project : null;
});
export const getStats = () => request<DashboardStats | null>("/api/projects/stats", null);
export const getActiveBatch = () => request<Batch | null>("/api/batches/active", null, 0);
export const getFeatured = (batch: number) => request<Project[]>("/api/projects/best?batch=" + batch + "&randomize=true", [], 0);
export const getBatches = () => request<Batch[]>("/api/batches", []);
export const getProjects = (batch = "") => request<Project[]>(
  "/api/projects" + (/^\d+$/.test(batch) ? "?batch=" + batch : ""), [],
);

export { mediaUrl, screenshotUrls, showcaseSource, webUrl, plainText } from "./media";
