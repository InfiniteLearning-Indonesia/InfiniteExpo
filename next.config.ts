import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites() {
    if (process.env.EXHIBITION_MAINTENANCE === "false") return [];

    return {
      beforeFiles: [
        { source: "/", destination: "/maintenance" },
        { source: "/projects/:path*", destination: "/maintenance" },
        { source: "/programs/:path*", destination: "/maintenance" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "7000",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "api-exhibition.infinitelearningstudent.id",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      }
    ],
  },
};

export default nextConfig;
