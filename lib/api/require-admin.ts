import { apiBaseUrl } from "@/lib/api/base-url";

export function adminJson(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function requireAdmin(request: Request): Promise<Response | { authorization: string }> {
  const authorization = request.headers.get("Authorization");
  if (!authorization || !/^Bearer [^\s,]+$/i.test(authorization)) {
    return adminJson({ message: "Masuk sebagai admin untuk melanjutkan." }, 401);
  }

  try {
    const response = await fetch(`${apiBaseUrl}/api/auth/me`, {
      headers: { Authorization: authorization },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    if (response.status === 401 || response.status === 404) {
      return adminJson({ message: "Sesi telah berakhir. Silakan masuk lagi." }, 401);
    }
    if (response.status === 403) return adminJson({ message: "Akses khusus admin." }, 403);
    if (!response.ok) throw new Error("Unable to verify admin session");
    const user = await response.json() as { role?: string } | null;
    if (user?.role !== "admin") return adminJson({ message: "Akses khusus admin." }, 403);
    return { authorization };
  } catch {
    return adminJson({ message: "Sesi admin belum bisa diverifikasi. Coba lagi." }, 503);
  }
}
