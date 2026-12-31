"use client";

import { createElement, useEffect, useRef, type ReactNode } from "react";
import styles from "./Appear.module.css";

/** Blocks hidden from here that have not scrolled into view yet. */
const waiting = new WeakSet<Element>();
let shared: IntersectionObserver | undefined;

/**
 * One observer for every block, so they are all judged in a single pass. The
 * screen height is read before any class changes: reading it after one would
 * make the browser lay out the whole page again, once per block.
 */
function judge(entries: IntersectionObserverEntry[], observer: IntersectionObserver) {
  const screenHeight = window.innerHeight;

  for (const { target, isIntersecting, boundingClientRect } of entries) {
    if (waiting.has(target)) {
      if (!isIntersecting) continue;
      waiting.delete(target);
      target.classList.replace(styles.waiting, styles.entering);
    } else if (boundingClientRect.top > screenHeight) {
      waiting.add(target);
      target.classList.add(styles.waiting);
      continue;
    }
    // Shown now, or on screen (or above it, after a deep link) from the start.
    observer.unobserve(target);
  }
}

type AppearProps = {
  children: ReactNode;
  /** Rendered element: Appear replaces the wrapper rather than adding one. */
  as?: "div" | "article" | "section" | "li" | "figure";
  className?: string;
  /** Stagger, in milliseconds. */
  delay?: number;
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "style" | "children">;

/**
 * A short fade and 12px rise the first time a block scrolls into view.
 *
 * Unlike `Reveal`, it never hides anything the visitor might be waiting for:
 * the server HTML is fully visible, and a block is only hidden from here, after
 * hydration, once the browser confirms it is still below the screen. Without
 * JavaScript, or with reduced motion, the page is simply static.
 */
export function Appear({ children, as = "div", className, delay = 0, ...rest }: AppearProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    shared ??= new IntersectionObserver(judge, { rootMargin: "0px 0px -6% 0px" });
    shared.observe(el);
    return () => {
      shared?.unobserve(el);
      waiting.delete(el);
      el.classList.remove(styles.waiting, styles.entering);
    };
  }, []);

  return createElement(
    as,
    {
      ref,
      className,
      style: delay ? { animationDelay: `${delay}ms` } : undefined,
      ...rest,
    },
    children,
  );
}
