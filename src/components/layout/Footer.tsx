import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { brand, footerColumns, landingBlurb, landingLabel, office } from "@/content/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

/**
 * `variant="landing"` is the home page's roomier setting of the same footer,
 * with the Bengaluru office under the other address; `className` carries that page's
 * theme. It stays light because the supplied
 * logo's wordmark is dark navy and disappears on a dark ground.
 *
 * `onLegal` rewrites the section anchors to `/#id`, because the footer is also
 * rendered on /privacy and /terms where a bare `#id` would point at nothing.
 */
export function Footer({
  onLegal = false,
  variant = "default",
  className = "",
}: {
  onLegal?: boolean;
  variant?: "default" | "landing";
  className?: string;
}) {
  const landing = variant === "landing";
  const year = new Date().getFullYear();
  const to = (href: string) =>
    href.startsWith("#") && onLegal ? `/${href}` : href;

  return (
    <footer
      className={`${styles.footer} ${landing ? styles.landing : ""} ${className}`}
      id="contact"
    >
      <div className={`kx-container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.blurb}>{landing ? landingBlurb : brand.positioning}</p>
        </div>

        <nav className={styles.columns} aria-label="Footer">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul className={styles.colList}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={to(l.href)} className={styles.colLink}>
                      {landing ? landingLabel(l.label) : l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className={styles.colTitle}>Contact</h2>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactIcon}>
                  <Phone size={15} strokeWidth={2} aria-hidden="true" />
                </span>
                <a href={brand.phoneHref} className={styles.colLink}>
                  {brand.phone}
                </a>
              </li>
              <li>
                <span className={styles.contactIcon}>
                  <Mail size={15} strokeWidth={2} aria-hidden="true" />
                </span>
                <a href={brand.emailHref} className={styles.colLink}>
                  {brand.email}
                </a>
              </li>
              <li>
                <span className={styles.contactIcon}>
                  <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                </span>
                <address className={styles.address}>
                  {brand.address.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < brand.address.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </address>
              </li>
              {landing ? (
                <li>
                  <span className={styles.contactIcon}>
                    <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <address className={styles.address}>
                      <strong>{office.name}</strong>
                      {office.street}, {office.city}, {office.region} {office.postalCode},{" "}
                      {office.country.name}.
                    </address>
                    <a
                      href={office.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.directions}
                      aria-label="Get Directions to our Bengaluru office on Google Maps (opens in a new tab)"
                    >
                      Get Directions
                      <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ) : null}
            </ul>
          </div>
        </nav>
      </div>

      <div className={`kx-container ${styles.legal}`}>
        <p>
          © {year} {brand.name} {brand.tagline}. All rights reserved.
        </p>
        <p className={styles.legalLinks}>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </p>
      </div>
    </footer>
  );
}
