"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  Handshake,
  Microscope,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { CAREER_WHY_JOIN_DATA } from "@/data/career";
import type { CareerValueCardItem } from "@/types/about-career";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const CARD_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VALUE_ICON_MAP: Record<CareerValueCardItem["icon"], LucideIcon> = {
  verified: BadgeCheck,
  shield: ShieldCheck,
  biotech: Microscope,
  handshake: Handshake,
};

/**
 * Core values grid (01–04) and three supporting delivery pillars.
 */
export function CareerWhyJoinSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-join"
      className="bg-surface border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {CAREER_WHY_JOIN_DATA.eyebrow}
            </span>
            <Badge variant="lime">{CAREER_WHY_JOIN_DATA.badge}</Badge>
          </div>
        </RevealUp>

        <div className="pb-12 border-b border-outline">
          <RevealUp delay={0.04} y={22}>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-balance">
              <span className="block text-on-surface">
                {CAREER_WHY_JOIN_DATA.headlinePrimary}
              </span>
              <span className="block text-muted">
                {CAREER_WHY_JOIN_DATA.headlineSecondary}
              </span>
            </h2>
          </RevealUp>
        </div>

        {/* 4 Core Values Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {CAREER_WHY_JOIN_DATA.values.map((card, idx) => {
            const Icon = VALUE_ICON_MAP[card.icon];
            const isForest = card.variant === "forest";

            return (
              <motion.article
                key={card.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: CARD_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={cn(
                  "group min-w-0 relative overflow-hidden rounded-lg p-6 flex flex-col justify-between gap-8 transition-shadow duration-state-change ease-state-change hover:shadow-md",
                  isForest
                    ? "bg-forest text-on-forest forest-grain border border-outline-dark"
                    : "bg-surface-alt text-on-surface border border-outline"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100",
                    isForest ? "bg-lime" : "bg-primary"
                  )}
                />

                <div className="flex items-center justify-between gap-4">
                  <span
                    className={cn(
                      "font-label text-label-md tabular-nums",
                      isForest ? "text-lime" : "text-secondary-text"
                    )}
                  >
                    {card.number}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center justify-center w-10 h-10 rounded-full border",
                      isForest
                        ? "bg-primary border-outline-dark text-lime"
                        : "bg-surface border-outline text-primary"
                    )}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3
                    className={cn(
                      "font-title text-title-lg",
                      isForest ? "text-on-forest" : "text-on-surface"
                    )}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={cn(
                      "font-body text-body-md text-pretty",
                      isForest ? "text-on-forest/85" : "text-secondary-text"
                    )}
                  >
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 3 Supporting Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-outline">
          {CAREER_WHY_JOIN_DATA.pillars.map((pillar, idx) => (
            <RevealUp key={pillar.eyebrow} delay={idx * 0.06} y={16} className="min-w-0">
              <div className="flex flex-col gap-2.5">
                <span className="font-label text-label-sm text-secondary-text">
                  {pillar.eyebrow}
                </span>
                <h3 className="font-title text-title-md text-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-secondary-text text-pretty">
                  {pillar.description}
                </p>
              </div>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
