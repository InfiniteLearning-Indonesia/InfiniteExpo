"use client";

import { useEffect, useState } from "react";
import styles from "./announcement.module.css";

const graduationDate = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  dateStyle: "full",
  timeStyle: "short",
});

export default function GraduationCountdown({ graduationAt }: { graduationAt: string }) {
  const deadline = Date.parse(graduationAt);
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let timer = window.setTimeout(tick, 0);
    function tick() {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) timer = window.setTimeout(tick, 1000);
    }
    return () => window.clearTimeout(timer);
  }, [deadline]);

  const seconds = remaining ?? 0;
  const units = [
    ["Hari", Math.floor(seconds / 86400)],
    ["Jam", Math.floor(seconds / 3600) % 24],
    ["Menit", Math.floor(seconds / 60) % 60],
    ["Detik", seconds % 60],
  ] as const;

  return (
    <section className={styles.countdown} aria-labelledby="graduation-countdown">
      <h2 id="graduation-countdown">Hitung mundur graduation</h2>
      <time dateTime={graduationAt}>{graduationDate.format(deadline)} WIB</time>
      <dl role="timer" className={styles.countdownUnits}>
        {units.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{remaining === null ? "—" : String(value).padStart(2, "0")}</dd>
          </div>
        ))}
      </dl>
      {remaining === 0 && <span role="status" className={styles.countdownEnded}>Menunggu pameran dibuka oleh admin.</span>}
    </section>
  );
}
