import Image, { type ImageProps } from "next/image";
import { apiBaseUrl } from "@/lib/api/base-url";

function isPublicExhibitionImage(src: ImageProps["src"]): boolean {
  if (typeof src !== "string") return false;

  try {
    const url = new URL(src);
    if (url.origin === new URL(apiBaseUrl).origin && url.hostname === "localhost" && url.pathname.startsWith("/uploads/")) return true;
    return (
      url.protocol === "https:" &&
      url.hostname === "bjigfazodthuwfuymaqw.supabase.co" &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.pathname.startsWith("/storage/v1/object/public/exhibition-images/")
    );
  } catch {
    return false;
  }
}

export default function ProjectImage({ src, alt, unoptimized, ...props }: ImageProps) {
  // Let the browser fetch public Storage images directly on NAT64 networks.
  return <Image {...props} src={src} alt={alt} unoptimized={unoptimized || isPublicExhibitionImage(src)} />;
}
