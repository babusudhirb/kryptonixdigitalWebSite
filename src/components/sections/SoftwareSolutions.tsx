import { ArrowRight, Check } from "lucide-react";
import { PRODUCT_SHEET, productCrops, products, solutionsHead } from "@/content/site";
import { Appear } from "@/components/ui/Appear";
import { DialogButton } from "@/components/ui/DialogButton";
import { SpriteImage } from "@/components/ui/SpriteImage";
import { Sentences } from "@/components/landing/Sentences";
import landing from "@/components/landing/landing.module.css";
import styles from "./SoftwareSolutions.module.css";

export function SoftwareSolutions() {
  return (
    <section
      className={`kx-section ${styles.section}`}
      id="solutions"
      aria-labelledby="solutions-title"
    >
      <div className="kx-container">
        <Appear>
          <h2 id="solutions-title" className={landing.title}>
            <Sentences>{solutionsHead.headline}</Sentences>
          </h2>
          <p className={landing.lead}>{solutionsHead.lead}</p>
        </Appear>

        {products.map((p) => (
          <Appear as="article" key={p.id} id={p.id} className={styles.row}>
            <div className={styles.copy}>
              <h3 className={landing.titleSmall}>{p.title}</h3>
              <p className={landing.lead}>{p.body}</p>

              <ul className={`${landing.ticks} ${styles.features}`}>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Neither product has shipped, so this opens a coming-soon
                  dialog rather than linking to a page that does not exist. */}
              <DialogButton kind={p.dialog} className="kx-btn kx-btn--violet">
                {p.cta}
                <ArrowRight size={17} className="kx-arrow" aria-hidden="true" />
              </DialogButton>
            </div>

            {/* Cropped straight out of the supplied product sheet. The panel is
                694px wide there, so 560px is as large as it can be shown while
                staying crisp. */}
            <SpriteImage
              {...productCrops[p.crop]}
              sheet="product"
              alt={p.imageAlt}
              className={styles.shot}
              sizes={PRODUCT_SHEET.sizes}
            />
          </Appear>
        ))}
      </div>
    </section>
  );
}
