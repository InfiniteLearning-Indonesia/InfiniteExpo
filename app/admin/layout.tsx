"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight, FolderKanban, GraduationCap, Layers, LayoutDashboard, LogOut, Moon, Settings, Sun, Users } from "lucide-react";
import { AuthProvider, useAuth } from "@/lib/context/AuthContext";
import { useTheme } from "@/components/theme-provider";
import "./workspace.css";

const navItems = [
  { icon: LayoutDashboard, label: "Ringkasan", href: "/admin" },
  { icon: FolderKanban, label: "Proyek", href: "/admin/projects" },
  { icon: Layers, label: "Batch", href: "/admin/batches" },
  { icon: Users, label: "Tim", href: "/admin/teams" },
  { icon: GraduationCap, label: "Peserta", href: "/admin/mentees" },
  { icon: Settings, label: "Pengaturan", href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><AuthProvider><AdminShell>{children}</AdminShell></AuthProvider></MotionConfig>;
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const isLogin = pathname === "/admin/login";
  useEffect(() => {
    if (!isLogin && !isLoading && !isAuthenticated) router.replace("/admin/login");
  }, [isLogin, isLoading, isAuthenticated, router]);

  if (isLogin) return children;
  if (!isAuthenticated) return isLoading ? <p role="status" className="expo-admin-loading">Memeriksa sesi…</p> : null;

  return (
    <div className="expo-admin">
      <header className="expo-admin-topbar">
        <Link className="expo-admin-brand" href="/admin">
          <Image src="/image.png" width={170} height={75} alt="" className="expo-brand-mark" />
          InfiniteExpo <span>Admin</span>
        </Link>
        <div className="expo-admin-tools">
          <Link href="/" target="_blank" rel="noopener noreferrer"><span>Situs publik</span><ArrowUpRight size={17} /></Link>
          <button type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Pakai tema terang" : "Pakai tema gelap"}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button type="button" onClick={() => { logout(); router.replace("/admin/login"); }} aria-label="Keluar"><LogOut size={18} /></button>
        </div>
      </header>
      <div className="expo-admin-grid">
        <aside className="expo-admin-sidebar">
          <nav aria-label="Menu admin">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} aria-current={(href === "/admin" ? pathname === href : pathname.startsWith(href)) ? "page" : undefined}>
                <Icon size={18} /> <span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="expo-admin-user"><strong>{user?.name}</strong><span>{user?.email}</span></div>
        </aside>
        <main className="expo-admin-content" key={pathname}>{children}</main>
      </div>
    </div>
  );
}
