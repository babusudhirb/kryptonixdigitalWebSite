import type { CSSProperties } from "react";
import { stats } from "@/content/stats";
import { Appear } from "@/components/ui/Appear";
import { CountUp } from "@/components/ui/CountUp";
import styles from "./MetricStrip.module.css";

export function MetricStrip() {
  if (!stats.length) return null;

  return (
    <div className={styles.wrap}>
      <Appear className="kx-container">
        <h2 className="kx-sr-only">Kryptonix by the numbers</h2>
        <ul className={styles.list} style={{ "--count": stats.length } as CSSProperties}>
          {stats.map((s) => (
            <li key={s.label} className={styles.item}>
              <p className={styles.value}>
                {typeof s.value === "number" ? <CountUp to={s.value} /> : s.value}
                {s.unit}
                {s.suffix ? <span className={styles.suffix}>{s.suffix}</span> : null}
              </p>
              <p className={styles.label}>{s.label}</p>
            </li>
          ))}
        </ul>
      </Appear>
    </div>
  );
}
