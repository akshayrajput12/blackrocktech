import { HeroSection } from "@/components/home/HeroSection";
import { ServicesMarqueeSection } from "@/components/home/ServicesMarqueeSection";
import { AboutSection } from "@/components/home/AboutSection";
import { LabBannerSection } from "@/components/home/LabBannerSection";
import { HorizontalShowcaseSection } from "@/components/home/HorizontalShowcaseSection";
import { ServicesAccordionSection } from "@/components/home/ServicesAccordionSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PartnerBioClinPharmSection } from "@/components/home/PartnerBioClinPharmSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CareerSection } from "@/components/home/CareerSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

/**
 * Composes all homepage sections in exact Light <-> Dark alternating sequence.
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
      <TestimonialsSection />
      <CareerSection />
      <ContactSection />
      <FinalCtaSection />
    </>
  );
}

export default Home;
