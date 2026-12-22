"use client";

import * as React from "react";
import { ServicesHeroSection } from "@/components/services/ServicesHeroSection";
import { ServicesLifecycleSection } from "@/components/services/ServicesLifecycleSection";
import { ServicesListSection } from "@/components/services/ServicesListSection";
import { ServicesCapabilitiesSection } from "@/components/services/ServicesCapabilitiesSection";
import { ServicesProcessSection } from "@/components/services/ServicesProcessSection";
import { ServiceEnquirySection } from "@/components/services/ServiceEnquirySection";
import { ServiceFinalCtaSection } from "@/components/services/ServiceFinalCtaSection";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";

/**
 * Modular `/services` page composition combining hero, clinical lifecycle,
 * interactive 7-service accordion, capabilities, process steps, enquiry, and CTA.
 */
export function Services() {
  const [selectedService, setSelectedService] = React.useState(
    "Full-Stack Software Development"
  );
  const { scrollTo } = useSmoothScroll();

  const handleEnquireService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollTo("#enquiry");
  };

  return (
    <main>
      <ServicesHeroSection />
      <ServicesLifecycleSection />
      <ServicesListSection onEnquireService={handleEnquireService} />
      <ServicesCapabilitiesSection />
      <ServicesProcessSection />
      <ServiceEnquirySection
        selectedService={selectedService}
        onSelectService={setSelectedService}
      />
      <ServiceFinalCtaSection />
    </main>
  );
}
