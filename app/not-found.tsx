import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="expo-site">
      <Navbar />
      <main id="main-content" className="expo-container expo-standalone">
        <p className="expo-kicker">404</p>
        <h1>Halaman tidak ditemukan.</h1>
        <p>Proyek mungkin belum dipublikasikan atau alamatnya sudah berubah.</p>
        <Link href="/projects" className="expo-button expo-button-primary">Kembali ke galeri <ArrowUpRight size={17} /></Link>
      </main>
      <Footer />
    </div>
  );
}
