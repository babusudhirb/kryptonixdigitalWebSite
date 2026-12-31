"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./AlsoIncluded.module.css";

/**
 * The "Also included" control on a service card, and the list it reveals.
 *
 * The server sends a native <details>, which opens without JavaScript. Once the
 * page is running it becomes a button with a smooth reveal, in the same place
 * and at the same size. It stays open until the visitor closes it.
 */
export function AlsoIncluded({ service, children }: { service: string; children: ReactNode }) {
  const id = useId();
  const native = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState<boolean>();

  // Keeps it open if the visitor was quicker than the script.
  useEffect(() => setOpen(native.current?.open ?? false), []);

  const control = {
    className: styles.control,
    // On the control rather than as hidden text, which copies as "includedwith".
    "aria-label": `Also included with ${service}`,
    children: (
      <>
        Also included
        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
      </>
    ),
  };

  if (open === undefined) {
    return (
      <details ref={native} className={styles.more}>
        <summary {...control} />
        <div className={styles.list}>{children}</div>
      </details>
    );
  }

  return (
    <div className={styles.more}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        {...control}
      />
      <div id={id} className={`${styles.reveal} ${open ? styles.open : ""}`}>
        <div className={styles.clip}>
          <div className={styles.list}>{children}</div>
        </div>
      </div>
    </div>
  );
}
