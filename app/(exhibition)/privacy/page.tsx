import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privasi",
  description: "Informasi privasi untuk pengunjung dan pengelola InfiniteExpo.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="expo-container expo-legal">
      <h1>Privasi.</h1>
      <section>
        <h2>Pengunjung</h2>
        <p>Galeri bisa dilihat tanpa akun. Situs menyimpan pilihan tema di browser. Saat kamu membuka pemutar atau mengikuti tautan eksternal, penyedia tujuan dapat menerima informasi jaringan sesuai kebijakan mereka.</p>
      </section>
      <section>
        <h2>Karya dan profil tim</h2>
        <p>Pameran menampilkan karya, nama tim, dan profil anggota yang dipublikasikan melalui program Infinite Learning. Hubungi <a href="https://infinitelearning.id" rel="noopener noreferrer">Infinite Learning Indonesia</a> untuk permintaan koreksi atau penghapusan.</p>
      </section>
      <section>
        <h2>Pengelola</h2>
        <p>Portal pengelola memakai informasi akun dan sesi agar hanya admin yang dapat mengubah data pameran.</p>
      </section>
      {process.env.NEXT_PUBLIC_EXHIBITION_ANALYTICS === "true" && (
        <section>
          <h2>Analitik</h2>
          <p>Kami memakai Vercel Web Analytics untuk memahami kunjungan halaman publik secara agregat. Halaman admin, kata pencarian, dan parameter URL dikecualikan.</p>
        </section>
      )}
    </article>
  );
}
