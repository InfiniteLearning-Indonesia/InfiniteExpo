import Image, { type ImageProps } from "next/image";

function isPublicExhibitionImage(src: ImageProps["src"]): boolean {
  if (typeof src !== "string") return false;

  try {
    const url = new URL(src);
    return (
      url.protocol === "https:" &&
      url.hostname.endsWith(".supabase.co") &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.pathname.startsWith("/storage/v1/object/public/exhibition-images/")
    );
  } catch {
    return false;
  }
}

export default function ProjectImage({ src, unoptimized, ...props }: ImageProps) {
  // Let the browser fetch public Storage images directly on NAT64 networks.
  return <Image {...props} src={src} unoptimized={unoptimized || isPublicExhibitionImage(src)} />;
}
