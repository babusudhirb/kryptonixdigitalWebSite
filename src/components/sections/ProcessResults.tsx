import { Check } from "lucide-react";
import { peopleCrops, process, results } from "@/content/site";
import { RocketChart } from "@/components/graphics/RocketChart";
import { Appear } from "@/components/ui/Appear";
import { SpriteImage } from "@/components/ui/SpriteImage";
import landing from "@/components/landing/landing.module.css";
import styles from "./ProcessResults.module.css";

export function ProcessResults() {
  return (
    <div className={`kx-section ${styles.band}`}>
      {/* ---------------- Process ---------------- */}
      <section id="process" className="kx-container" aria-labelledby="process-title">
        <Appear>
          <h2 id="process-title" className={landing.title}>
            {process.headline}
          </h2>
          <p className={landing.lead}>{process.lead}</p>
        </Appear>

        <Appear>
          <ol className={styles.steps}>
            {process.steps.map((s) => (
              <li key={s.num} className={styles.step}>
                {/* The list is ordered already, so the number is decoration. */}
                <span className={styles.num} aria-hidden="true">
                  {s.num}
                </span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepBody}>{s.body}</p>
              </li>
            ))}
          </ol>
        </Appear>
      </section>

      {/* ---------------- Results ---------------- */}
      <section
        id="results"
        className={`kx-container ${styles.results}`}
        aria-labelledby="results-title"
      >
        {/* Team crop out of the supplied people sheet, at the crop's own ratio:
            any other shape lets a stray hand from the next figure into frame. */}
        <Appear className={styles.team}>
          <SpriteImage
            {...peopleCrops.team}
            alt={process.imageAlt}
            className={styles.teamImage}
            sizes="(max-width: 900px) 180vw, 980px"
          />
        </Appear>

        <Appear delay={80}>
          <h2 id="results-title" className={landing.titleSmall}>
            {results.headline}
          </h2>
          <div className={styles.resultsBody}>
            <ul className={landing.ticks}>
              {results.items.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <RocketChart className={styles.chart} />
          </div>
        </Appear>
      </section>
    </div>
  );
}
