"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SERVICE_PROCESS_STEPS, SERVICES_PAGE_DATA } from "@/data/services";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

const STEP_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * 5-step clinical delivery process grid on deep forest surface with
 * `.reel-num-stroke` numerals and top lime hover sweep indicators.
 */
export function ServicesProcessSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="bg-forest text-on-forest py-section forest-grain border-b border-outline-dark"
    >
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-outline-dark">
          <div className="min-w-0 lg:col-span-8 flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-lime">
                {SERVICES_PAGE_DATA.processEyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={22}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance">
                {SERVICES_PAGE_DATA.processHeadline}
              </h2>
            </RevealUp>
          </div>
          <div className="min-w-0 lg:col-span-4 lg:text-right">
            <RevealUp delay={0.1} y={14}>
              <p className="font-label text-label-md text-on-forest/75">
                {SERVICES_PAGE_DATA.processCaption}
              </p>
            </RevealUp>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 pt-12">
          {SERVICE_PROCESS_STEPS.map((step, idx) => (
            <motion.article
              key={step.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: STEP_EASE,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="min-w-0 group relative overflow-hidden rounded-lg border border-outline-dark bg-primary/70 p-6 flex flex-col justify-between gap-6 min-h-[260px] lg:min-h-[280px] transition-colors duration-state-change hover:border-lime/50"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-lime transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
              />

              <span className="block font-display text-[56px] leading-[0.9] tracking-tighter reel-num-stroke tabular-nums">
                {step.number}
              </span>

              <div className="flex flex-col gap-2">
                <h3 className="font-title text-title-lg text-on-forest">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-on-forest/80 text-pretty">
                  {step.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
