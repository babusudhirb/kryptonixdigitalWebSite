/**
 * Single source of truth for every string, link and data row on the homepage.
 * Keeping copy out of the components makes the marketing content editable
 * without touching layout, and keeps the section files readable.
 */

/**
 * Production origin, no trailing slash. Drives metadataBase (canonical and
 * Open Graph URLs), the JSON-LD `url`, robots.txt and sitemap.xml.
 */
export const SITE_URL = "https://kryptonix.digital";

export const brand = {
  name: "KRYPTONIX",
  tagline: "Digital & AI Solutions",
  positioning:
    "A complete business growth partner — we build the technology, bring the traffic, automate the work and help businesses grow.",
  phone: "+91 7004708826",
  phoneHref: "tel:+917004708826",
  email: "support@kryptonix.digital",
  emailHref: "mailto:support@kryptonix.digital",
  /** Rendered one line per entry inside the footer's <address>. */
  address: [
    "Anusha Villa, flat number G1.",
    "P. number 82 83 P, SP Colony,",
    "Moti Nagar, Hyderabad,",
    "Telangana 500018",
  ],
} as const;

/**
 * The Bengaluru office. The home page's footer and the JSON-LD in layout.tsx
 * both read it from here, so the two can never disagree.
 */
export const office = {
  name: "Kryptonix Digital & AI Solutions",
  street:
    "4th Floor, VV Arcade, 1st Cross Road, Above Kanti Sweets, B Block, AECS Layout, Brookefield",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560037",
  country: { name: "India", code: "IN" },
  /** A Maps search, because the project has no Google Business Profile link. */
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Kryptonix+Digital+AI+Solutions+VV+Arcade+1st+Cross+Road+Above+Kanti+Sweets+AECS+Layout+Brookefield+Bengaluru+560037",
} as const;

/**
 * Primary conversion, reused in the header, hero and CTA banner. There is no
 * href: every instance opens the strategy-call form via the dialog provider.
 */
export const primaryCta = { label: "Book a Strategy Call" } as const;

/**
 * One-page site. "About Us" points at the process/results band, which is the
 * closest thing to a story section; everything else resolves to a real id.
 * Careers lives in the footer only, to keep the header at six items.
 */
export const nav = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "About Us", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * The home page calls two of those anchors by plainer names, in its header and
 * its footer. Only the label differs: hrefs and section ids are the same
 * everywhere, and /privacy and /terms keep the original wording.
 */
const LANDING_LABELS: Record<string, string> = {
  "Case Studies": "Our Work",
  "About Us": "Our Process",
};

export const landingLabel = (label: string) => LANDING_LABELS[label] ?? label;

export const hero = {
  badge: "Digital Growth + Software Solutions",
  headline: ["Build Better.", "Grow Faster.", "Scale Smarter."],
  lead: "We build powerful software, drive targeted traffic, automate operations and create growth systems that help businesses increase customers and revenue.",
  secondaryCta: { label: "Explore Our Solutions", href: "#solutions" },
  proof: ["Smart Software", "Growth Focused", "Results Driven"],
  imageAlt:
    "Kryptonix growth system: a consultant with a laptop surrounded by an orbit of SEO, Ads, Website, Software, Automation and Growth services",
} as const;

export const servicesHead = {
  label: "Our services",
  headline: "How we help salons and gyms grow",
  lead: "From online bookings to customer follow-ups, we build the software and marketing systems that help your business run smoothly.",
} as const;

/**
 * The two photographs above the service cards. Real photography under the
 * Shopify (Burst) licence: source, credit and terms are in
 * docs/image-sources.md. The people shown are not Kryptonix customers, so no
 * copy may suggest that they are.
 *
 * `focus` is the object-position that keeps the subject in frame when the box
 * is narrower or shorter than the 1600 x 966 file.
 */
export const servicePhotos = [
  {
    src: "/assets/services/salon-professional.webp",
    alt: "A stylist blow-drying a client's hair beside a bright salon window",
    caption: "For salons",
    focus: "18% 60%",
  },
  {
    src: "/assets/services/gym-professional.webp",
    alt: "A gym member in boxing gloves smiling during a pad session with her trainer",
    caption: "For gyms",
    focus: "64% 40%",
  },
] as const;

