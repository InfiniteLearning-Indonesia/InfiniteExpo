"use client";

import { Analytics } from "@vercel/analytics/next";

export default function ExhibitionAnalytics() {
  return <Analytics beforeSend={(event) => {
    const url = new URL(event.url, window.location.origin);
    if (!/^\/(?:projects(?:\/\d+)?|programs|privacy)?\/?$/.test(url.pathname)) return null;
    return { ...event, url: url.origin + url.pathname };
  }} />;
}
