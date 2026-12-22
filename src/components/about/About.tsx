import * as React from "react";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { AboutMissionSection } from "@/components/about/AboutMissionSection";
import { AboutCollaborationSection } from "@/components/about/AboutCollaborationSection";
import { AboutValuesSection } from "@/components/about/AboutValuesSection";
import { AboutCapabilitiesSection } from "@/components/about/AboutCapabilitiesSection";
import { AboutLeadersSection } from "@/components/about/AboutLeadersSection";
import { AboutTeamsSection } from "@/components/about/AboutTeamsSection";
import { AboutProcessReelSection } from "@/components/about/AboutProcessReelSection";
import { GlobalOfficesRowsSection } from "@/components/shared/GlobalOfficesRowsSection";
import { AboutCtaSection } from "@/components/about/AboutCtaSection";

/**
 * Modular `/about` page composition uniting BLACKROCK TECH and BioClinPharm
 * narrative, capabilities, teams, clinical delivery reel, global hubs, and CTA.
 */
export function About() {
  return (
    <main>
      <AboutHeroSection />
      <AboutMissionSection />
      <AboutCollaborationSection />
      <AboutValuesSection />
      <AboutCapabilitiesSection />
      <AboutLeadersSection />
      <AboutTeamsSection />
      <AboutProcessReelSection />
      <GlobalOfficesRowsSection />
      <AboutCtaSection />
    </main>
  );
}
