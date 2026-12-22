"use client";

import * as React from "react";
import { CAREER_APPLY_DATA } from "@/data/career";
import type { CareerDepartment } from "@/types/about-career";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { GlobalOfficesRowsSection } from "@/components/shared/GlobalOfficesRowsSection";
import { CareerHeroSection } from "@/components/career/CareerHeroSection";
import { CareerPurposeSection } from "@/components/career/CareerPurposeSection";
import { CareerWhyJoinSection } from "@/components/career/CareerWhyJoinSection";
import { CareerLifeSection } from "@/components/career/CareerLifeSection";
import { CareerOpeningsSection } from "@/components/career/CareerOpeningsSection";
import { CareerProcessSection } from "@/components/career/CareerProcessSection";
import { CareerApplySection } from "@/components/career/CareerApplySection";
import { CareerCtaSection } from "@/components/career/CareerCtaSection";

/**
 * Composes all modular Careers page sections and coordinates department filter
 * and role application selection state.
 */
export function Career() {
  const { scrollTo } = useSmoothScroll();
  const [activeDepartment, setActiveDepartment] =
    React.useState<CareerDepartment>("All");
  const [selectedRole, setSelectedRole] = React.useState<string>(
    CAREER_APPLY_DATA.roleOptions[0] ?? "General application"
  );

  const handleApplyRole = React.useCallback(
    (roleValue: string) => {
      setSelectedRole(roleValue);
      scrollTo("#apply");
    },
    [scrollTo]
  );

  return (
    <>
      <CareerHeroSection />
      <CareerPurposeSection />
      <CareerWhyJoinSection />
      <CareerLifeSection />
      <CareerOpeningsSection
        activeDepartment={activeDepartment}
        onSelectDepartment={setActiveDepartment}
        onApplyRole={handleApplyRole}
      />
      <CareerProcessSection />
      <CareerApplySection
        selectedRole={selectedRole}
        onSelectRole={setSelectedRole}
      />
      <GlobalOfficesRowsSection />
      <CareerCtaSection />
    </>
  );
}

export default Career;
