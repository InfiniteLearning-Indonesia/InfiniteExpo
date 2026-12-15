"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { useAuth } from "@/lib/context/AuthContext";
import type { Project } from "@/lib/api/project.api";

export default function AdminProjectPreview() {
  const { id } = useParams<{ id: string }>();
  const { token } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    fetch("/api/admin/projects/" + encodeURIComponent(id) + "/preview", {
      cache: "no-store",
      headers: { Authorization: "Bearer " + token },
      signal: controller.signal,
    }).then(async (response) => {
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setProject(result.project);
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Preview proyek belum bisa dimuat.");
    });
    return () => controller.abort();
  }, [token, id, attempt]);

  if (error) {
    return (
      <div className="space-y-3">
        <p role="alert">{error}</p>
        <button type="button" className="expo-button expo-button-primary" onClick={() => {
          setError("");
          setAttempt((current) => current + 1);
        }}>Coba lagi</button>
        <Link className="expo-text-link" href="/admin/projects">Kembali ke Projects Roster</Link>
      </div>
    );
  }

  if (!project) return <p role="status">Memuat preview proyek…</p>;

  return (
    <section className="expo-site expo-admin-preview">
      <div className="expo-container expo-preview-banner">
        <strong>Preview admin</strong>
        <span>{project.is_published ? "Proyek terbit" : "Draf tersimpan"}</span>
      </div>
      <ProjectDetail project={project} back="/admin/projects" backLabel="Kembali ke Projects Roster" preview />
    </section>
  );
}