export const SERVICE_PHOTO_SIZE = { w: 1600, h: 966 } as const;

/**
 * Six cards: 3 x 2, then 2 x 3, then a single column. `points` is always three
 * items so the cards line up; everything else a customer may want to know lives
 * in `more`, behind the card's "Also included" disclosure.
 *
 * `interest` is the option this service pre-selects in the enquiry form. It is
 * typed against `leadForm.interests`, so a typo fails the build.
 *
 * `tone` picks the pastel the card shows on hover; the colours themselves are in
 * Services.module.css.
 */
export const services: {
  num: string;
  title: string;
  body: string;
  points: [string, string, string];
  more: string[];
  cta: string;
  icon: "dashboard" | "globe" | "local" | "megaphone" | "phoneCall" | "growth";
  tone: "lavender" | "blush" | "sky" | "peach" | "mint" | "orchid";
  interest: LeadInterest;
}[] = [
  {
    num: "01",
    title: "Management Software",
    body: "Manage appointments, staff, billing and inventory from one place.",
    points: [
      "Appointment scheduling",
      "Staff and payroll management",
      "Inventory and customer records",
    ],
    more: [
      "Built to your exact workflow",
      "Client history and stock tracking",
      "Ongoing support included",
    ],
    cta: "Explore software",
    icon: "dashboard",
    tone: "lavender",
    interest: "Software Development",
  },
  {
    num: "02",
    title: "Website & Online Booking",
    body: "Give customers a simple way to discover your business and book appointments online.",
    points: ["Mobile-friendly website", "Online booking integration", "Search-friendly structure"],
    more: ["Fast load times", "Pages planned around bookings and memberships"],
    cta: "Explore websites",
    icon: "globe",
    tone: "blush",
    interest: "Web Development",
  },
  {
    num: "03",
    title: "Local SEO",
    body: "Help nearby customers find your salon or gym when they search online.",
    points: ["Google Business Profile", "Local search optimisation", "Performance reporting"],
    more: ["Local keyword targeting", "Verified backlink building", "Monthly ranking reports"],
    cta: "Explore local SEO",
    icon: "local",
    tone: "sky",
    interest: "SEO",
  },
  {
    num: "04",
    title: "Google & Meta Ads",
    body: "Reach potential customers through targeted advertising built around enquiries and bookings.",
    points: ["Campaign management", "Lead and call tracking", "Transparent reporting"],
    more: [
      "Planned around calls and bookings, not just clicks",
      "Call tracking on every campaign",
      "Managed to bring down your cost per lead",
    ],
    cta: "Explore advertising",
    icon: "megaphone",
    tone: "peach",
    interest: "Google Ads",
  },
  {
    num: "05",
    title: "Appointment Automation",
    body: "Follow up on missed calls and keep customers informed about their appointments.",
    points: ["Missed-call follow-ups", "Appointment reminders", "WhatsApp and SMS workflows"],
    more: ["Automatic text-back when you miss a call", "Lead routing to your team"],
    cta: "Explore automation",
    icon: "phoneCall",
    tone: "mint",
    interest: "AI & Automation",
  },
  {
    num: "06",
    title: "Growth Consulting",
    body: "Make business decisions using your customer, staffing and sales information.",
    points: ["Pricing and offers", "Staffing recommendations", "Monthly business reviews"],
    more: ["Advice based on your own numbers", "Monthly growth reporting", "A partner, not a vendor"],
    cta: "Explore consulting",
    icon: "growth",
    tone: "orchid",
    interest: "Business Growth",
  },
];

export const solutionsHead = {
  headline: "One business. One system. Complete control.",
  lead: "Software built to simplify operations, delight customers and accelerate growth.",
} as const;

