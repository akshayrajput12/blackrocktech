"use client";

import * as React from "react";
import { FINAL_CTA_DATA } from "@/data/home";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="bg-lime text-on-lime py-section">
      <PageContainer className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
        <div className="flex flex-col gap-4 max-w-3xl">
          <RevealUp y={12}>
            <span className="font-label text-label-sm text-on-lime">
              {FINAL_CTA_DATA.eyebrow}
            </span>
          </RevealUp>
          <ScrollWordReveal
            as="h2"
            text={FINAL_CTA_DATA.headline}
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
                href={FINAL_CTA_DATA.ctaHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(FINAL_CTA_DATA.ctaHref);
                }}
              >
                <span>{FINAL_CTA_DATA.ctaLabel}</span>
                <NorthEastArrow />
              </a>
            </Button>
          </MagneticWrap>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
