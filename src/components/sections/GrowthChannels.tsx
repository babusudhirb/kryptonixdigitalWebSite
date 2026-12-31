import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ads, automation, seo } from "@/content/site";
import { Appear } from "@/components/ui/Appear";
import { DialogButton } from "@/components/ui/DialogButton";
import { FlowSteps } from "@/components/ui/FlowSteps";
import { Icon } from "@/components/ui/Icons";
import landing from "@/components/landing/landing.module.css";
import styles from "./GrowthChannels.module.css";

/**
 * SEO · Paid Ads · AI Automation.
 * Two cards side by side and one across the full width. Three in a row left
 * each about 380px, too narrow for its copy and its artwork together. Each card
 * is its own <section>, keeping #seo / #ads / #automation linkable.
 */
export function GrowthChannels() {
  return (
    <div className={`kx-section ${styles.band}`}>
      <div className={`kx-container ${styles.grid}`}>
        {/* ---------------- SEO ---------------- */}
        <Appear as="section" id="seo" className={styles.card} aria-labelledby="seo-title">
          <div className={styles.copy}>
            <h2 id="seo-title" className={landing.titleSmall}>
              {seo.headline}
            </h2>
            <p className={`${landing.lead} ${styles.lead}`}>{seo.lead}</p>

            <ul className={styles.pillars}>
              {seo.pillars.map((p) => (
                <li key={p.title}>
                  <Icon name={p.icon} size={21} strokeWidth={1.75} />
                  <div>
                    <h3 className={styles.pillarTitle}>{p.title}</h3>
                    <p className={styles.pillarBody}>{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <DialogButton
              kind="lead"
              payload={seo.interest}
              className={`kx-btn kx-btn--ghost ${styles.cta}`}
            >
              {seo.cta}
              <ArrowRight size={17} className="kx-arrow" aria-hidden="true" />
            </DialogButton>
          </div>

          <div className={`${styles.stage} ${styles.stageSeo}`}>
            <Image
              src="/assets/seo-specialist.png"
              alt={seo.imageAlt}
              width={565}
              height={740}
              sizes="280px"
              className={styles.person}
            />
          </div>
        </Appear>

        {/* ---------------- Paid ads ---------------- */}
        <Appear
          as="section"
          id="ads"
          className={styles.card}
          aria-labelledby="ads-title"
          delay={80}
        >
          <div className={styles.copy}>
            <h2 id="ads-title" className={landing.titleSmall}>
              {ads.headline}
            </h2>
            <p className={`${landing.lead} ${styles.lead}`}>{ads.lead}</p>

            <div className={styles.journey}>
              <FlowSteps steps={ads.journey} label="How paid ad spend turns into revenue" />
            </div>

            <h3 className={styles.listTitle}>{ads.optimiseTitle}</h3>
            <ul className={`${landing.ticks} ${styles.targets}`}>
              {ads.optimise.map((target) => (
                <li key={target}>
                  <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                  {target}
                </li>
              ))}
            </ul>

            <DialogButton
              kind="lead"
              payload={ads.interest}
              className={`kx-btn kx-btn--ghost ${styles.cta}`}
            >
              {ads.cta}
              <ArrowRight size={17} className="kx-arrow" aria-hidden="true" />
            </DialogButton>
          </div>

          <div className={`${styles.stage} ${styles.stageAds}`}>
            <Image
              src="/assets/ads-specialist.png"
              alt={ads.imageAlt}
              width={591}
              height={728}
              sizes="280px"
              className={styles.person}
            />
          </div>
        </Appear>

        {/* ---------------- AI automation ---------------- */}
        <Appear
          as="section"
          id="automation"
          className={`${styles.card} ${styles.wide}`}
          aria-labelledby="automation-title"
        >
          <div className={styles.copy}>
            <h2 id="automation-title" className={landing.titleSmall}>
              {automation.headline}
            </h2>
            <p className={`${landing.lead} ${styles.lead}`}>{automation.lead}</p>

            <ul className={`${landing.ticks} ${styles.outcomes}`}>
              {automation.outcomes.map((o) => (
                <li key={o}>
                  <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>

            <DialogButton
              kind="lead"
              payload={automation.interest}
              className={`kx-btn kx-btn--ghost ${styles.cta}`}
            >
              {automation.cta}
              <ArrowRight size={17} className="kx-arrow" aria-hidden="true" />
            </DialogButton>
          </div>

          <div className={`${styles.stage} ${styles.stageFlow}`}>
            <FlowSteps
              steps={automation.flow}
              stack
              label="How an incoming lead is automated end to end"
            />
          </div>
        </Appear>
      </div>
    </div>
  );
}