export const products = [
  {
    id: "salon-software",
    crop: "salon" as const,
    title: "Salon Growth Management Software",
    body: "Manage appointments, staff, customers, inventory, payroll and billing in one place.",
    features: [
      "Appointments and scheduling",
      "Staff and payroll management",
      "Inventory and product control",
      "Billing and invoicing",
      "Customer loyalty programme",
      "Business analytics",
    ],
    cta: "Explore Salon Software",
    /** Opens the Salon "coming soon" dialog — see DialogProvider. */
    dialog: "salon" as const,
    imageAlt:
      "Kryptonix salon growth management software dashboard showing revenue overview, recent appointments and top services",
  },
  {
    id: "gym-software",
    crop: "gym" as const,
    title: "Gym Management Software",
    body: "Manage members, trainers, workouts, attendance and payments in one system.",
    features: [
      "Member management",
      "Workouts and plans",
      "Attendance tracking",
      "Payroll management",
      "Inventory control",
      "Reports and analytics",
    ],
    cta: "Explore Gym Software",
    dialog: "gym" as const,
    imageAlt:
      "Kryptonix gym management software dashboard showing membership growth, member plans and popular workouts",
  },
];

export const seo = {
  headline: "SEO that brings you customers",
  lead: "We use proven SEO strategies to increase your visibility and drive organic traffic.",
  pillars: [
    {
      title: "On-page SEO",
      body: "Optimise your website for search engines and users.",
      icon: "onpage" as const,
    },
    {
      title: "Off-page SEO",
      body: "Build authority with quality backlinks and mentions.",
      icon: "offpage" as const,
    },
    {
      title: "Local SEO",
      body: "Rank in your local area and drive footfall and calls.",
      icon: "local" as const,
    },
    {
      title: "SEO analytics",
      body: "Track performance and improve what matters.",
      icon: "analytics" as const,
    },
  ],
  cta: "Grow My Visibility",
  interest: "SEO" satisfies LeadInterest,
  imageAlt:
    "Kryptonix SEO specialist holding a magnifying glass, representing search visibility and organic discovery",
};

export const ads = {
  headline: "Ads that deliver results",
  lead: "Targeted campaigns that bring quality leads, lower cost per lead and higher returns.",
  journey: [
    { label: "Ad spend", icon: "spend" as const },
    { label: "Clicks", icon: "clicks" as const },
    { label: "Leads", icon: "leads" as const },
    { label: "Bookings", icon: "bookings" as const },
    { label: "Revenue", icon: "revenue" as const },
  ],
  /**
   * Directional outcomes rather than invented figures — these say what every
   * campaign is optimised toward without claiming unverified numbers.
   */
  optimiseTitle: "What every campaign is optimised for",
  optimise: [
    "Controlled ad spend",
    "More leads generated",
    "Lower cost per lead",
    "Higher conversions",
  ],
  cta: "Launch Ads That Convert",
  interest: "Google Ads" satisfies LeadInterest,
  imageAlt:
    "Kryptonix paid ads specialist reviewing campaign performance on a phone",
};

export const automation = {
  headline: "Automation that saves you time",
  lead: "We use AI and automation to handle repetitive tasks, improve response times and free your team to focus on growth.",
  flow: [
    { label: "Lead comes in", icon: "lead" as const },
    { label: "AI qualifies lead", icon: "qualify" as const },
    { label: "Instant follow-up", icon: "followup" as const },
    { label: "Appointment booked", icon: "booked" as const },
    { label: "CRM updated", icon: "crm" as const },
  ],
  outcomes: ["Faster response times", "No missed leads", "More time for growth"],
  cta: "Automate My Business",
  interest: "AI & Automation" satisfies LeadInterest,
};

export const process = {
  headline: "Our process: from strategy to growth",
  lead: "Four simple steps, so you always know what happens next.",
  steps: [
    {
      num: "1",
      title: "Discover",
      body: "We understand your business, audience and goals.",
    },
    {
      num: "2",
      title: "Plan",
      body: "We create a data-driven strategy tailored to your business.",
    },
    {
      num: "3",
      title: "Build and launch",
      body: "We build, implement and launch everything you need.",
    },
    {
      num: "4",
      title: "Optimise",
      body: "We measure, analyse and optimise to keep you growing.",
    },
  ],
  imageAlt:
    "The Kryptonix team planning a client growth strategy together around a laptop",
};

export const results = {
  headline: "We focus on what matters: your growth",
  items: ["More traffic", "More leads", "More customers", "More revenue"],
};

export const finalCta = {
  headline: "Let's grow your business together.",
  lead: "Tell us about your salon or gym and we'll help you identify the right next step.",
  imageAlt: "Kryptonix growth strategist pointing towards the strategy call booking button",
};

