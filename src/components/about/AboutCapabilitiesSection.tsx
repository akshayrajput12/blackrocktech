"use client";

import * as React from "react";
import Image from "next/image";
import { ABOUT_CAPABILITIES_DATA } from "@/data/about";
import {
  ImageScaleReveal,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * 12-column asymmetric capabilities showcase highlighting multidisciplinary
 * teams, compliance, global footprint, and clinical data pipeline innovation.
 */
export function AboutCapabilitiesSection() {
  const {
    eyebrow,
    headlinePrimary,
    headlineSecondary,
    leadAsset,
    pipelineAsset,
    expertTeam,
    qualityAssurance,
    globalReach,
    innovation,
  } = ABOUT_CAPABILITIES_DATA;

  return (
    <section
      id="capabilities"
      className="bg-surface border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={14}>
          <div className="flex flex-col gap-3 pb-12 border-b border-outline">
            <span className="font-label text-label-md text-on-surface">
              {eyebrow}
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-balance">
              <span className="block text-on-surface">{headlinePrimary}</span>
              <span className="block text-muted">{headlineSecondary}</span>
            </h2>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-12 items-stretch">
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp y={20}>
              <div className="rounded-xl overflow-hidden border border-outline bg-surface-alt">
                <ImageScaleReveal initialScale={1.06} scrubParallax>
                  <Image
                    data-scale-target
                    src={leadAsset.src}
                    alt={leadAsset.alt}
                    width={leadAsset.width}
                    height={leadAsset.height}
                    className="w-full h-[320px] sm:h-[360px] object-cover block"
                  />
                </ImageScaleReveal>
              </div>
            </RevealUp>

            <RevealUp delay={0.08} y={20} className="flex-1 flex">
              <article className="group relative w-full overflow-hidden rounded-xl border border-outline bg-surface-alt p-7 flex flex-col justify-between gap-6 transition-colors duration-state-change hover:border-primary/40">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-label-sm text-secondary-text">
                    {expertTeam.number}
                  </span>
                  <Badge variant="surface">{expertTeam.tag}</Badge>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-headline-md text-on-surface">
                    {expertTeam.title}
                  </h3>
                  <p className="font-body text-body-md text-secondary-text text-pretty">
                    {expertTeam.description}
                  </p>
                </div>
              </article>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="min-w-0 flex">
              <RevealUp delay={0.04} y={20} className="w-full flex">
                <article className="group relative w-full overflow-hidden rounded-xl border border-outline bg-surface-alt p-7 flex flex-col justify-between gap-8 transition-colors duration-state-change hover:border-primary/40">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-secondary-text">
                      {qualityAssurance.number}
                    </span>
                    <Badge variant="surface">{qualityAssurance.tag}</Badge>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-headline-md text-on-surface">
                      {qualityAssurance.title}
                    </h3>
                    <p className="font-body text-body-md text-secondary-text text-pretty">
                      {qualityAssurance.description}
                    </p>
                  </div>
                </article>
              </RevealUp>
            </div>

            <div className="min-w-0 flex">
              <RevealUp delay={0.1} y={20} className="w-full flex">
                <article className="group relative w-full overflow-hidden rounded-xl border border-on-lime/15 bg-lime text-on-lime p-7 flex flex-col justify-between gap-8 transition-colors duration-state-change hover:border-on-lime/35">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-on-lime/80">
                      {globalReach.number}
                    </span>
                    <Badge variant="surface">{globalReach.tag}</Badge>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-headline-md text-on-lime">
                      {globalReach.title}
                    </h3>
                    <p className="font-body text-body-md text-on-lime/90 text-pretty">
                      {globalReach.description}
                    </p>
                  </div>
                </article>
              </RevealUp>
            </div>

            <div className="min-w-0 sm:col-span-2 flex">
              <RevealUp delay={0.14} y={20} className="w-full flex">
                <article className="group relative w-full overflow-hidden rounded-xl border border-outline bg-surface-alt grid grid-cols-1 md:grid-cols-12 items-stretch transition-colors duration-state-change hover:border-primary/40">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />

                  <div className="min-w-0 md:col-span-6 p-7 flex flex-col justify-between gap-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-label text-label-sm text-secondary-text">
                        {innovation.number}
                      </span>
                      <Badge variant="limeCompact">{innovation.tag}</Badge>
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-headline-md text-on-surface">
                        {innovation.title}
                      </h3>
                      <p className="font-body text-body-md text-secondary-text text-pretty">
                        {innovation.description}
                      </p>
                    </div>
                  </div>

                  <div className="min-w-0 md:col-span-6 border-t md:border-t-0 md:border-l border-outline overflow-hidden">
                    <ImageScaleReveal
                      className="h-full w-full"
                      initialScale={1.06}
                      scrubParallax
                    >
                      <Image
                        data-scale-target
                        src={pipelineAsset.src}
                        alt={pipelineAsset.alt}
                        width={pipelineAsset.width}
                        height={pipelineAsset.height}
                        className="w-full h-full min-h-[240px] object-cover block"
                      />
                    </ImageScaleReveal>
                  </div>
                </article>
              </RevealUp>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
