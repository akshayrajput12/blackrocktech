import { HeroSection } from "@/components/home/HeroSection";
import { ServicesMarqueeSection } from "@/components/home/ServicesMarqueeSection";
import { AboutSection } from "@/components/home/AboutSection";
import { LabBannerSection } from "@/components/home/LabBannerSection";
import { HorizontalShowcaseSection } from "@/components/home/HorizontalShowcaseSection";
import { ServicesAccordionSection } from "@/components/home/ServicesAccordionSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PartnerBioClinPharmSection } from "@/components/home/PartnerBioClinPharmSection";
import { ClientsQuadrantSection } from "@/components/home/ClientsQuadrantSection";
import { LeadershipStripSection } from "@/components/home/LeadershipStripSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

/**
 * Composes all homepage sections in alternating Light <-> Dark sequence,
 * fed exclusively from TypeScript data files.
 */
export function Home() {
  return (
    <>
      <HeroSection />
      <ServicesMarqueeSection />
      <AboutSection />
      <LabBannerSection />
      <HorizontalShowcaseSection />
      <ServicesAccordionSection />
      <WhyChooseSection />
      <ProcessSection />
      <PartnerBioClinPharmSection />
      <ClientsQuadrantSection />
      <LeadershipStripSection />
      <ContactSection />
      <FinalCtaSection />
    </>
  );
}

export default Home;