/** Home-page footer blurb: `brand.positioning`, set as two short sentences. */
export const landingBlurb =
  "A complete business growth partner. We build the technology, bring the traffic, automate the work and help businesses grow.";

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "#top" },
      { label: "Services", href: "#services" },
      { label: "Solutions", href: "#solutions" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "About Us", href: "#process" },
      { label: "Careers", href: "#careers" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Salon Software", href: "#salon-software" },
      { label: "Gym Software", href: "#gym-software" },
      { label: "Growth Solutions", href: "#results" },
      { label: "Automation", href: "#automation" },
      { label: "Analytics & Reporting", href: "#process" },
    ],
  },
] as const;

/**
 * Coming-soon dialogs behind the two "Explore … Software" buttons. Copy is
 * fixed by the brief — neither product ships yet, so nothing here may describe
 * a feature as available.
 */
export const comingSoon = {
  salon: {
    title: "XING Salon Software",
    tagline: "Everything you need to manage your salon, in one place.",
    body: "Manage your day-to-day operations with a smarter, simpler digital system built for modern salons.",
  },
  gym: {
    title: "XING Gym Software",
    tagline: "A smarter way to manage your gym.",
    body: "We're building a complete digital solution designed to make gym management easier and more efficient.",
  },
} as const;

export const comingSoonShared = {
  flag: "Coming soon",
  detail: (name: string) =>
    `We're currently putting the finishing touches on ${name}.`,
  ask: "Want early access?",
  askBody: "Contact us and we'll help you get started.",
  primary: "Talk to Us",
  secondary: "Close",
} as const;

/**
 * Work in progress, stated honestly. Nothing here may claim a finished result,
 * a client outcome or a completion percentage — both products are still being
 * built, and the section exists to say exactly that.
 */
export const caseStudies = {
  label: "Our work",
  headline: "What we're building right now",
  lead: "Real projects, real businesses. Results coming soon.",
  projects: [
    {
      id: "salon-platform",
      sector: "Salon",
      title: "Salon Growth & Management Platform",
      body: "Booking, payroll and inventory in one dashboard, replacing five separate tools.",
      status: "In active development",
      icon: "scissors" as const,
      interest: "Salon Software" satisfies LeadInterest,
      crop: "salonLists" as const,
      imageAlt:
        "Preview of the salon dashboard: recent appointments with their status, and the most booked services",
    },
    {
      id: "gym-platform",
      sector: "Gym",
      title: "Gym Operations & Growth Platform",
      body: "Memberships, scheduling and payroll, built for how gyms actually run.",
      status: "In active development",
      icon: "dumbbell" as const,
      interest: "Gym Software" satisfies LeadInterest,
      crop: "gymLists" as const,
      imageAlt:
        "Preview of the gym dashboard: recent members with their plans, and the most popular workouts",
    },
  ],
  link: "Follow this project",
} as const;

/**
 * Careers. `roles` drives the whole section: list any number of openings and
 * they render as rows with their own Apply button; leave it empty and the
 * section falls back to the open application card instead. Either way every
 * button opens the same application form.
 */
export const careers = {
  label: "Careers",
  headline: "Building something? Join us.",
  lead: "We're a small team building real software for real businesses, not chasing vanity metrics.",
  roles: [
    {
      id: "frontend",
      title: "Frontend Developer",
      blurb: "Help us build the salon and gym dashboards.",
      icon: "code" as const,
    },
    {
      id: "backend",
      title: "Backend Developer",
      blurb: "Build scalable APIs and integrations.",
      icon: "server" as const,
    },
    {
      id: "design",
      title: "UI/UX Designer",
      blurb: "Create beautiful, easy-to-use experiences.",
      icon: "brush" as const,
    },
  ],
  perks: [
    {
      icon: "rocket" as const,
      title: "Ship real products",
      body: "Work on software that makes a real impact.",
    },
    {
      icon: "users" as const,
      title: "Work directly with founders",
      body: "Small team, big opportunities.",
    },
    {
      icon: "chart" as const,
      title: "Room to grow with us",
      body: "Learn, contribute, and grow your career.",
    },
  ],
  apply: "Apply",
  openTitle: "Don't see a role that fits?",
  openBody: "We're always happy to hear from talented people. Send us your resume.",
  openCta: "Send Your Resume",
  emptyTitle: "No open roles right now",
  emptyBody:
    "We're not hiring for a specific position at the moment, but we always want to meet good people.",
} as const;

