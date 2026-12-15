import type { NextConfig } from "next";
import { apiBaseUrl } from "./lib/api/base-url";

const api = new URL(apiBaseUrl);
const storage = "bjigfazodthuwfuymaqw.supabase.co";
const bucket = "/storage/v1/object/public/exhibition-images/**";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
];
if (process.env.EXHIBITION_CSP_REPORT_ONLY === "true") {
  securityHeaders.push({
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: " + api.origin + " https://" + storage + " https://images.unsplash.com",
      "connect-src 'self' " + api.origin,
      "frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://drive.google.com https://*.sharepoint.com",
      "media-src 'self' https: blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  });
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("/uploads/**", "http://localhost:7000"),
      new URL("/uploads/**", "https://api-exhibition.infinitelearningstudent.id"),
      new URL("/uploads/**", api.origin),
      new URL(bucket, "https://" + storage),
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
