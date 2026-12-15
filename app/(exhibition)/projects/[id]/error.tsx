"use client";

import Link from "next/link";

export default function ProjectError({ reset }: { reset: () => void }) {
  return (
    <div className="expo-container expo-standalone">
      <h1>Proyek belum bisa dimuat.</h1>
      <p>Coba muat ulang atau kembali ke galeri.</p>
      <div className="expo-actions">
        <button className="expo-button expo-button-primary" type="button" onClick={reset}>Coba lagi</button>
        <Link className="expo-button expo-button-secondary" href="/projects">Kembali ke galeri</Link>
      </div>
    </div>
  );
}
