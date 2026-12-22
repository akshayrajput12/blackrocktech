"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_DATA } from "@/data/home";
import {
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

const ITEM_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="bg-forest text-on-forest forest-grain border-y border-outline-dark py-28 sm:py-36 lg:py-44"
    >
      <PageContainer>
        <RevealUp y={10}>
          <span className="inline-block font-mono text-label-sm tracking-wider text-lime">
            ## 01 — who we are
          </span>
        </RevealUp>

        {/* Centerpiece Scroll-Scrubbed Editorial Statement */}
        <div className="py-10 lg:py-16 border-b border-outline-dark">
          <ScrollWordReveal
            as="h2"
            text={ABOUT_DATA.headline}
            dimOpacity={0.2}
            className="font-display text-[clamp(30px,4.5vw,64px)] leading-[1.06] tracking-[-0.035em] max-w-[22ch] text-on-forest text-balance"
          />
        </div>

        {/* Bottom Split: Lead Narrative & 4 Clean Hairline Pillars */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="min-w-0 lg:col-span-5">
            <RevealUp delay={0.08} y={16}>
              <p className="max-w-[38ch] font-body text-body-lg text-on-forest/80 leading-relaxed text-pretty">
                {ABOUT_DATA.leadParagraph}
              </p>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ul className="divide-y divide-outline-dark border-t border-outline-dark">
              {ABOUT_DATA.values.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: ITEM_EASE,
                  }}
                  className="py-5 sm:py-6 grid grid-cols-[2.25rem_1fr] sm:grid-cols-[3rem_13.5rem_1fr] items-baseline gap-x-5 gap-y-1.5"
                >
                  <span className="font-serif italic text-title-lg text-lime tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-title text-title-md text-on-forest">
                    {item.title}
                  </h3>
                  <p className="col-start-2 sm:col-start-3 font-body text-body-md text-on-forest/75 text-pretty">
                    {item.description}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
