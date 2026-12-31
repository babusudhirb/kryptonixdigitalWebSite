import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { MetricStrip } from "@/components/sections/MetricStrip";
import { Services } from "@/components/sections/Services";
import { SoftwareSolutions } from "@/components/sections/SoftwareSolutions";
import { GrowthChannels } from "@/components/sections/GrowthChannels";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { ProcessResults } from "@/components/sections/ProcessResults";
import { Careers } from "@/components/sections/Careers";
import { FinalCta } from "@/components/sections/FinalCta";
import { DialogProvider } from "@/components/ui/DialogProvider";
import landing from "@/components/landing/landing.module.css";
import { mulish } from "./landing-font";

/** The home page's look. See landing.module.css for what it covers and why. */
const theme = `${mulish.variable} ${landing.theme}`;

/**
 * Narrative order: Build → Attract → Convert → Automate → Grow.
 * Hero (what we do) → proof → services → software (runs the business) →
 * SEO / Ads / AI (get found, drive traffic, save time) → process → results → CTA.
 *
 * DialogProvider wraps the page so every CTA — header, hero, services, the two
 * software products and the closing band — can open the strategy form or a
 * coming-soon modal without prop-drilling through the section tree.
 *
 * The hero is approved artwork and must stay OUTSIDE the themed wrapper: inside
 * it, its fonts, colours and buttons would all change.
 */
export default function HomePage() {
  return (
    <DialogProvider className={theme}>
      <Header variant="landing" className={theme} />
      <main id="main">
        <Hero />
        <div className={theme}>
          <MetricStrip />
          <Services />
          <SoftwareSolutions />
          <GrowthChannels />
          {/* The nav calls this section "Our Work" and the next "Our Process". */}
          <CaseStudies />
          <ProcessResults />
          <Careers />
          <FinalCta />
        </div>
      </main>
      <Footer variant="landing" className={theme} />
    </DialogProvider>
  );
}
