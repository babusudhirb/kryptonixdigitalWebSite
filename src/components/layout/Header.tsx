"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { landingLabel, nav, primaryCta } from "@/content/site";
import { useDialog } from "@/components/ui/DialogProvider";
import { sectionHref } from "@/lib/links";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

/**
 * `variant="landing"` is the home page's floating glass bar with its plainer
 * labels; `className` carries that page's theme. /privacy and /terms use the
 * default, which looks as it always has.
 */
export function Header({
  variant = "default",
  className = "",
}: {
  variant?: "default" | "landing";
  className?: string;
}) {
  const landing = variant === "landing";
  /* The scrim and the drawer are siblings of the bar, so each needs the theme. */
  const scope = landing ? `${styles.landing} ${className}` : className;
  const label = (text: string) => (landing ? landingLabel(text) : text);
  const { open: openDialog } = useDialog();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");

  const topRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* Solidify the bar once the page's first 24px have scrolled away. Watching a
     marker instead of the scroll event: this runs twice per visit, not on every
     frame of scrolling. */
  useEffect(() => {
    if (!topRef.current || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([marker]) => setScrolled(!marker.isIntersecting));
    io.observe(topRef.current);
    return () => io.disconnect();
  }, []);

  /* Highlight the section currently in view. */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = nav.map((n) => n.href.slice(1));
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  /* `preventScroll` here and below: the bar is sticky and the drawer fixed, so
     both are on screen already, but html's scroll-padding makes the browser
     think the top 96px is covered and jump half a screen to "reveal" them. */
  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  }, []);

  /* The drawer only exists below 1025px. If the viewport crosses that line while
     it is open the panel is display:none'd by CSS but the scroll lock would keep
     running, so dismiss it explicitly. */
  useEffect(() => {
    if (!open || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(min-width: 1025px)");
    const sync = () => mq.matches && setOpen(false);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [open]);

  /* Drawer: scroll lock, Escape to dismiss and a simple focus trap. */
  useEffect(() => {
    if (!open) return;

    const { overflow, paddingRight } = document.body.style;
    /* Replace the scrollbar's width with padding, so locking the page cannot
       shift the layout sideways. Zero on overlay-scrollbar platforms. */
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gutter > 0) document.body.style.paddingRight = `${gutter}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    // Move focus into the drawer so keyboard users land inside it.
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <div ref={topRef} className={styles.top} aria-hidden="true" />

      <header
        className={`${styles.header} ${scrolled ? styles.solid : ""} ${open ? styles.menuOpen : ""} ${scope}`}
      >
        <div className={`kx-container ${styles.bar}`}>
          <a
            href={sectionHref("#top", pathname)}
            className={styles.brand}
            aria-label="Kryptonix — home"
          >
            <Logo decorative priority />
          </a>

          <nav className={styles.nav} aria-label="Primary">
            <ul className={styles.navList}>
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={sectionHref(item.href, pathname)}
                    className={`${styles.navLink} ${active === item.href ? styles.navActive : ""}`}
                    aria-current={active === item.href ? "page" : undefined}
                  >
                    {label(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => openDialog("lead")}
              className={`kx-btn kx-btn--pink kx-btn--sm ${styles.cta}`}
            >
              {primaryCta.label}
              {landing ? (
                <ArrowUpRight size={17} aria-hidden="true" />
              ) : (
                <ArrowRight size={17} className="kx-arrow" aria-hidden="true" />
              )}
            </button>

            <button
              ref={toggleRef}
              type="button"
              className={styles.burger}
              aria-expanded={open}
              aria-controls="kx-mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer — a SIBLING of <header>, never a child of it. Once the
          bar is scrolled it carries `backdrop-filter`, and a filtered element
          becomes the containing block for its `position: fixed` descendants:
          nested here, the drawer was laid out inside the 72px bar and clipped
          away by `.panelClip`, which is why the burger did nothing below the
          fold. Out here it is anchored to the viewport at every scroll offset. */}
      <div
        className={`${styles.scrim} ${open ? styles.scrimOpen : ""} ${scope}`}
        onClick={close}
        aria-hidden="true"
      />
      {/* Fixed, viewport-sized clip frame. Without it the off-canvas panel
          still counts toward the document's scroll width even while hidden. */}
      <div className={`${styles.panelClip} ${scope}`} aria-hidden={!open || undefined}>
        <div
          id="kx-mobile-nav"
          ref={panelRef}
          className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
          role="dialog"
          aria-modal={open || undefined}
          aria-label="Site menu"
          // Keeps the closed drawer out of the tab order and off the a11y tree.
          inert={!open}
        >
          <nav aria-label="Mobile">
            <ul className={styles.panelList}>
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={sectionHref(item.href, pathname)}
                    className={styles.panelLink}
                    aria-current={landing && active === item.href ? "page" : undefined}
                    onClick={close}
                  >
                    {label(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className={`kx-btn kx-btn--pink ${styles.panelCta}`}
            onClick={() => {
              // Close the drawer first so the dialog is not layered over it and
              // the body scroll lock is owned by one component at a time.
              setOpen(false);
              openDialog("lead");
            }}
          >
            {primaryCta.label}
            {landing ? (
              <ArrowUpRight size={18} aria-hidden="true" />
            ) : (
              <ArrowRight size={18} className="kx-arrow" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
