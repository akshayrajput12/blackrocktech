"use client";

import * as React from "react";
import Image from "next/image";
import { CAREER_HERO_DATA } from "@/data/career";
import {
  ImageScaleReveal,
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Button } from "@/components/ui/button";

/**
 * Careers page hero with eyebrow bar, split headline, dual magnetic CTAs,
 * and a scroll-scrubbed laboratory team visual.
 */
export function CareerHeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="hero" className="bg-surface pt-16 pb-20 border-b border-outline">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {CAREER_HERO_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-secondary-text">
              {CAREER_HERO_DATA.collaboration}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-outline">
          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.04} y={24}>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-balance">
                <span className="block text-on-surface">
                  {CAREER_HERO_DATA.headlinePrimary}
                </span>
                <span className="block text-muted">
                  {CAREER_HERO_DATA.headlineSecondary}
                </span>
              </h1>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp delay={0.1} y={18}>
              <p className="font-body text-body-lg text-secondary-text text-pretty">
                {CAREER_HERO_DATA.description}
              </p>
            </RevealUp>

            <RevealUp delay={0.14} y={14}>
              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrap>
                  <Button asChild variant="primary" className="group/btn">
                    <a
                      href={CAREER_HERO_DATA.primaryCta.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(CAREER_HERO_DATA.primaryCta.href);
                      }}
                    >
                      <span>{CAREER_HERO_DATA.primaryCta.label}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>

                <MagneticWrap>
                  <Button asChild variant="lime" className="group/btn">
                    <a
                      href={CAREER_HERO_DATA.secondaryCta.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(CAREER_HERO_DATA.secondaryCta.href);
                      }}
                    >
                      <span>{CAREER_HERO_DATA.secondaryCta.label}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>
              </div>
            </RevealUp>
          </div>
        </div>

        <RevealUp delay={0.18} y={20}>
          <div className="mt-10 relative rounded-lg overflow-hidden bg-forest border border-outline h-[280px] sm:h-[400px] lg:h-[480px]">
            <ImageScaleReveal
              className="w-full h-full"
              initialScale={1.06}
              scrubParallax
            >
              <Image
                data-scale-target
                src={CAREER_HERO_DATA.heroAsset.src}
                alt={CAREER_HERO_DATA.heroAsset.alt}
                width={CAREER_HERO_DATA.heroAsset.width}
                height={CAREER_HERO_DATA.heroAsset.height}
                priority
                className="w-full h-full object-cover block"
              />
            </ImageScaleReveal>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface-dark/85 via-surface-dark/40 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 z-10 px-5 py-4 sm:px-7 sm:py-5">
              <p className="font-label text-label-md text-on-forest">
                {CAREER_HERO_DATA.imageCaption}
              </p>
            </div>
          </div>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
