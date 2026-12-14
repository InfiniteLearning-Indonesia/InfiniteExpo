import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Trophy } from "lucide-react";
import styles from "./announcement.module.css";

export const metadata: Metadata = {
  title: "Best Project sedang ditetapkan | InfiniteExpo",
};

export default function MaintenancePage() {
  if (process.env.EXHIBITION_MAINTENANCE === "false") redirect("/");

  return (
    <main lang="id" className={styles.page}>
      <header className={styles.header}>
        <span className={styles.wordmark}>InfiniteExpo</span>
        <span className={styles.event}>Capstone Exhibition</span>
      </header>

      <div className={styles.stage}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            <span lang="en">Best Project</span>{" "}
            <span>sedang ditetapkan</span>
          </h1>
          <p>Hasil penilaian akan diumumkan di halaman ini.</p>
        </div>

        <div className={styles.artwork} aria-hidden="true">
          <div className={styles.orbit} />
          <div className={styles.award}>
            <Trophy strokeWidth={1.15} />
          </div>
        </div>
      </div>
    </main>
  );
}
