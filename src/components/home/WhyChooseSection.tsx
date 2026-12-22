"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { WHY_CHOOSE_DATA } from "@/data/home";
import {
  ImageScaleReveal,
  RevealUp,
  SpotlightSurface,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

const CARD_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WhyChooseSection() {
  const shouldReduceMotion = useReducedMotion();

  const principles = React.useMemo(
    () => [...WHY_CHOOSE_DATA.sideCards, ...WHY_CHOOSE_DATA.bottomCards],
    []
  );

  return (
    <section className="bg-forest text-on-forest py-28 sm:py-36 lg:py-44 forest-grain border-b border-outline-dark">
      <PageContainer>
        {/* Top Editorial Header */}
        <div className="pb-12 border-b border-outline-dark flex flex-col gap-5">
          <RevealUp y={12}>
            <span className="font-mono text-label-sm tracking-wider text-lime">
              ## 04 — why blackrock tech
            </span>
          </RevealUp>
          <RevealUp delay={0.05} y={24}>
            <h2 className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] max-w-[16ch] text-on-forest text-balance">
              Built as{" "}
              <span className="font-serif italic font-normal text-lime">
                one
              </span>{" "}
              unified studio.
            </h2>
          </RevealUp>
        </div>

        {/* Clean 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-14">
          {/* Left: Single Uncrowded Scroll-Scale Visual */}
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden border border-outline-dark bg-primary">
              <ImageScaleReveal initialScale={1.08} scrubParallax>
                <Image
                  data-scale-target
                  src={WHY_CHOOSE_DATA.pipelineCard.asset.src}
                  alt={WHY_CHOOSE_DATA.pipelineCard.asset.alt}
                  width={WHY_CHOOSE_DATA.pipelineCard.asset.width}
                  height={WHY_CHOOSE_DATA.pipelineCard.asset.height}
                  className="w-full aspect-[4/3] object-cover block"
                />
              </ImageScaleReveal>
            </div>
            <p className="font-mono text-label-sm tracking-wider text-on-forest/70">
              {WHY_CHOOSE_DATA.pipelineCard.title}
            </p>
          </div>

          {/* Right: 4 Spacious Hairline-Separated Architectural Principles */}
          <div className="min-w-0 lg:col-span-7 divide-y divide-outline-dark border-y border-outline-dark">
            {principles.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.45,
                        delay: idx * 0.06,
                        ease: CARD_EASE,
                      }
                }
              >
                <SpotlightSurface className="group relative overflow-hidden py-7 px-5 sm:px-6 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-7">
                  {/* Subtle Left Lime Accent Bar on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-lime transition-transform duration-sweep ease-accordion-expand group-hover:scale-y-100 motion-reduce:transition-none"
                  />

                  <span className="relative z-10 font-serif italic text-title-lg text-lime tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div className="relative z-10 flex flex-col gap-2 min-w-0">
                    <h3 className="font-title text-title-lg text-on-forest text-balance">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md max-w-[44ch] text-on-forest/75 text-pretty">
                      {item.description}
                    </p>
                  </div>
                </SpotlightSurface>
              </motion.article>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
