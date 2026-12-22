"use client";

import * as React from "react";
import { CONTACT_PAGE_DATA } from "@/data/contact";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/**
 * Global offices grid across India and the United States plus careers banner.
 */
export function ContactOfficesSection() {
  const { offices, careersBanner } = CONTACT_PAGE_DATA;

  return (
    <section id="offices" className="bg-surface py-section border-b border-outline">
      <PageContainer>
        <div className="flex flex-col gap-4 pb-12">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offices.items.map((office, idx) => (
            <RevealUp
              key={`${office.city}-${office.number}`}
              delay={idx * 0.06}
              y={20}
              className="flex"
            >
              <article className="group relative w-full overflow-hidden rounded-lg bg-surface-alt border border-outline p-6 flex flex-col justify-between gap-6 transition-[border-color,box-shadow] duration-state-change ease-state-change hover:border-primary/40 hover:shadow-md">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                />

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="limeCompact">{office.region}</Badge>
                    <span className="font-label text-label-sm text-muted tabular-nums">
                      {office.number}
                    </span>
                  </div>

                  <h3 className="font-title text-title-lg text-on-surface">
                    {office.city}
                  </h3>

                  <p className="font-body text-body-md text-secondary-text text-pretty">
                    {office.address}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline">
                  <span className="font-label text-label-md text-on-surface tabular-nums">
                    {office.phone}
                  </span>
                </div>
              </article>
            </RevealUp>
          ))}
        </div>

        {/* Careers Banner */}
        <RevealUp delay={0.12} y={20}>
          <div className="mt-10 rounded-lg bg-forest text-on-forest p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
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
