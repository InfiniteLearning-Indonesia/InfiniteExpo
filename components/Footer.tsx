import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="expo-footer">
      <div className="expo-container expo-footer-inner">
        <div>
          <Link href="/" className="expo-footer-brand">InfiniteExpo</Link>
          <p>Pameran capstone Infinite Learning Indonesia.</p>
        </div>
        <nav aria-label="Tautan situs">
          <Link href="/projects">Proyek</Link>
          <Link href="/programs">Program</Link>
          <Link href="/privacy">Privasi</Link>
          <Link href="/admin/login">Admin</Link>
          <a href="https://infinitelearning.id" target="_blank" rel="noopener noreferrer">Infinite Learning <ArrowUpRight size={13} /></a>
        </nav>
      </div>
    </footer>
  );
}
