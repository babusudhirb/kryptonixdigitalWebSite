# KRYPTONIX — Digital & AI Solutions

Marketing homepage for Kryptonix, built to match the supplied design reference
(`../final webiste.png`) using the supplied Kryptonix image assets. The hero
still follows that reference exactly. Everything below it was redesigned in
December 2026: see [The landing theme](#the-landing-theme).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run lint
```

> Port 3000 was already in use on the machine this was built on, so QA ran
> against `npx next start -p 4321`. Change the port with `-p <port>` if needed.

## Stack

- **Next.js 15** (App Router) — static prerender, `next/image` optimisation,
  Metadata API for SEO/OpenGraph, JSON-LD.
- **TypeScript**, **CSS Modules** + CSS custom properties. No utility framework:
  the design is a bespoke match to a raster reference, so tokens live in
  `src/app/globals.css` and each section owns a co-located `.module.css`.
- **lucide-react** for outline icons; the growth chart with its rocket is
  hand-authored inline SVG.
- Fonts: **Plus Jakarta Sans** (display) + **Inter** (body), self-hosted from
  `src/app/fonts/` (SIL OFL 1.1) with `next/font/local`, so the build needs no
  network access for fonts. The site loads a WOFF2 cut of each: Latin
  characters, weights 400 and up, 58 KB for the pair. The official variable
  TTFs they were cut from (1,028 KB) sit beside them as masters; see
  "Cutting the fonts again" below.
- The home page below the hero sets its headings in **Mulish** instead: a 17 KB
  Latin subset holding weights 600 to 700, declared in `app/landing-font.ts`.
  Only `app/page.tsx` imports it, so the legal pages never download it.

## Structure

```
src/
  app/          layout (fonts, metadata, JSON-LD) · page · globals.css
                landing-font.ts (Mulish, home page only)
                icon.png (tab icon, cropped from the logo mark)
                privacy/ · terms/ — placeholder legal routes
                api/lead/route.ts    — strategy-call intake
                api/careers/route.ts — job application intake (multipart)
  content/      site.ts — every string, link and data row on the page
                stats.ts — the business statistics, and which are on hold
  lib/          mailer.ts · validate.ts (shared rules) · links.ts
  components/
    layout/     Header (sticky + mobile drawer) · Footer · Logo · LegalPage
    sections/   Hero · MetricStrip · Services · SoftwareSolutions
                GrowthChannels (SEO/Ads/Automation) · CaseStudies
                ProcessResults · Careers · FinalCta
                AlsoIncluded (the expandable list on a service card)
    landing/    landing.module.css (the home page's theme) · Sentences
    ui/         Appear · Reveal · CountUp · SpriteImage · FlowSteps · Icons
                DialogProvider · DialogButton · Modal · ComingSoon
                LeadForm · ApplicationForm · useTilt (unused, kept)
    graphics/   RocketChart · CurlyArrow, ServiceVisual (unused, kept)
public/assets/  the supplied Kryptonix images (originals unmodified)
                services/ - two licensed photographs, see docs/image-sources.md
docs/           image-sources.md (origin and licence of outside photographs)
```

Section order on the home page: Hero → MetricStrip → Services → SoftwareSolutions
→ GrowthChannels → **CaseStudies** → ProcessResults → **Careers** → FinalCta.
The nav calls Case Studies "Our Work" and the process band "Our Process" on the
home page, "Case Studies" and "About Us" on the legal pages. Only the words
differ (`landingLabel()` in `site.ts`): the anchors are the same everywhere.

## The landing theme

The home page is mostly white, with charcoal type, one purple (`#6542C6`) for
links and icons and one pink (`#BC1261`) for "Book a Strategy Call". All of it
comes from `components/landing/landing.module.css`, which re-declares the
existing tokens under a `.theme` class instead of changing `globals.css`.

`app/page.tsx` puts that class on the header, on the wrapper around everything
below the hero, on the footer and on the dialogs. So:

- **the hero sits outside it** and keeps every original value. Moving `<Hero />`
  inside the wrapper changes its fonts, colours and buttons;
- **`/privacy` and `/terms` never receive it.** `Header` and `Footer` take
  `variant="landing"`, and the shared dialogs read a few CSS variables that fall
  back to their old values, so both pages render as they always have.

The section components render on the server. The only client code they add is
`DialogButton` (opens a dialog), `Appear` (a 12px fade-in), `CountUp` (the
statistics) and `AlsoIncluded` (the expandable lists). The page is complete
without JavaScript: `Appear` hides a block only after hydration, only while it is
still below the screen, and never with reduced motion; the real number is always
the statistic's text; and `AlsoIncluded` is a native `<details>` until its script
runs.

### The floating menu bar

On the home page the header is an invisible box with the glass bar inside it. The
box must keep taking up 80px (72px from 561 to 1024px), because the hero is
pulled up underneath it by exactly 80px. The bar's own size and position are
`--nav-side`, `--nav-top` and `--nav-height` in `landing.module.css`, which also
set where in-page links stop. At 560px and below the box is 80px again, so the
hero starts 8px lower than it used to and its first line clears the bar.

The glass is an approximation of a system material, made with `backdrop-filter`
and lit edges. It is near-white where blur is unsupported, and solid for visitors
who ask for less transparency or more contrast. An `IntersectionObserver` on a
24px marker at the top of the page makes the bar more opaque once scrolled; there
is no scroll listener.

### The service cards

Each of the six has its own `tone` in `site.ts`, defined in
`Services.module.css`. Cards are white at rest. The colour appears on hover where
a real pointer exists, on keyboard focus, and briefly while pressed on touch.

## Cutting the fonts again

Needed only if the site has to show characters the cuts lack, such as Greek or
Cyrillic. Until then those fall back to the visitor's own system font. With
`pip install fonttools brotli`:

```
fonttools varLib.instancer Inter-Variable.ttf opsz=14 wght=400:900 -o inter.ttf
fonttools subset inter.ttf --flavor=woff2 --output-file=Inter-Latin.woff2 \
  --name-IDs='*' --notdef-outline \
  --layout-features=calt,ccmp,clig,kern,liga,locl,mark,mkmk,rlig,rclt,rvrn,case,lnum,pnum,tnum \
  --unicodes=20-7E,A0-17F,218-21B,2BB,2BC,2C6,2DA,2DC,304,308,329,1E9E,2000-206F,20AC,20B9,2122,2190-2199,21D2,2212,2215,2248,2260,2264,2265,2713,FEFF,FFFD
```

Plus Jakarta Sans is the same with `wght=400:800`, no `opsz`, and `A0-FF,131,152,153`
in place of `A0-17F,218-21B,1E9E`. Start both weight ranges at 400, the masters'
default: a range that begins elsewhere rounds the outlines differently, and the
hero's heading would no longer match pixel for pixel.

`globals.css` still sets `font-optical-sizing: none`. The Inter cut has no
optical-size axis, so the rule does nothing today. Keep it: if the full TTF is
ever loaded again, large text changes shape without it.

## Dialogs and lead capture

Nothing on the page is a dead link. `DialogProvider` wraps the whole page in
`app/page.tsx` and exposes `useDialog().open(kind)`; every CTA is a `<button>`
rather than an `<a href="#contact">`:

| Trigger | Opens |
|---|---|
| "Book a Strategy Call" (header, drawer, hero, final CTA) | `LeadForm` |
| "Explore ..." on the six service cards | `LeadForm`, with that service chosen |
| the three channel CTAs in `GrowthChannels` | `LeadForm`, with that service chosen |
| "Explore Salon Software" / "Explore Gym Software" | `ComingSoon` |
| "Talk to Us" inside a coming-soon dialog | `LeadForm` |
| "Follow this project" in Case Studies | `LeadForm`, with that product chosen |
| every "Apply" / "Send Your Resume" in Careers | `ApplicationForm` |

`open()` takes an optional payload: the role to pre-select in the application
form, or the service to pre-select in the enquiry form. Each service names its
option in `interest` in `site.ts`, typed against `leadForm.interests`, so a name
the form does not offer fails the build. The visitor can still change it.

`Modal` is the shared shell — `aria-modal`, Escape, backdrop click, a Tab focus
trap and focus restored to the trigger, lifted from the drawer logic already in
`Header.tsx`. **Neither XING product has shipped**, so `ComingSoon` deliberately
lists no features; keep it that way until they do.

`LeadForm` validates in the browser (values survive a failed submit — it never
reloads) and posts to `app/api/lead/route.ts`, which re-validates and emails.
**That route is the one place to wire an email service or CRM** — no other file
changes. Phone validation accepts the formats Indian users actually type
(`9876543210`, `+91 98765 43210`, `098765 43210`); email is optional and only
checked when non-empty. The success state says the request was *received* — do
not upgrade that wording to a booking confirmation unless real scheduling exists.

### Job applications

`ApplicationForm` mirrors `LeadForm` field-for-field, but posts
**`multipart/form-data`** to `app/api/careers/route.ts` because of the resume.
That route re-validates everything, caps the upload at 5 MB, and mails it to the
same `TRIAL_RECEIVER_EMAIL` inbox with the file as a real attachment and a
distinct subject (`New application — <name> (<role>)`).

Validation rules live in `lib/validate.ts` and are imported by the browser *and*
both API routes, so the two copies can never drift.

⚠️ **`.env.local` is configured, so submitting this form really sends mail.**
Use `resumeProblem`-failing fixtures if you want to exercise the form without
delivering to the live inbox.

### Mail configuration and spam protection

Both routes need `EMAIL_USER`, `EMAIL_APP_PASSWORD` and `TRIAL_RECEIVER_EMAIL`
(`.env.local` locally, the hosting panel in production). If any is missing the
route answers **503**; if Gmail rejects the send it answers **502**. Either way
the visitor sees the form's error message — the site never tells a visitor
their request went through when no email was sent.

**The notification email is the only record of a submission.** Server logs are
not lead storage: the routes never log a name, business, phone, email, role,
message or anything about a resume. A missing config logs only the *names* of
the missing variables and a timestamp; a failed send logs only the SMTP error
codes (`code`, `responseCode`, `command`) and a timestamp. A submission that
fails is not kept anywhere — the visitor is asked to retry or call.

`lib/spam.ts` rate-limits each route (5 per IP per 10 min, 20 per route per
hour — answered with 429) and both forms carry a hidden honeypot field
(`components/ui/Honeypot.tsx`). A filled honeypot gets a silent success, no
email, and a log line holding only the event and a timestamp. The counters are
in memory: they reset on restart and are per process.

## Deployment

`npm run build`, then `npm start`. The start script is plain `next start`, so
it listens on the `PORT` the host provides (3000 when unset). `SITE_URL` in
`src/content/site.ts` drives canonical/Open Graph URLs, JSON-LD,
`/robots.txt` and `/sitemap.xml`.

### Open roles

Everything in the Careers section is driven by `careers.roles` in `site.ts`.
Add or remove an entry and the rows update; empty the array entirely and the
section automatically falls back to a "no open roles — send us your resume"
card. No component edit is needed either way.

## The three supplied `.svg` files are not vectors

`kryptonix_logo.svg`, `kryptonix_seo_girl_cutout footer.svg` and
`kryptonix_services_section.svg` (in the repo root) are each a **PNG wrapped in
an `<svg><image href="data:...">`** element. They are not scalable, so they are
not referenced directly — `next/image` will not optimise an SVG without
`dangerouslyAllowSVG`, and even then it would ship a ~2 MB base64 blob. Each was
base64-decoded and cropped to its alpha bounding box:

| Source | Extracted to | Size |
|---|---|---|
| `kryptonix_logo.svg` | `public/assets/kryptonix-logo.png` | 1950 × 631 (3.09:1) |
| `kryptonix_seo_girl_cutout footer.svg` | `public/assets/cta-person.png` | 1235 × 1153 |
| `kryptonix_services_section.svg` | not shipped — design reference only | 1536 × 1024 |

The logo carries the mark, the KRYPTONIX wordmark **and** the strapline, so
`Logo.tsx` sets no type of its own. It is sized by height with `width: auto` off
the intrinsic ratio: never set both dimensions, never `object-fit: cover`, and
never wrap it in a fixed-height box with `overflow: hidden`.

`cta-person.png` is a genuine cut-out (43% transparent). It replaced a crop of
`kryptonix-people.png` that rendered at well under 1× and looked blurry. It
needs **no `clip-path` and no `filter`** — anything applied there only softens
it again.

Every supplied reference PNG is treated the same way: **the artwork is the only
raster.** Headings, service titles, blurbs, checklists and buttons are all live
HTML, so nothing is a screenshot of a design and nothing is lost to search or a
screen reader.

## Working with the supplied imagery

All six photographic/product assets come from `C:\KYPTO\` and are used
**as-is** — nothing is regenerated, recoloured or replaced. Two things are
worth knowing before editing them:

1. **The people photos are opaque rectangles, not cut-outs.** Each has a flat
   background baked in, and the card behind it is painted the *same* colour so
   the photo reads as a cut-out. These pairs must stay in sync:

   | Asset | Baked background | Token |
   |---|---|---|
   | `hero-orbit.png` | `#F7F2FC` | `--asset-hero` |
   | `seo-specialist.png` | `#F5F0FA` | `--asset-seo` |
   | `ads-specialist.png` | `#F5F1FA` | `--asset-ads` |

   Change a card background without changing its token and a grey rectangle
   appears around the photo. (The dashboards are exempt: they are cropped tight
   and framed in CSS, as panels on the section's own ground.)

2. **Several assets carry edge artifacts** from the wider compositions they were
   cropped out of. These are removed with `clip-path` at render time rather
   than by editing the originals — see the comments in
   `GrowthChannels.module.css`.

### Sprite sheets

Two source sheets are cropped with CSS at render time by
`components/ui/SpriteImage.tsx` — no derivative image files are produced, and
each sheet is downloaded once and shared by all of its crops. Crop boxes live
in `src/content/site.ts`:

| Sheet | Crops | Used by |
|---|---|---|
| `product-dashboards.png` 1536×1024 | `productCrops.salon` / `.gym` | the two software products |
| the same file | `productCrops.salonLists` / `.gymLists` | the two project cards in Our Work |
| `kryptonix-people.png` 1536×1024 | `peopleCrops.team` | the results panel under Our Process |

The product crops are tight to each dashboard panel and deliberately exclude
the dark nav rail — in the source sheet the salon chair and the gym dumbbell
overlap that rail, so including it drags a slice of each prop in. They also stop
short of the sheet's coloured background, which would show as a thin pink or
purple line along the edge. The rounded corners and shadow that frame the panel
come from `.shot` in
`SoftwareSolutions.module.css`, not from the artwork. Its 22px corner is
deliberately rounder than the drawn one, to hide a sliver of the rail in the gym
crop.

Our Work shows only the lists from the same dashboards: recent appointments and
recent members. Neither product has launched, so a revenue chart beside "real
projects" could be taken for a client's result. Every use of the sheet passes
`PRODUCT_SHEET.sizes`; with a different value the browser would fetch the file a
second time.

### The services photographs

Two real photographs, one of a salon and one of a gym, sit above the six service
cards. They replaced a composite banner. Where they come from, their licence and
how to swap them is in [`docs/image-sources.md`](docs/image-sources.md).

- One file per picture for every screen size. `next/image` serves the width each
  screen needs, and nothing downloads until the section is near the screen.
- `focus` in `servicePhotos` is the `object-position` that keeps each subject in
  frame when the box changes shape: 360px tall on desktop, 16:10 on phones.
- **The people in them are not Kryptonix customers.** No caption or copy may
  suggest that they are.

The old banner files, `services-banner.png` and `services-banner-desktop.png`,
are no longer used on any page. They are kept because they were supplied.

### Image formats

`next.config.ts` serves **WebP only**. AVIF at the default quality came out 40%
smaller than WebP for the same artwork, and it showed on faces and small baked
text. Sharpness is worth the bytes on this page.

> When comparing image sharpness, `naturalWidth` is **not** the file's pixel
> width for an image with `srcset`/`sizes`. The browser reports the
> density-corrected layout size, so a 1226px file under a `3840w` descriptor
> reads back as 388px. Fetch the `/_next/image?...` URL and measure the bytes
> if you need the real number.

### Known asset limits

- The dashboards are 694px wide in the sheet, and that is all the detail there
  is. Shown up to 560px wide on desktop so their labels can be read, they are
  sharp on a normal screen (1.25x) and a little soft on a retina one (0.62x). On
  a DPR-3 phone they sit at ~0.66x. Only a wider dashboard export fixes either.
- The hero composite sits at 0.93–0.98x on retina — marginal, and left as-is by
  instruction. Its orbit labels are raster text, which is where that shows.
- The salon chair / plant and gym kettlebell / dumbbell are not in the card
  artwork. In the high-resolution sheet they sit against a *photographic* salon
  and gym interior that cannot blend into a flat card ground. Transparent
  cut-outs of those two props could be layered back in.
- `FOOTER 1 (1).png` is still unusable — as supplied it is fully opaque over a
  dark `#22201A` ground. It is also no longer needed: the final CTA now uses
  `cta-person.png`, extracted from the supplied cut-out SVG.

## Mobile

The phone layout is authored, not a scaled desktop.

- **Hero** — below 560px the orbit is **absolutely positioned beside the copy**,
  not stacked under it, which is what gets the whole hero into the first
  viewport (orbit top: 94px, down from 514px). The artwork is **62% wide, bled
  one gutter past the right edge**, and the copy is capped at `max-width: 53%`
  (headline) / `50%` (lead). The copy sits *over* the artwork's flat edge on
  purpose — that edge is exactly `--asset-hero`, so it reads as page background.
  Use `max-width`, never `padding-right`: these are shrink-to-fit flex items, and
  padding only widens the box while the text keeps its natural width. The two
  CTAs are **not** capped; they run the full width.

  **62% is a ceiling, not a preference — do not spend another pass trying to
  enlarge the orbit.** The six discs span 11%–89% of `hero-orbit.png`'s width, so
  for a box `w` bled `b` past the screen edge, keeping the last disc on screen
  needs `b ≤ 0.11w` and clearing the copy needs `0.89w − b ≤ 390 − (copy right +
  8)`. Adding them caps the *visible ring* at **0.78w ≤ 187px on a 390 screen**,
  whatever the box does — and the ring is square, so that caps its height too.
  The shipped 62%/one-gutter sits on that line at 189×193, with only the
  decorative squiggle past 90% falling off screen.

  Cropping the artwork's flat margins into a phone-only asset was tried and
  **reverted**: it appeared to give a 211×211 ring, but every extra pixel came
  from slicing the "Ads" and "Automation" discs at the viewport edge. The only
  real levers left are a narrower copy column (which wraps "Scale Smarter." onto
  a fourth line below 53%) or different artwork. For the record, the supplied
  mockup `../hero section in mobile view.png` has a **184×260 orbit — ring ratio
  0.71**, i.e. a taller re-arrangement of the same six nodes that does not exist
  in this asset; its type and its 34px-tall buttons are also smaller than the
  shipped, tappable ones, which is what buys it the extra room.
- **Services** — one column: heading, two photographs, six cards. Nothing is
  hidden behind a tap except each card's extra details, under "Also included".
- **Process** — the four steps read straight down, joined by a thin line.
- **Drawer** — on the home page the menu is a sheet hung under the floating bar;
  on the legal pages it is still a full-height drawer. The closed panel lives
  inside `.panelClip`, a fixed viewport-sized frame with `overflow: clip`. Without it the panel's resting
  position inflates `documentElement.scrollWidth` by ~340px even while hidden.
  `clip` rather than `hidden`: `hidden` would create a scroll container and
  break the sticky header.

  **The scrim and `.panelClip` are siblings of `<header>`, never children of
  it.** On the legal pages, past 24px of scroll, the bar gains `.solid`, which
  sets `backdrop-filter` — and a filtered element becomes the containing block for
  its `position: fixed` descendants. Nested inside, the whole drawer was being
  laid out inside the 72px bar and clipped out of existence, so the burger
  worked at the top of the page and did nothing anywhere below it. Anything
  fixed that must survive scrolling belongs outside that element. The z-index
  tiers that follow from this are `.scrim: 90` < `.panelClip: 95` <
  `.header: 100` — the drawer clears every section (none exceeds 3) while the
  bar stays above it so the X remains clickable.

  The scroll lock swaps the scrollbar for an equal `padding-right`, so opening
  the menu cannot shift the page sideways, and a `(min-width: 1025px)` listener
  closes the drawer if the viewport crosses to desktop while it is open —
  otherwise the lock would outlive the panel that owns it.

  Closing the menu or a dialog hands focus back with
  `focus({ preventScroll: true })`. The bar is sticky and `html` sets
  `scroll-padding-top`, so a plain `focus()` on a header button made the browser
  scroll the page up by about 440px.

Checked in Chromium at 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366,
1440, 1536 and 1920px wide, on this page and both legal pages:
`scrollWidth - clientWidth === 0` at every one, measured **with `overflow-x` on
`html` and `body` switched off**, so that backstop is not what is holding the
number down. No console errors at 390 or 1440. What *looks* like overflow in a DOM
sweep (the closed drawer, the hero orbit, the dashboard screenshots, the team
picture) all sits inside a clipping parent. Firefox and Safari have not been
checked.

The drawer is checked at 390×844: opened from the top, the middle and the bottom
of the page, and closed by Escape, by tapping outside, by the X and by a nav link
(which then scrolls to its section). Each time the page can scroll again and has
not moved. "Also included" is checked by click, by tap and from the keyboard.

## Editing content

All copy is in `src/content/site.ts`, apart from the business statistics.

The statistics are in `src/content/stats.ts`, and only there. A figure with a
`hold` line has not been confirmed by the business yet. It shows in `npm run dev`,
but `npm run build` leaves it out of the page and names it in the build log. On
31 December 2026 that applies to **7+ Businesses Empowered, 10K+ Leads Generated
and 98% Client Retention**, so a live build shows only the other two. To publish a
figure, correct it if needed and delete its `hold` line. No figure on the page has
been independently verified.

To check the design of a production build with every figure in it, set
`SHOW_HELD_STATS=1` while building. Never set it on the host.

The Bengaluru office is `office` in `site.ts`. The home page footer, its Get
Directions link and the address in the JSON-LD all read it from there. The
Hyderabad address in the footer's Contact column is separate: `brand.address` in
the same file.

`brand.email` is `support@kryptonix.digital`, and the JSON-LD in `layout.tsx`
reads it from there.
