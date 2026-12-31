import localFont from "next/font/local";

/**
 * Mulish: headings and navigation on the home page only.
 *
 * Kept out of layout.tsx on purpose. next/font preloads a font on the routes
 * that import it, so /privacy and /terms never download this one.
 *
 * The file is cut down from the official variable font at
 * github.com/google/fonts (ofl/mulish) to Latin and the 600-700 weights this
 * design uses: 17 KB instead of 207 KB. Licence: SIL OFL 1.1, beside the file.
 */
export const mulish = localFont({
  src: "./fonts/mulish/Mulish-Latin-600-700.woff2",
  weight: "600 700",
  style: "normal",
  variable: "--font-mulish",
  display: "swap",
});
