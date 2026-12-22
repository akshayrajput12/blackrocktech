"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceDetailItem } from "@/types/service";
import { SERVICES_PAGE_DATA } from "@/data/services";
import {
  ImageScaleReveal,
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ServiceDetailHeroSectionProps {
  service: ServiceDetailItem;
}

export function ServiceDetailHeroSection({
  service,
}: ServiceDetailHeroSectionProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <>
      <div className="bg-surface-alt border-b border-outline py-3.5">
        <PageContainer className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-label text-label-sm text-secondary-text"
          >
            <Link
              href="/services"
              className="hover:text-on-surface transition-colors duration-state-change"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">{service.shortTitle}</span>
          </nav>

          <span className="font-label text-label-sm text-secondary-text">
            {service.title}
          </span>
        </PageContainer>
      </div>

      <section
        id="hero"
        className="bg-surface pt-16 pb-20 border-b border-outline"
      >
        <PageContainer>
          <RevealUp y={12}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <span className="font-label text-label-md text-on-surface">
                • {service.title}
              </span>
              <span className="font-label text-label-sm text-secondary-text">
                {SERVICES_PAGE_DATA.collaboration}
              </span>
            </div>
          </RevealUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12">
            <div className="min-w-0 lg:col-span-7">
              <RevealUp delay={0.05} y={24}>
                <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-balance">
                  <span className="block text-on-surface">
                    {service.heroHeadlineTop}
                  </span>
                  <span className="block text-muted">
                    {service.heroHeadlineMuted}
                  </span>
                </h1>
              </RevealUp>
            </div>

            <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
              <RevealUp delay={0.1} y={18}>
                <p className="font-body text-body-lg text-secondary-text text-pretty">
                  {service.summary}
                </p>
              </RevealUp>

              <RevealUp delay={0.14} y={16}>
                <div className="flex flex-wrap items-center gap-4">
                  <MagneticWrap>
                    <Button
                      type="button"
                      variant="primary"
                      size="lg"
                      onClick={() => scrollTo("#enquiry")}
                      data-cursor="Enquire"
                      className="group/btn"
                    >
                      <span>{service.ctaLabel}</span>
                      <NorthEastArrow />
                    </Button>
                  </MagneticWrap>

                  <MagneticWrap>
                    <Button
                      type="button"
                      variant="lime"
                      size="lg"
                      onClick={() => scrollTo("#deliverables")}
                      data-cursor="Explore"
                      className="group/btn"
                    >
                      <span>View deliverables</span>
                      <NorthEastArrow />
                    </Button>
                  </MagneticWrap>
                </div>
              </RevealUp>
            </div>
          </div>

          <RevealUp delay={0.16} y={20}>
            <div className="rounded-lg overflow-hidden bg-forest border border-outline relative sm:h-[440px] lg:h-[500px]">
              <ImageScaleReveal
                initialScale={1.06}
                scrubParallax
                className="h-[360px] sm:h-full w-full"
              >
                <Image
                  data-scale-target
                  src={service.heroAsset.src}
                  alt={service.heroAsset.alt}
                  width={service.heroAsset.width}
                  height={service.heroAsset.height}
                  priority
                  className="w-full h-full object-cover block"
                />
              </ImageScaleReveal>

              <div className="m-4 sm:m-0 sm:absolute sm:bottom-6 sm:left-6 sm:max-w-lg rounded-lg bg-surface border border-outline p-5 sm:p-6 flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase tracking-wider text-secondary-text">
                  {service.architectureEyebrow}
                </span>
                <p className="font-title text-title-md text-on-surface text-pretty">
                  {service.architectureSummary}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {service.tags.map((tag) => (
                    <Badge key={tag} variant="limeCompact">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-4 font-label text-label-sm text-secondary-text">
              {service.heroCaption}
            </p>
          </RevealUp>
        </PageContainer>
      </section>
    </>
  );
}
