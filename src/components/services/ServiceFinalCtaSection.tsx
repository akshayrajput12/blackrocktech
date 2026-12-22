"use client";

import * as React from "react";
import { SERVICES_PAGE_DATA } from "@/data/services";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Button } from "@/components/ui/button";

export function ServiceFinalCtaSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="cta" className="bg-lime text-on-lime py-section">
      <PageContainer>
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <RevealUp y={12}>
              <span className="font-label text-label-sm text-on-lime">
                {SERVICES_PAGE_DATA.ctaCollaboration}
              </span>
            </RevealUp>
            <ScrollWordReveal
              as="h2"
              text={SERVICES_PAGE_DATA.ctaHeadline}
              className="font-display text-display-lg-mobile lg:text-display-lg text-on-lime text-balance"
            />
          </div>

          <MagneticWrap>
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => scrollTo("#enquiry")}
              data-cursor="Enquire"
              className="group/btn shrink-0"
            >
              <span>{SERVICES_PAGE_DATA.ctaButtonLabel}</span>
              <NorthEastArrow />
            </Button>
          </MagneticWrap>
        </div>
      </PageContainer>
    </section>
  );
}
