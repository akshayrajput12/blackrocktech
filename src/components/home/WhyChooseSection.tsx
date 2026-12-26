"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Cpu, Globe, Layers, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_DATA } from "@/data/home";
import {
  ImageScaleReveal,
  RevealUp,
  SpotlightSurface,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

const CARD_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const BENTO_ICONS = [Layers, ShieldCheck, Globe, Cpu] as const;
const BENTO_SPANS = [
  "md:col-span-3 lg:col-span-4",
  "md:col-span-3 lg:col-span-3",
  "md:col-span-3 lg:col-span-3",
  "md:col-span-3 lg:col-span-4",
] as const;

export function WhyChooseSection() {
  const shouldReduceMotion = useReducedMotion();

  const principles = React.useMemo(
    () => [...WHY_CHOOSE_DATA.sideCards, ...WHY_CHOOSE_DATA.bottomCards],
    []
  );

  return (
    <section className="bg-forest text-on-forest py-16 sm:py-20 lg:py-24 forest-grain border-b border-outline-dark">
      <PageContainer>
        {/* Top Editorial Header */}
        <div className="pb-10 sm:pb-12 border-b border-outline-dark flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4">
            <RevealUp delay={0.05} y={24}>
              <h2 className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] max-w-[16ch] text-on-forest text-balance">
                {WHY_CHOOSE_DATA.headlinePrimary}{" "}
                <span className="font-serif italic font-normal text-lime">
                  {WHY_CHOOSE_DATA.headlineAccent}
                </span>{" "}
                {WHY_CHOOSE_DATA.headlineSuffix}
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.08} y={16}>
            <p className="font-body text-body-lg text-on-forest/75 max-w-[38ch] text-pretty">
              {WHY_CHOOSE_DATA.subtitle}
            </p>
          </RevealUp>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-5 pt-10 sm:pt-12">
          {/* Featured Tall Visual Bento Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              ease: CARD_EASE,
            }}
            className="md:col-span-6 lg:col-span-5 lg:row-span-2"
          >
            <div className="group relative h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-outline-dark bg-primary transition-colors duration-state-change hover:border-lime/55">
              <ImageScaleReveal initialScale={1.07} scrubParallax>
                <Image
                  data-scale-target
                  src={WHY_CHOOSE_DATA.pipelineCard.asset.src}
                  alt={WHY_CHOOSE_DATA.pipelineCard.asset.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover block"
                />
              </ImageScaleReveal>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                <div className="flex flex-col gap-2 min-w-0">
                  <span className="inline-flex w-fit items-center rounded-full bg-lime/15 border border-lime/35 px-3 py-1 font-mono text-label-sm text-lime">
                    {WHY_CHOOSE_DATA.featuredPillLabel}
                  </span>
                  <h3 className="font-display text-title-lg text-on-forest text-balance">
                    {WHY_CHOOSE_DATA.pipelineCard.title}
                  </h3>
                </div>

                <Link
                  href={WHY_CHOOSE_DATA.pipelineCard.href}
                  aria-label={`${WHY_CHOOSE_DATA.pipelineCard.actionLabel} ${WHY_CHOOSE_DATA.pipelineCard.title}`}
                  className="shrink-0 inline-flex items-center gap-1.5 h-10 rounded-full bg-lime text-on-lime px-4 font-label text-label-sm transition-transform duration-state-change hover:scale-105"
                >
                  <span>{WHY_CHOOSE_DATA.pipelineCard.actionLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* 4 Asymmetric Principle Bento Cards */}
          {principles.map((item, idx) => {
            const Icon = BENTO_ICONS[idx % BENTO_ICONS.length];
            const spanClass = BENTO_SPANS[idx % BENTO_SPANS.length];
            const isAccentCard = idx === 0;

            return (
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
                className={cn("min-w-0", spanClass)}
              >
                <SpotlightSurface
                  className={cn(
                    "group relative h-full overflow-hidden rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-state-change ease-state-change hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                    isAccentCard
                      ? "bg-primary/90 border-lime/35 hover:border-lime/70"
                      : "bg-surface-dark/70 border-outline-dark hover:border-lime/55"
                  )}
                >
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-outline-dark bg-forest text-lime transition-colors duration-state-change group-hover:bg-lime group-hover:text-on-lime">
                      <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-label-sm text-lime/80 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-on-forest text-balance group-hover:text-lime transition-colors duration-state-change">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-on-forest/75 text-pretty">
                      {item.description}
                    </p>
                  </div>
                </SpotlightSurface>
              </motion.article>
            );
          })}

          {/* Bottom Full-Width Expertise Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: 0.2,
              ease: CARD_EASE,
            }}
            className="md:col-span-6 lg:col-span-12"
          >
            <div className="rounded-2xl border border-outline-dark bg-surface-dark/60 px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <span className="font-mono text-label-sm uppercase tracking-wider text-lime shrink-0">
                {WHY_CHOOSE_DATA.bottomStripLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {WHY_CHOOSE_DATA.expertiseChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full border border-outline-dark bg-forest/80 px-3.5 py-1.5 font-label text-label-sm text-on-forest/85 transition-colors duration-state-change hover:border-lime/60 hover:text-lime"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </PageContainer>
    </section>
  );
}
