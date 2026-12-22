"use client";

import * as React from "react";
import { CAREER_PROCESS_DATA } from "@/data/career";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

/**
 * Four-step hiring workflow band on dark forest surface with outlined numerals.
 */
export function CareerProcessSection() {
  return (
    <section className="bg-forest text-on-forest forest-grain py-section">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-lime">
              {CAREER_PROCESS_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-on-forest/75">
              {CAREER_PROCESS_DATA.caption}
            </span>
          </div>
        </RevealUp>

        <div className="pb-12 border-b border-outline-dark">
          <RevealUp delay={0.04} y={20}>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance">
              {CAREER_PROCESS_DATA.headline}
            </h2>
          </RevealUp>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
          {CAREER_PROCESS_DATA.steps.map((step, idx) => (
            <RevealUp key={step.number} delay={idx * 0.06} y={20} className="min-w-0">
              <article className="h-full rounded-lg bg-primary/70 border border-outline-dark p-6 flex flex-col justify-between gap-8 transition-colors duration-state-change ease-state-change hover:border-lime/50">
                <span className="font-display text-display-lg reel-num-stroke tabular-nums">
                  {step.number}
                </span>

                <div className="flex flex-col gap-2.5">
                  <h3 className="font-title text-title-lg text-on-forest">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-on-forest/80 text-pretty">
                    {step.description}
                  </p>
                </div>
              </article>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
