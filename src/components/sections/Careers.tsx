import { ArrowRight } from "lucide-react";
import { careers } from "@/content/site";
import { Appear } from "@/components/ui/Appear";
import { DialogButton } from "@/components/ui/DialogButton";
import { Icon } from "@/components/ui/Icons";
import { Sentences } from "@/components/landing/Sentences";
import landing from "@/components/landing/landing.module.css";
import styles from "./Careers.module.css";

/**
 * Driven entirely by `careers.roles` in content/site.ts: list any number of
 * openings and they render as rows; empty the array and the section falls back
 * to the open-application message. Every path opens the same application form,
 * with the role pre-selected when one was clicked.
 */
export function Careers() {
  const hasRoles = careers.roles.length > 0;

  return (
    <section
      className={`kx-section ${styles.section}`}
      id="careers"
      aria-labelledby="careers-title"
    >
      <div className={`kx-container ${styles.grid}`}>
        <Appear>
          <p className={landing.label}>{careers.label}</p>
          <h2 id="careers-title" className={landing.title}>
            <Sentences>{careers.headline}</Sentences>
          </h2>
          <p className={landing.lead}>{careers.lead}</p>

          <ul className={styles.perks}>
            {careers.perks.map((p) => (
              <li key={p.title}>
                <Icon name={p.icon} size={21} strokeWidth={1.75} />
                <div>
                  <h3 className={styles.perkTitle}>{p.title}</h3>
                  <p className={styles.perkBody}>{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Appear>

        <Appear className={styles.panel} delay={80}>
          {hasRoles ? (
            <ul className={styles.roles}>
              {careers.roles.map((r) => (
                <li key={r.id} className={styles.role}>
                  <div>
                    <h3 className={styles.roleTitle}>{r.title}</h3>
                    <p className={styles.roleBlurb}>{r.blurb}</p>
                  </div>
                  <DialogButton kind="apply" payload={r.id} className={landing.link}>
                    {careers.apply}
                    <span className="kx-sr-only"> for {r.title}</span>
                    <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" />
                  </DialogButton>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.role}>
              <div>
                <h3 className={styles.roleTitle}>{careers.emptyTitle}</h3>
                <p className={styles.roleBlurb}>{careers.emptyBody}</p>
              </div>
            </div>
          )}

          {/* Always present, whether or not roles are open. */}
          <div className={styles.open}>
            <div>
              <h3 className={styles.roleTitle}>{careers.openTitle}</h3>
              <p className={styles.roleBlurb}>{careers.openBody}</p>
            </div>
            <DialogButton kind="apply" className="kx-btn kx-btn--ghost">
              {careers.openCta}
            </DialogButton>
          </div>
        </Appear>
      </div>
    </section>
  );
}
