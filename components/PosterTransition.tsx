import type {} from "react/canary";
import { ViewTransition, type ReactNode } from "react";

export type PosterOrigin = "hero" | "gallery";
export const posterNavigation = ["poster-open"];

export default function PosterTransition({ projectId, origin, children }: {
  projectId: number;
  origin: PosterOrigin;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      name={`expo-poster-${origin}-${projectId}`}
      share={{ "poster-open": "expo-poster-morph", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
