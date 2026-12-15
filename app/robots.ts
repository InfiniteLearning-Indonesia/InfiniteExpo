import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/exhibition";

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/maintenance"] }, sitemap: siteUrl + "/sitemap.xml" };
}
