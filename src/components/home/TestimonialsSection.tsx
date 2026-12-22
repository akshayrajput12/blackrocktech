"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/home";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

const STAGE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Editorial testimonials section featuring an open-canvas pull-quote stage
 * and four minimal tilted archival index cards.
 */
export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const items = TESTIMONIALS_DATA.items;
  const activeItem = items[activeIndex] ?? items[0];
  const totalCount = items.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalCount) % totalCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalCount);
  };

  if (!activeItem) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-surface text-on-surface py-28 sm:py-36 lg:py-44 border-b border-outline"
    >
      <PageContainer>
        {/* Editorial Header */}
        <div className="flex flex-col gap-5 pb-12 border-b border-outline">
          <RevealUp y={12}>
            <span className="font-mono text-label-sm tracking-wider text-secondary-text">
              ## 07 — voices
            </span>
          </RevealUp>

          <RevealUp delay={0.05} y={24}>
            <h2
              id="testimonials-heading"
              className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-surface text-balance"
            >
              Trusted by{" "}
              <span className="font-serif italic font-normal text-primary">
                product
              </span>{" "}
              &amp; clinical leads.
            </h2>
          </RevealUp>
        </div>

        {/* Open-Canvas Pull Quote */}
        <div className="py-12 lg:py-16 border-b border-outline">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.28,
                ease: STAGE_EASE,
              }}
              className="flex flex-col gap-10"
            >
              <blockquote className="font-display text-[clamp(24px,3.2vw,44px)] leading-[1.18] tracking-[-0.025em] max-w-[34ch] text-on-surface text-balance">
                &ldquo;{activeItem.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-title-md text-on-surface">
                    {activeItem.author}
                  </span>
                  <span className="font-body text-body-md text-secondary-text">
                    {activeItem.role} · {activeItem.organization}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-label-sm text-secondary-text tabular-nums mr-1">
                    {activeItem.index} / {String(totalCount).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface text-on-surface cursor-pointer transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface text-on-surface cursor-pointer transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4 Minimal Tilted Archival Index Cards */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-10"
          role="group"
          aria-label="Select a client or partner voice"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isHovered = hoveredId === item.id;

            const cardTransform = shouldReduceMotion
              ? undefined
              : isHovered || isActive
                ? "rotate(0deg) translateY(-6px)"
                : `rotate(${item.tiltDeg}deg)`;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                style={
                  cardTransform ? { transform: cardTransform } : undefined
                }
                className={cn(
                  "rounded-xl border p-5 text-left flex flex-col justify-between gap-6 cursor-pointer transition-[transform,background-color,color,border-color,box-shadow] duration-accordion-expand ease-accordion-expand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none",
                  isActive
                    ? "bg-forest text-on-forest border-forest shadow-md"
                    : "bg-surface-alt text-on-surface border-outline hover:border-primary/40"
                )}
              >
                <span
                  className={cn(
                    "font-serif italic text-headline-md leading-none tabular-nums",
                    isActive ? "text-lime" : "text-primary"
                  )}
                >
                  {item.index}
                </span>

                <div className="flex flex-col gap-0.5">
                  <span
                    className={cn(
                      "font-title text-title-md",
                      isActive ? "text-on-forest" : "text-on-surface"
                    )}
                  >
                    {item.author}
                  </span>
                  <span
                    className={cn(
                      "font-body text-label-md",
                      isActive ? "text-on-forest/75" : "text-secondary-text"
                    )}
                  >
                    {item.organization}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
