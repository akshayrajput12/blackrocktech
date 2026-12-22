"use client";

import * as React from "react";
import type { ServiceDetailItem } from "@/types/service";
import { ServiceDetailHeroSection } from "@/components/service-detail/ServiceDetailHeroSection";
import { ServiceDetailOverviewSection } from "@/components/service-detail/ServiceDetailOverviewSection";
import { ServiceDetailIncludedSection } from "@/components/service-detail/ServiceDetailIncludedSection";
import { ServiceDetailDeliverablesSection } from "@/components/service-detail/ServiceDetailDeliverablesSection";
import { ServiceDetailProcessSection } from "@/components/service-detail/ServiceDetailProcessSection";
import { ServiceDetailRelatedSection } from "@/components/service-detail/ServiceDetailRelatedSection";
import { ServiceEnquirySection } from "@/components/services/ServiceEnquirySection";
import { ServiceFinalCtaSection } from "@/components/services/ServiceFinalCtaSection";

interface ServiceDetailProps {
  service: ServiceDetailItem;
  relatedServices: ServiceDetailItem[];
}

export function ServiceDetail({
  service,
  relatedServices,
}: ServiceDetailProps) {
  const [selectedService, setSelectedService] = React.useState(service.title);

  return (
    <>
      <ServiceDetailHeroSection service={service} />
      <ServiceDetailOverviewSection service={service} />
      <ServiceDetailIncludedSection service={service} />
      <ServiceDetailDeliverablesSection service={service} />
      <ServiceDetailProcessSection />
      <ServiceDetailRelatedSection
        service={service}
        relatedServices={relatedServices}
      />
      <ServiceEnquirySection
        selectedService={selectedService}
        onSelectService={setSelectedService}
      />
      <ServiceFinalCtaSection />
    </>
  );
}
