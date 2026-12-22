"use client";

import * as React from "react";
import Image from "next/image";
import { CAREER_DATA } from "@/data/home";
import {
  ImageScaleReveal,
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Button } from "@/components/ui/button";

/**
 * Uncluttered careers showcase featuring open roles with lime hover sweeps
 * and a spacious studio portrait.
 */
export function CareerSection() {
  return (
    <section
      id="career"
      aria-labelledby="career-heading"
      className="bg-forest text-on-forest py-28 sm:py-36 lg:py-44 forest-grain border-y border-outline-dark"
    >
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="min-w-0 lg:col-span-7 flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <RevealUp y={12}>
                <span className="font-mono text-label-sm tracking-wider text-lime">
                  ## 08 — careers
                </span>
              </RevealUp>

              <RevealUp delay={0.05} y={24}>
                <h2
                  id="career-heading"
                  className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-forest text-balance"
                >
                  Build{" "}
                  <span className="font-serif italic font-normal text-lime">
                    with
                  </span>{" "}
                  us.
                </h2>
              </RevealUp>

              <RevealUp delay={0.1} y={18}>
                <p className="font-body text-body-lg text-on-forest/80 max-w-[44ch] text-pretty">
                  {CAREER_DATA.description}
                </p>
              </RevealUp>
            </div>

            {/* 4 Clean Open Role Rows with Left-to-Right Lime Sweep */}
            <RevealUp delay={0.12} y={20}>
              <div className="border-t border-b border-outline-dark divide-y divide-outline-dark">
                {CAREER_DATA.roles.map((role) => (
                  <div
                    key={role.title}
                    className="group/role relative overflow-hidden py-5 px-3 flex flex-wrap items-center justify-between gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-lime origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover/role:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="relative z-10 font-title text-title-md text-on-forest transition-[color,transform] duration-state-change group-hover/role:text-on-lime group-hover/role:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/role:translate-x-0">
                      {role.title}
                    </span>
                    <span className="relative z-10 font-label text-label-md text-on-forest/70 transition-colors duration-state-change group-hover/role:text-on-lime motion-reduce:transition-none">
                      {role.meta}
                    </span>
                  </div>
                ))}
              </div>
            </RevealUp>

            <RevealUp delay={0.18} y={16}>
              <div className="flex flex-wrap items-center gap-6">
                <MagneticWrap>
                  <Button asChild variant="lime" className="group/btn">
                    <a href={CAREER_DATA.ctaHref}>
                      <span>{CAREER_DATA.ctaLabel}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>
                <a
                  href={`mailto:${CAREER_DATA.emailDisplay}`}
                  className="font-label text-label-lg text-lime hover:text-lime-bright transition-colors duration-state-change motion-reduce:transition-none"
                >
                  {CAREER_DATA.emailDisplay}
                </a>
              </div>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-outline-dark bg-surface-dark">
              <ImageScaleReveal initialScale={1.07} scrubParallax>
                <Image
                  data-scale-target
                  src={CAREER_DATA.studioImage.src}
                  alt={CAREER_DATA.studioImage.alt}
                  width={CAREER_DATA.studioImage.width}
                  height={CAREER_DATA.studioImage.height}
                  className="w-full h-[420px] sm:h-[520px] lg:h-[580px] object-cover block"
                />
              </ImageScaleReveal>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
