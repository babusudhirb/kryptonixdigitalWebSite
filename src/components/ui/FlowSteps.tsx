import { Icon, type IconKey } from "@/components/ui/Icons";
import styles from "./FlowSteps.module.css";

export type FlowStep = { label: string; icon: IconKey };

/**
 * Horizontal process flow — icon tiles joined by a thin line. Used for the
 * paid-ads conversion journey and the AI automation workflow.
 */
export function FlowSteps({
  steps,
  stack = false,
  label,
}: {
  steps: readonly FlowStep[];
  /** Turns the flow into a vertical list on phones, for longer labels. */
  stack?: boolean;
  label: string;
}) {
  return (
    <ol className={`${styles.flow} ${stack ? styles.stack : ""}`} aria-label={label}>
      {steps.map((s) => (
        <li key={s.label} className={styles.step}>
          <span className={styles.tile}>
            <Icon name={s.icon} size={21} strokeWidth={1.75} />
          </span>
          <span className={styles.label}>{s.label}</span>
        </li>
      ))}
    </ol>
  );
}
