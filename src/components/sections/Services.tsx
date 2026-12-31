import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SERVICE_PHOTO_SIZE, servicePhotos, services, servicesHead } from "@/content/site";
import { Appear } from "@/components/ui/Appear";
import { DialogButton } from "@/components/ui/DialogButton";
import { Icon } from "@/components/ui/Icons";
import landing from "@/components/landing/landing.module.css";
import { AlsoIncluded } from "./AlsoIncluded";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section
      className={`kx-section ${styles.section}`}
      id="services"
      aria-labelledby="services-title"
    >
      <div className="kx-container">
        <Appear className={styles.head}>
          <p className={landing.label}>{servicesHead.label}</p>
          <h2 id="services-title" className={landing.title}>
            {servicesHead.headline}
          </h2>
          <p className={`${landing.lead} ${styles.lead}`}>{servicesHead.lead}</p>
        </Appear>

        <Appear className={styles.photos}>
          {servicePhotos.map((photo) => (
            <figure key={photo.src} className={styles.figure}>
              <div className={styles.frame}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={SERVICE_PHOTO_SIZE.w}
                  height={SERVICE_PHOTO_SIZE.h}
                  sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1280px) calc(50vw - 44px), 596px"
                  quality={88}
                  className={styles.photo}
                  style={{ objectPosition: photo.focus }}
                />
              </div>
              <figcaption className={styles.caption}>{photo.caption}</figcaption>
            </figure>
          ))}
        </Appear>

        <ul className={styles.grid}>
          {services.map((s, i) => (
            <Appear
              as="li"
              key={s.num}
              className={`${styles.card} ${styles[s.tone]}`}
              delay={(i % 3) * 70}
            >
              <span className={styles.icon}>
                <Icon name={s.icon} size={26} strokeWidth={1.75} />
              </span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardBody}>{s.body}</p>

              <ul className={landing.ticks}>
                {s.points.map((point) => (
                  <li key={point}>
                    <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <AlsoIncluded service={s.title}>
                <ul className={landing.ticks}>
                  {s.more.map((item) => (
                    <li key={item}>
                      <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AlsoIncluded>

              {/* Opens the enquiry form with this service already chosen. */}
              <DialogButton
                kind="lead"
                payload={s.interest}
                className={`${landing.link} ${styles.action}`}
              >
                {s.cta}
                <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" />
              </DialogButton>
            </Appear>
          ))}
        </ul>
      </div>
    </section>
  );
}
