"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { useTheme } from "./theme-provider";

const nav = [
  { href: "/", label: "Pameran" },
  { href: "/projects", label: "Proyek" },
  { href: "/programs", label: "Program" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="expo-header">
      <a href="#main-content" className="expo-skip">Lompat ke konten</a>
      <div className="expo-nav expo-container">
        <Link href="/" className="expo-brand" aria-label="InfiniteExpo, halaman utama">
          <Image src="/image.png" width={170} height={75} alt="" className="expo-brand-mark" />
          <span>InfiniteExpo</span>
        </Link>
        <MotionConfig reducedMotion="user">
          <nav className="expo-navlinks" aria-label="Navigasi pameran">
            {nav.map(({ href, label }) => {
              const active = href === "/" ? pathname === href : pathname.startsWith(href);
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined}>
                  {active && <motion.span layoutId="navigation-selection" className="expo-nav-selection" transition={{ duration: 0.24 }} />}
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </MotionConfig>
        <button type="button" className="expo-icon-button expo-press" onClick={toggleTheme} aria-label={theme === "dark" ? "Pakai tema terang" : "Pakai tema gelap"}>
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}
