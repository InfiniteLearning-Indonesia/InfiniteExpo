import { apiBaseUrl as apiOrigin } from "@/lib/api/base-url";

export const storageHost = "bjigfazodthuwfuymaqw.supabase.co";
export const storagePath = "/storage/v1/object/public/exhibition-images/";

export function webUrl(value?: string | null): URL | null {
  if (typeof value !== "string" || !/^https?:\/\//i.test(value)) return null;
  try {
    const url = new URL(value);
    return url.username || url.password ? null : url;
  } catch {
    return null;
  }
}

export function linkedinUrl(value?: string): string | undefined {
  const url = webUrl(value);
  if (url?.protocol === "https:" && !url.port && (url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com"))) {
    return url.href;
  }
}

export function mediaUrl(value?: string | null): string | undefined {
  if (typeof value !== "string") return;
  const url = value.startsWith("/uploads/") ? webUrl(apiOrigin + value) : webUrl(value);
  if (!url) return;
  if ([new URL(apiOrigin).origin, "https://api-exhibition.infinitelearningstudent.id"].includes(url.origin) && url.pathname.startsWith("/uploads/")) {
    return url.href;
  }
  if (url.protocol === "https:" && !url.port && (
    url.hostname === storageHost && url.pathname.startsWith(storagePath) ||
    url.hostname === "images.unsplash.com"
  )) {
    return url.href;
  }
}

export function screenshotUrls(value?: string): string[] {
  try {
    const urls: unknown = JSON.parse(value || "[]");
    return Array.isArray(urls) ? urls.flatMap((entry: unknown) => {
      const url = typeof entry === "string" ? mediaUrl(entry) : undefined;
      return url ? [url] : [];
    }) : [];
  } catch {
    return [];
  }
}

export type ShowcaseSource = { src: string; type: "drive" | "embed" | "video" };

export function showcaseSource(value?: string): ShowcaseSource | null {
  const url = webUrl(value);
  if (!url || url.protocol !== "https:" || url.port) return null;
  const path = url.pathname.split("/").filter(Boolean);
  const id = path.at(-1) || "";
  if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "www.youtube-nocookie.com"].includes(url.hostname)) {
    const video = url.searchParams.get("v") || id;
    if (/^[\w-]{11}$/.test(video)) return { src: "https://www.youtube-nocookie.com/embed/" + video + "?autoplay=1&playsinline=1", type: "embed" };
  }
  if (["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(url.hostname) && /^\d+$/.test(id)) {
    return { src: "https://player.vimeo.com/video/" + id + "?autoplay=1", type: "embed" };
  }
  if (url.hostname === "drive.google.com") {
    const target = path[0] === "file" && path[1] === "d" ? path[2] : path[0] === "drive" && path[1] === "folders" ? id : "";
    if (target && /^[\w-]+$/.test(target)) {
      const preview = path[0] === "file"
        ? new URL("https://drive.google.com/file/d/" + target + "/preview?autoplay=1")
        : new URL("https://drive.google.com/embeddedfolderview?id=" + target + "#grid");
      const resourceKey = url.searchParams.get("resourcekey");
      if (resourceKey) preview.searchParams.set("resourcekey", resourceKey);
      return { src: preview.href, type: "drive" };
    }
  }
  if (url.hostname.endsWith(".sharepoint.com")) return { src: url.href, type: "embed" };
  if (/\.(mp4|webm|ogg|mov)$/i.test(url.pathname)) return { src: url.href, type: "video" };
  return null;
}

export function plainText(value?: string) {
  return (value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}
