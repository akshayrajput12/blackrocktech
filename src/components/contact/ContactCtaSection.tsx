"use client";

import * as React from "react";
import { CONTACT_PAGE_DATA } from "@/data/contact";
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
 * High-contrast lime CTA band scrolling smoothly back to the enquiry form.
 */
export function ContactCtaSection() {
  const { scrollTo } = useSmoothScroll();
  const { finalCta } = CONTACT_PAGE_DATA;

  return (
    <section className="bg-lime text-on-lime py-section">
      <PageContainer className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
        <div className="flex flex-col gap-4 max-w-3xl">
          <RevealUp y={12}>
            <span className="font-label text-label-sm text-on-lime">
              {finalCta.collaboration}
            </span>
          </RevealUp>
          <ScrollWordReveal
            as="h2"
            text={finalCta.heading}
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
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact-form");
                }}
              >
                <span>{finalCta.buttonLabel}</span>
                <NorthEastArrow />
              </a>
            </Button>
          </MagneticWrap>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
