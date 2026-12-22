"use client";

import * as React from "react";
import Image from "next/image";
import { SERVICES_PAGE_DATA } from "@/data/services";
import {
  ImageScaleReveal,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

/**
 * 12-column capabilities & advantages section pairing a staggered 3-image
 * clinical visual grid with four BioClinPharm × BlackRock Tech advantage cards.
 */
export function ServicesCapabilitiesSection() {
  const [leadImage, pipelineImage, labImage] =
    SERVICES_PAGE_DATA.capabilitiesImages;

  return (
    <section
      id="capabilities"
      className="bg-surface border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={14}>
          <div className="flex flex-col gap-3 pb-12 border-b border-outline">
            <span className="font-label text-label-md text-on-surface">
              {SERVICES_PAGE_DATA.capabilitiesEyebrow}
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-balance">
              <span className="block text-on-surface">
                {SERVICES_PAGE_DATA.capabilitiesHeadlinePrimary}
              </span>
              <span className="block text-muted">
                {SERVICES_PAGE_DATA.capabilitiesHeadlineSecondary}
              </span>
            </h2>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-12 items-start">
          {/* Left: Staggered 3-Image Grid */}
          <div className="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <div className="min-w-0">
              <RevealUp y={20}>
                <figure
                  data-cursor="View"
                  className="group rounded-lg overflow-hidden border border-outline bg-surface-alt"
                >
                  <div className="h-[340px] sm:h-[440px]">
                    <ImageScaleReveal
                      className="w-full h-full"
                      initialScale={1.06}
                      scrubParallax
                    >
                      <Image
                        data-scale-target
                        src={leadImage.asset.src}
                        alt={leadImage.asset.alt}
                        width={leadImage.asset.width}
                        height={leadImage.asset.height}
                        className="w-full h-full object-cover block transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                      />
                    </ImageScaleReveal>
                  </div>
                  <figcaption className="px-4 py-3 border-t border-outline bg-surface font-label text-label-sm text-on-surface">
                    {leadImage.number} · {leadImage.label}
                  </figcaption>
                </figure>
              </RevealUp>
            </div>

            <div className="min-w-0 flex flex-col gap-6 lg:pt-12">
              {[pipelineImage, labImage].map((item, idx) => (
                <RevealUp key={item.number} delay={0.06 + idx * 0.06} y={20}>
                  <figure
                    data-cursor="View"
                    className="group rounded-lg overflow-hidden border border-outline bg-surface-alt"
                  >
                    <div className="h-[200px]">
                      <ImageScaleReveal
                        className="w-full h-full"
                        initialScale={1.06}
                        scrubParallax
                      >
                        <Image
                          data-scale-target
                          src={item.asset.src}
                          alt={item.asset.alt}
                          width={item.asset.width}
                          height={item.asset.height}
                          className="w-full h-full object-cover block transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                        />
                      </ImageScaleReveal>
                    </div>
                    <figcaption className="px-4 py-3 border-t border-outline bg-surface font-label text-label-sm text-on-surface">
                      {item.number} · {item.label}
                    </figcaption>
                  </figure>
                </RevealUp>
              ))}
            </div>
          </div>

          {/* Right: 4 Advantage Cards */}
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-5">
            {SERVICES_PAGE_DATA.advantages.map((advantage, idx) => (
              <RevealUp key={advantage.number} delay={idx * 0.06} y={18}>
                <article
                  className={cn(
                    "group relative overflow-hidden rounded-lg border p-6 flex flex-col gap-3 transition-colors duration-state-change",
                    advantage.highlighted
                      ? "bg-forest text-on-forest forest-grain border-outline-dark hover:border-lime/50"
                      : "bg-surface-alt text-on-surface border-outline hover:border-primary/40"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100",
                      advantage.highlighted ? "bg-lime" : "bg-primary"
                    )}
                  />
                  <span
                    className={cn(
                      "font-label text-label-sm tabular-nums",
                      advantage.highlighted
                        ? "text-lime"
                        : "text-secondary-text"
                    )}
                  >
                    {advantage.number}
                  </span>
                  <h3
                    className={cn(
                      "font-title text-title-lg",
                      advantage.highlighted
                        ? "text-on-forest"
                        : "text-on-surface"
                    )}
                  >
                    {advantage.title}
                  </h3>
                  <p
                    className={cn(
                      "font-body text-body-md text-pretty",
                      advantage.highlighted
                        ? "text-on-forest/85"
                        : "text-secondary-text"
                    )}
                  >
                    {advantage.description}
                  </p>
                </article>
              </RevealUp>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
