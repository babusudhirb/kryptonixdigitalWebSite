/**
 * The home page's business statistics. This is the only place to edit them.
 *
 * `hold` keeps a figure off the live site until the business has confirmed it,
 * and says what needs confirming. Held figures show in `npm run dev`, and in a
 * build made with SHOW_HELD_STATS=1 for checking the design. An ordinary
 * `npm run build`, which is what the host runs, leaves them out of the page
 * entirely and lists them in the build log.
 *
 * To publish one: correct the value if needed, then delete its `hold` line.
 * A figure without `hold` is simply cleared for display. Nothing here has been
 * independently verified.
 */
export type Stat = {
  /** A number counts up from zero. Text, such as "24/7", is shown as it is. */
  value: number | string;
  /** Part of the number, such as the K in 10K+. */
  unit?: string;
  /** Shown in violet. */
  suffix?: string;
  label: string;
  hold?: string;
};

const all: Stat[] = [
  {
    value: 7,
    suffix: "+",
    label: "Businesses Empowered",
    hold: "confirm that the seven websites belong to seven separate businesses",
  },
  {
    value: 10,
    unit: "K",
    suffix: "+",
    label: "Leads Generated",
    hold: "confirm the total; the figure mentioned earlier was 7K+",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Retention",
    hold: "confirm the rate, and which clients and period it covers",
  },
  { value: "24/7", label: "Support & Automation" },
  { value: 2, suffix: "+", label: "Industries Served" },
];

const preview =
  process.env.NODE_ENV !== "production" || process.env.SHOW_HELD_STATS === "1";

export const stats = preview ? all : all.filter((s) => !s.hold);

if (process.env.NODE_ENV === "production") {
  const held = all.filter((s) => s.hold);
  if (held.length) {
    console.warn(
      `[stats] ${preview ? "PREVIEW BUILD, do not publish. It shows" : "Left out of this build:"} ` +
        held.map((s) => `${s.value}${s.unit ?? ""}${s.suffix ?? ""} ${s.label} (${s.hold})`).join("; ") +
        ". See src/content/stats.ts.",
    );
  }
}
