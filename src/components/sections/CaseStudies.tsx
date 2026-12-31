import { ArrowRight, Wrench } from "lucide-react";
import { PRODUCT_SHEET, caseStudies, productCrops } from "@/content/site";
import { Appear } from "@/components/ui/Appear";
import { DialogButton } from "@/components/ui/DialogButton";
import { Icon } from "@/components/ui/Icons";
import { SpriteImage } from "@/components/ui/SpriteImage";
import landing from "@/components/landing/landing.module.css";
import styles from "./CaseStudies.module.css";

/**
 * "Our Work" in the nav. Nothing here states a finished result: both products
 * are still being built, so each card carries its status in words. No figures,
 * no progress bar and no client outcome, because none can be backed up yet. The
 * screenshots show the dashboards' lists rather than their revenue charts for
 * the same reason: next to a project, a rising chart reads as a result.
 */
export function CaseStudies() {
  return (
    <section
      className={`kx-section ${styles.section}`}
      id="case-studies"
      aria-labelledby="case-studies-title"
    >
      <div className="kx-container">
        <Appear>
          <p className={landing.label}>{caseStudies.label}</p>
          <h2 id="case-studies-title" className={landing.title}>
            {caseStudies.headline}
          </h2>
          <p className={landing.lead}>{caseStudies.lead}</p>
        </Appear>

        <ul className={styles.grid}>
          {caseStudies.projects.map((p, i) => (
            <Appear as="li" key={p.id} className={styles.card} delay={i * 80}>
              <div className={styles.text}>
                <p className={styles.sector}>
                  <Icon name={p.icon} size={20} strokeWidth={1.75} />
                  {p.sector}
                </p>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.body}>{p.body}</p>

                <div className={styles.foot}>
                  <p className={styles.status}>
                    <Wrench size={16} strokeWidth={2} aria-hidden="true" />
                    {p.status}
                  </p>
                  <DialogButton kind="lead" payload={p.interest} className={landing.link}>
                    {caseStudies.link}
                    <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" />
                  </DialogButton>
                </div>
              </div>

              <div className={styles.shot}>
                <SpriteImage
                  {...productCrops[p.crop]}
                  sheet="product"
                  alt={p.imageAlt}
                  className={styles.lists}
                  sizes={PRODUCT_SHEET.sizes}
                />
              </div>
            </Appear>
          ))}
        </ul>
      </div>
    </section>
  );
}
