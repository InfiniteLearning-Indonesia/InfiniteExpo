import { apiBaseUrl } from "@/lib/api/base-url";
import type { Project } from "@/lib/api/project.api";
import { adminJson, requireAdmin } from "@/lib/api/require-admin";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const { id } = await params;
  if (!/^[1-9]\d{0,9}$/.test(id)) return adminJson({ message: "Proyek tidak ditemukan." }, 404);

  try {
    const response = await fetch(apiBaseUrl + "/api/projects/" + id, {
      headers: { Authorization: admin.authorization },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(6500),
    });
    if (response.status === 404) return adminJson({ message: "Proyek tidak ditemukan." }, 404);
    if (!response.ok) throw new Error("Project preview request failed");

    const payload = await response.json() as Project | { data: Project } | null;
    const project = payload && "data" in payload ? payload.data : payload;
    if (!project?.id) return adminJson({ message: "Proyek tidak ditemukan." }, 404);
    return adminJson({ project });
  } catch {
    return adminJson({ message: "Preview proyek belum bisa dimuat. Coba lagi." }, 503);
  }
}
