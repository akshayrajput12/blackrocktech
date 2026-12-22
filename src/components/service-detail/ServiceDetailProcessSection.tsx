"use client";

import * as React from "react";
import { SERVICES_PAGE_DATA, SERVICE_PROCESS_STEPS } from "@/data/services";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

export function ServiceDetailProcessSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const totalCount = SERVICE_PROCESS_STEPS.length;
  const totalStr = String(totalCount).padStart(2, "0");
  const currentStr = String(activeIndex + 1).padStart(2, "0");
  const progressRatio = (activeIndex + 1) / totalCount;

  return (
    <section
      id="how-we-work"
      aria-label="Clinical delivery process"
      className="bg-forest text-on-forest py-section forest-grain border-b border-outline-dark"
    >
      <PageContainer>
        <div className="h-[2px] w-full bg-outline-dark overflow-hidden rounded-full mb-8">
          <div
            className="h-full w-full origin-left bg-lime transition-transform duration-sweep ease-accordion-expand"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-outline-dark">
          <div className="flex flex-col gap-3 max-w-3xl">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-lime">
                {SERVICES_PAGE_DATA.processEyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={20}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance">
                {SERVICES_PAGE_DATA.processHeadline}
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.08} y={14}>
            <div className="flex flex-col items-start md:items-end gap-1">
              <span className="font-label text-title-lg text-lime tabular-nums">
                {currentStr}{" "}
                <span className="text-on-forest/65">/ {totalStr}</span>
              </span>
              <span className="font-label text-label-sm text-on-forest/70">
                {SERVICES_PAGE_DATA.processCaption}
              </span>
            </div>
          </RevealUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 pt-12 items-start">
          {SERVICE_PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;

            return (
              <RevealUp
                key={step.number}
                delay={idx * 0.05}
                y={18}
                className={cn("min-w-0", idx % 2 === 1 && "lg:mt-8")}
              >
                <article
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={cn(
                    "group relative h-full overflow-hidden rounded-lg bg-primary/80 border border-outline-dark hover:border-lime p-6 flex flex-col justify-between gap-8 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:border-lime",
                    isActive && "border-lime/70"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-lime origin-left transition-transform duration-sweep ease-accordion-expand",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span className="block font-display text-[clamp(48px,5vw,68px)] leading-[0.9] tracking-tighter reel-num-stroke tabular-nums">
                      {step.number}
                    </span>
                    <span className="rounded-full border border-outline-dark bg-forest/70 px-3 py-1 font-label text-label-sm text-lime tabular-nums">
                      Step {step.number}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-on-forest">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-md text-on-forest/80 text-pretty">
                      {step.description}
                    </p>
                  </div>
                </article>
              </RevealUp>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
