"use client";

import * as React from "react";
import Image from "next/image";
import { ABOUT_HERO_DATA } from "@/data/about";
import {
  ImageScaleReveal,
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * About page hero with collaboration eyebrow, split editorial headline,
 * smooth-scrolling action pills, and staggered 4-panel portrait image strip.
 */
export function AboutHeroSection() {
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
              {ABOUT_HERO_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-secondary-text">
              {ABOUT_HERO_DATA.collaboration}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-outline">
          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.04} y={24}>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-balance">
                <span className="block text-on-surface">
                  {ABOUT_HERO_DATA.headlinePrimary}
                </span>
                <span className="block text-muted">
                  {ABOUT_HERO_DATA.headlineSecondary}
                </span>
              </h1>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp delay={0.1} y={18}>
              <p className="font-body text-body-lg text-secondary-text text-pretty">
                {ABOUT_HERO_DATA.description}
              </p>
            </RevealUp>

            <RevealUp delay={0.16} y={16}>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticWrap>
                  <Button asChild variant="primary" className="group/btn">
                    <a
                      href={ABOUT_HERO_DATA.primaryCta.href}
                      onClick={(e) =>
                        handleAnchor(e, ABOUT_HERO_DATA.primaryCta.href)
                      }
                    >
                      <span>{ABOUT_HERO_DATA.primaryCta.label}</span>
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
                      href={ABOUT_HERO_DATA.secondaryCta.href}
                      onClick={(e) =>
                        handleAnchor(e, ABOUT_HERO_DATA.secondaryCta.href)
                      }
                    >
                      <span>{ABOUT_HERO_DATA.secondaryCta.label}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>
              </div>
            </RevealUp>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start pt-12">
          {ABOUT_HERO_DATA.panels.map((panel, index) => {
            const staggerClass = panel.staggered
              ? index === 1
                ? "lg:pt-10"
                : "lg:pt-14"
              : "";

            return (
              <div key={panel.number} className={cn("min-w-0", staggerClass)}>
                <RevealUp delay={index * 0.07} y={22}>
                  <figure className="group rounded-xl overflow-hidden border border-outline bg-surface-alt">
                    <ImageScaleReveal initialScale={1.06} scrubParallax>
                      <Image
                        data-scale-target
                        src={panel.asset.src}
                        alt={panel.asset.alt}
                        width={panel.asset.width}
                        height={panel.asset.height}
                        priority={index === 0}
                        className="w-full aspect-[3/4] object-cover block transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                      />
                    </ImageScaleReveal>

                    <figcaption className="p-4 flex items-center justify-between gap-3 border-t border-outline bg-surface">
                      <span className="font-label text-label-md text-on-surface truncate">
                        {panel.number} · {panel.title}
                      </span>
                      <span className="font-label text-label-sm text-secondary-text shrink-0">
                        {panel.tag}
                      </span>
                    </figcaption>
                  </figure>
                </RevealUp>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
