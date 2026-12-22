"use client";

import * as React from "react";
import { CAREER_CTA_DATA } from "@/data/career";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Button } from "@/components/ui/button";

/**
 * Final high-contrast lime CTA band scrolling smoothly to the application form.
 */
export function CareerCtaSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="bg-lime text-on-lime py-section">
      <PageContainer className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
        <div className="flex flex-col gap-4 max-w-3xl">
          <RevealUp y={12}>
            <span className="font-label text-label-sm text-on-lime">
              {CAREER_CTA_DATA.collaboration}
            </span>
          </RevealUp>
          <ScrollWordReveal
            as="h2"
            text={CAREER_CTA_DATA.headline}
            className="font-display text-display-lg-mobile lg:text-display-lg text-on-lime text-balance"
          />
        </div>

        <RevealUp delay={0.12} y={18}>
          <MagneticWrap>
            <Button
              asChild
              variant="primary"
              size="lg"
              className="shrink-0 group/btn"
            >
              <a
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#apply");
                }}
              >
                <span>{CAREER_CTA_DATA.buttonLabel}</span>
                <NorthEastArrow />
              </a>
            </Button>
          </MagneticWrap>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
