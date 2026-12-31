"use client";

import { useEffect, useRef } from "react";
import styles from "./CountUp.module.css";

const DURATION = 1200;

/**
 * Counts from zero to `to`, once, the first time it is on screen.
 *
 * The real number is always the element's text: it is what search engines,
 * screen readers and visitors without JavaScript get, and it holds the final
 * width. `data-count` is the figure drawn over it while it is waiting or
 * counting; `data-counted` means it is finished with.
 */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const finish = () => {
      delete el.dataset.count;
      el.dataset.counted = "";
    };
    const count = () => {
      let start: number | undefined;
      const tick = (now: number) => {
        start ??= now;
        const t = (now - start) / DURATION;
        if (t >= 1) return finish();
        el.dataset.count = String(Math.round(to * (1 - (1 - t) ** 3)));
        frame = requestAnimationFrame(tick);
      };
      el.dataset.count = "0";
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          el.dataset.count = "0";
          return;
        }
        io.disconnect();
        // Never take back a number the visitor can already read.
        const readable = getComputedStyle(el).color !== "rgba(0, 0, 0, 0)";
        if (readable) finish();
        else count();
      },
      { threshold: 0.5 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      delete el.dataset.count;
      delete el.dataset.counted;
    };
  }, [to]);

  return (
    <span ref={ref} className={styles.count}>
      {to}
    </span>
  );
}
