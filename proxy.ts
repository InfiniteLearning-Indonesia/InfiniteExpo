import { NextResponse, type NextRequest } from "next/server";
import { readMaintenance } from "@/lib/maintenance";

export async function proxy(request: NextRequest) {
  // Keep the exhibition closed if the configured store becomes unavailable.
  const { enabled } = await readMaintenance().catch(() => ({ enabled: true }));
  const isAnnouncement = request.nextUrl.pathname === "/maintenance";
  const headers = { "Cache-Control": "private, no-store" };

  if (enabled && !isAnnouncement) {
    return NextResponse.rewrite(new URL("/maintenance", request.url), { headers });
  }
  if (!enabled && isAnnouncement) {
    const response = NextResponse.redirect(new URL("/", request.url));
    response.headers.set("Cache-Control", headers["Cache-Control"]);
    return response;
  }
  return NextResponse.next({ headers });
}

export const config = {
  matcher: ["/", "/projects/:path*", "/programs/:path*", "/maintenance"],
};
