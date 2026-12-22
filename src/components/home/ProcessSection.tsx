"use client";

import * as React from "react";
import { PROCESS_DATA } from "@/data/home";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

/**
 * Ruled-notebook storyboard detailing BlackRock Tech's five-stage delivery cadence.
 */
export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-surface-alt brt-ruled-surface text-on-surface py-28 sm:py-36 lg:py-44 border-b border-outline"
    >
      <PageContainer>
        <div className="flex flex-col gap-5">
          <RevealUp y={12}>
            <span className="font-mono text-label-sm tracking-wider text-secondary-text">
              ## 05 — how we ship
            </span>
          </RevealUp>

          <RevealUp delay={0.05} y={24}>
            <h2
              id="process-heading"
              className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-surface text-balance"
            >
              Five deliberate{" "}
              <span className="font-serif italic font-normal text-primary">
                stages.
              </span>
            </h2>
          </RevealUp>
        </div>

        {/* Vertical Ruled Notebook List */}
        <ol className="lg:border-l lg:border-primary/20 lg:pl-12 mt-14 divide-y divide-outline border-t border-b border-outline">
          {PROCESS_DATA.steps.map((step, idx) => (
            <li key={step.number}>
              <RevealUp delay={idx * 0.04} y={14}>
                <div
                  className={cn(
                    "py-7 sm:py-8 px-4 sm:px-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline group relative transition-colors duration-state-change ease-state-change motion-reduce:transition-none",
                    step.highlighted
                      ? "bg-lime/20"
                      : "hover:bg-surface/80"
                  )}
                >
                  {/* Subtle left lime sweep indicator */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-lime origin-top transition-transform duration-sweep ease-accordion-expand motion-reduce:transition-none",
                      step.highlighted
                        ? "scale-y-100"
                        : "scale-y-0 group-hover:scale-y-100"
                    )}
                  />

                  <span
                    className={cn(
                      "md:col-span-2 font-mono text-label-md tabular-nums transition-colors duration-state-change motion-reduce:transition-none",
                      step.highlighted
                        ? "text-primary"
                        : "text-secondary-text group-hover:text-primary"
                    )}
                  >
                    {step.number}
                  </span>

                  <h3 className="md:col-span-5 font-display text-headline-md text-on-surface group-hover:text-primary transition-colors duration-state-change motion-reduce:transition-none">
                    {step.title}
                  </h3>

                  <p className="md:col-span-5 font-body text-body-lg text-secondary-text max-w-[36ch] text-pretty">
                    {step.description}
                  </p>
                </div>
              </RevealUp>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}
