"use client";

import * as React from "react";
import { CONTACT_PAGE_DATA } from "@/data/contact";
import { InteractiveOfficesMap } from "@/components/shared/InteractiveOfficesMap";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Button } from "@/components/ui/button";

/**
 * Global offices section (USA first) with interactive office selector tabs/cards,
 * lazy Google Map embed, "Get directions" per office, and careers banner.
 */
export function ContactOfficesSection() {
  const { offices, careersBanner } = CONTACT_PAGE_DATA;

  return (
    <section id="offices" className="bg-surface py-section border-b border-outline">
      <PageContainer>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
          <div className="flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-on-surface">
                {offices.eyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={24}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {offices.heading}
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.08} y={14}>
            <p className="font-body text-body-md text-secondary-text max-w-md text-pretty">
              {offices.description}
            </p>
          </RevealUp>
        </div>

        <RevealUp delay={0.1} y={18}>
          <InteractiveOfficesMap offices={offices.items} />
        </RevealUp>

        {/* Careers Banner */}
        <RevealUp delay={0.12} y={20}>
          <div className="mt-12 rounded-lg bg-forest text-on-forest p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-md text-lime">
                {careersBanner.eyebrow}
              </span>
              <h3 className="font-display text-headline-lg-mobile md:text-headline-md text-on-forest text-balance">
                {careersBanner.heading}
              </h3>
              <p className="font-body text-body-md text-on-forest opacity-85 text-pretty">
                {careersBanner.description}
              </p>
            </div>

            <MagneticWrap>
              <Button
                asChild
                variant="lime"
                size="lg"
                className="shrink-0 group/btn"
              >
                <a href={`mailto:${careersBanner.email}`}>
                  <span>{careersBanner.email}</span>
                  <NorthEastArrow />
                </a>
              </Button>
            </MagneticWrap>
          </div>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
