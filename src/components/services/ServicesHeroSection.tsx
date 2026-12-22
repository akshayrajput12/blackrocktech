"use client";

import * as React from "react";
import Image from "next/image";
import { SERVICES_PAGE_DATA } from "@/data/services";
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
 * Hero section for `/services` with split display headline, dual smooth-scroll
 * action pills, and scroll-scrubbed clinical analytics visual showcase.
 */
export function ServicesHeroSection() {
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      scrollTo(href);
    }
  };

  return (
    <section id="hero" className="bg-surface pt-16 pb-20 border-b border-outline">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {SERVICES_PAGE_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-secondary-text">
              {SERVICES_PAGE_DATA.collaboration}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-outline">
          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.04} y={24}>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-balance">
                <span className="block text-on-surface">
                  {SERVICES_PAGE_DATA.headlinePrimary}
                </span>
                <span className="block text-muted">
                  {SERVICES_PAGE_DATA.headlineSecondary}
                </span>
              </h1>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp delay={0.1} y={18}>
              <p className="font-body text-body-lg text-secondary-text text-pretty">
                {SERVICES_PAGE_DATA.description}
              </p>
            </RevealUp>

            <RevealUp delay={0.16} y={16}>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticWrap>
                  <Button asChild variant="primary" className="group/btn">
                    <a
                      href={SERVICES_PAGE_DATA.primaryCta.href}
                      onClick={(e) =>
                        handleAnchor(e, SERVICES_PAGE_DATA.primaryCta.href)
                      }
                    >
                      <span>{SERVICES_PAGE_DATA.primaryCta.label}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>

                <MagneticWrap>
                  <Button
                    asChild
                    variant={null}
                    className="group/btn rounded-full border-[1.5px] border-outline bg-surface text-on-surface px-6 py-3 hover:border-primary hover:bg-surface-alt"
                  >
                    <a
                      href={SERVICES_PAGE_DATA.secondaryCta.href}
                      onClick={(e) =>
                        handleAnchor(e, SERVICES_PAGE_DATA.secondaryCta.href)
                      }
                    >
                      <span>{SERVICES_PAGE_DATA.secondaryCta.label}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>
              </div>
            </RevealUp>
          </div>
        </div>

        <RevealUp delay={0.18} y={22}>
          <figure className="pt-12 flex flex-col gap-4">
            <div className="rounded-lg overflow-hidden bg-forest border border-outline h-[280px] sm:h-[400px] lg:h-[480px]">
              <ImageScaleReveal
                className="w-full h-full"
                initialScale={1.06}
                scrubParallax
              >
                <Image
                  data-scale-target
                  src={SERVICES_PAGE_DATA.heroAsset.src}
                  alt={SERVICES_PAGE_DATA.heroAsset.alt}
                  width={SERVICES_PAGE_DATA.heroAsset.width}
                  height={SERVICES_PAGE_DATA.heroAsset.height}
                  priority
                  className="w-full h-full object-cover block"
                />
              </ImageScaleReveal>
            </div>
            <figcaption className="font-label text-label-sm text-secondary-text">
              {SERVICES_PAGE_DATA.heroCaption}
            </figcaption>
          </figure>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