/** Job application form, opened from every Careers CTA. */
export const applicationForm = {
  title: "Apply to Kryptonix",
  lead: "Tell us who you are and what you'd like to work on. We read every application.",
  generalRole: "General application",
  /** Matches the server-side cap in src/app/api/careers/route.ts. */
  maxResumeMb: 5,
  accept: ".pdf,.doc,.docx",
  submit: "Submit Application",
  success: {
    title: "Thanks — we've received your application.",
    body: "We'll shortly connect with you.",
  },
} as const;

/** Strategy-call form. */
export const leadForm = {
  title: "Let's Talk About Your Growth.",
  lead: "Tell us a little about your business and what you want to improve. We'll get back to you with the right next step.",
  interests: [
    "Software Development",
    "SEO",
    "Google Ads",
    "AI & Automation",
    "Web Development",
    "Business Growth",
    "Salon Software",
    "Gym Software",
    "Something Else",
  ],
  submit: "Let's Talk",
  success: {
    title: "Thanks — we've received your request.",
    body: "We'll be in touch soon.",
  },
} as const;

/** One of the enquiry form's "What are you looking for?" options. */
export type LeadInterest = (typeof leadForm.interests)[number];

/**
 * Crop windows into `public/assets/kryptonix-people.png` (natural 1536 x 1024).
 * Derived from an alpha-occupancy scan of the supplied sheet — the sheet is
 * cropped with CSS at render time so no derivative image files are produced.
 */
export const PEOPLE_SHEET = { src: "/assets/kryptonix-people.png", w: 1536, h: 1024 } as const;

/**
 * Product dashboards, cropped out of the high-resolution supplied sheet.
 * Boxes are tight around each dashboard block (dark sidebar + white panel) so
 * no card background comes with them — the sheet's own ground is deeper
 * (#EAD7FD salon / #FED4EC gym) than the page's card colours, so any margin
 * would show as a rectangle. The panel is framed with CSS instead.
 */
export const PRODUCT_SHEET = {
  src: "/assets/product-dashboards.png",
  w: 1536,
  h: 1024,
  /** The sheet's own rendered width. Every crop asks for the same, so the
   *  browser downloads one file however many times the sheet is used. */
  sizes: "(max-width: 900px) 220vw, 1240px",
} as const;

export const productCrops = {
  // Panel only, starting right of the dark nav rail: in the sheet the salon
  // chair and the gym dumbbell both overlap that rail (they reach x~811), so
  // including it would drag a slice of each prop in with it.
  // Panel spans x 809-1504; salon y 11-519, gym y 565 to the sheet's bottom edge.
  // Stay inside that: one pixel more and the sheet's coloured background shows
  // as a thin pink or purple line along the edge.
  salon: { sx: 810, sy: 12, sw: 694, sh: 507 },
  gym: { sx: 810, sy: 566, sw: 694, sh: 457 },
  // Just the lists, for Our Work. Each starts in the gap above them and ends on
  // white, so no line of text is cut through. Keep the two the same size.
  salonLists: { sx: 810, sy: 316, sw: 694, sh: 152 },
  gymLists: { sx: 810, sy: 858, sw: 694, sh: 152 },
} as const;

export const peopleCrops = {
  team: { sx: 400, sy: 0, sw: 730, sh: 530 },
} as const;

/**
 * Final-CTA cut-out, extracted from the supplied
 * `kryptonix_seo_girl_cutout footer.svg` (a PNG wrapped in an <svg><image>)
 * and trimmed to its alpha bounding box. A real cut-out with a genuine alpha
 * channel, so unlike the sprite crop it replaced it needs no clip-path and
 * renders at full density.
 */
export const CTA_PERSON = { src: "/assets/cta-person.png", w: 1235, h: 1153 } as const;

/**
 * Logo, extracted the same way from `kryptonix_logo.svg` and trimmed to its
 * alpha bounding box so it can be sized by height with no phantom padding.
 * Already contains the wordmark and strapline — do not set them again in text.
 */
export const LOGO = { src: "/assets/kryptonix-logo.png", w: 1950, h: 631 } as const;
