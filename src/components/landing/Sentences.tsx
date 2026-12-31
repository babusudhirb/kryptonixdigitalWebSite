import { Fragment } from "react";
import styles from "./landing.module.css";

/**
 * For a heading made of short sentences: lines break between them, not in the
 * middle of one ("One business. One / system. Complete control.").
 */
export function Sentences({ children }: { children: string }) {
  return children.split(/(?<=[.?!]) /).map((sentence, i) => (
    <Fragment key={sentence}>
      {i > 0 && " "}
      <span className={styles.sentence}>{sentence}</span>
    </Fragment>
  ));
}
