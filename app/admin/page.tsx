"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Settings } from "lucide-react";
import { getDashboardStats, type DashboardStats } from "@/lib/api/project.api";
import { getActiveBatch, type Batch } from "@/lib/api/batch.api";

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>();
  const [batch, setBatch] = useState<Batch | null>(null);

  useEffect(() => {
    let active = true;
    getDashboardStats().then(({ data }) => { if (active) setStats(data); }).catch(() => { if (active) setStats(null); });
    getActiveBatch().then(({ data }) => { if (active) setBatch(data); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const metrics = [
    { label: "Proyek", value: stats?.total_projects ?? stats?.totalProjects, href: "/admin/projects" },
    { label: "Terbit", value: stats?.published_projects, href: "/admin/projects" },
    { label: "Best Project", value: stats?.best_products ?? stats?.bestProducts, href: "/admin/projects" },
    { label: "Tim", value: stats?.total_teams ?? stats?.totalTeams, href: "/admin/teams" },
    { label: "Peserta", value: stats?.total_mentees ?? stats?.totalMentees, href: "/admin/mentees" },
  ];

  return (
    <section className="expo-admin-dashboard">
      <header className="expo-admin-dashboard-head">
        <div><p>{batch ? batch.name || "Batch " + batch.batch_number : "Pameran Capstone"}</p><h1>Ringkasan pameran.</h1></div>
        <Link href="/admin/projects/new" className="expo-button expo-button-primary"><Plus size={17} /> Tambah proyek</Link>
      </header>
      <div className="expo-admin-metrics" aria-busy={stats === undefined}>
        {metrics.map(({ label, value, href }) => (
          <Link key={label} href={href}><span>{label}</span><strong>{typeof value === "number" ? value.toLocaleString("id-ID") : "—"}</strong><ArrowUpRight size={16} /></Link>
        ))}
      </div>
      {stats === null && <p role="alert">Statistik belum bisa dimuat. <button type="button" className="underline" onClick={() => location.reload()}>Coba lagi</button></p>}
      <div className="expo-admin-shortcuts">
        <h2>Akses pameran</h2>
        <Link href="/admin/settings"><Settings size={18} /> Pengaturan maintenance <ArrowUpRight size={16} /></Link>
        <Link href="/admin/batches"><span>{batch ? "Kelola batch aktif" : "Atur batch aktif"}</span><ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}
