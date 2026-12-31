import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CTA_PERSON, finalCta, primaryCta } from "@/content/site";
import { Appear } from "@/components/ui/Appear";
import { DialogButton } from "@/components/ui/DialogButton";
import landing from "@/components/landing/landing.module.css";
import styles from "./FinalCta.module.css";

export function FinalCta() {
  return (
    <section className={styles.band} aria-labelledby="final-cta-title">
      <div className={`kx-container ${styles.inner}`}>
        <Appear className={styles.copy}>
          <h2 id="final-cta-title" className={landing.title}>
            {finalCta.headline}
          </h2>
          <p className={landing.lead}>{finalCta.lead}</p>
          <DialogButton kind="lead" className={`kx-btn kx-btn--pink ${styles.cta}`}>
            {primaryCta.label}
            <ArrowRight size={18} className="kx-arrow" aria-hidden="true" />
          </DialogButton>
        </Appear>

        {/* The supplied cut-out has a real alpha channel: no clip-path and no
            filter, either would only soften it. She points at the button. */}
        <div className={styles.person}>
          <Image
            src={CTA_PERSON.src}
            width={CTA_PERSON.w}
            height={CTA_PERSON.h}
            alt={finalCta.imageAlt}
            sizes="(max-width: 760px) 260px, 420px"
            className={styles.personImage}
          />
        </div>
      </div>
    </section>
  );
}
