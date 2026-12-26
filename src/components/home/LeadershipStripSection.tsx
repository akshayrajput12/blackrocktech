"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_LEADERSHIP_DATA } from "@/data/home";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Homepage confirmed-leadership showcase fed strictly from `CONFIRMED_LEADERS`.
 * Renders each leader's portrait frame, organization tag, name, and role.
 */
export function LeadershipStripSection() {
  if (HOME_LEADERSHIP_DATA.leaders.length === 0) {
    return null;
  }

  return (
    <section
      id="leadership"
      aria-labelledby="home-leadership-heading"
      className="bg-forest text-on-forest forest-grain border-y border-outline-dark py-16 sm:py-20 lg:py-24"
    >
      <PageContainer>
        <div className="pb-10 border-b border-outline-dark flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-lime">
                {HOME_LEADERSHIP_DATA.eyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={20}>
              <h2
                id="home-leadership-heading"
                className="font-display text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] text-on-forest text-balance"
              >
                {HOME_LEADERSHIP_DATA.headlinePrimary}{" "}
                <span className="font-serif italic font-normal text-lime">
                  {HOME_LEADERSHIP_DATA.headlineAccent}
                </span>{" "}
                {HOME_LEADERSHIP_DATA.headlineSuffix}
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.1} y={14}>
            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="font-body text-body-md text-on-forest/75 max-w-[38ch] lg:text-right text-pretty">
                {HOME_LEADERSHIP_DATA.description}
              </p>
              <Link
                href={HOME_LEADERSHIP_DATA.ctaHref}
                className="group/all inline-flex items-center gap-1.5 font-label text-label-md text-lime border-b border-lime/40 pb-0.5 transition-colors duration-state-change hover:border-lime"
              >
                <span>{HOME_LEADERSHIP_DATA.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-state-change group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </RevealUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-12 max-w-5xl">
          {HOME_LEADERSHIP_DATA.leaders.map((leader, idx) => (
            <RevealUp key={leader.id} delay={idx * 0.08} y={20} className="flex">
              <article className="group relative w-full overflow-hidden rounded-2xl border border-outline-dark bg-surface-dark/80 flex flex-col transition-[border-color,transform] duration-state-change hover:border-lime/60 hover:-translate-y-0.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-lime origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                />

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest border-b border-outline-dark">
                  {leader.photo ? (
                    <Image
                      src={leader.photo.src}
                      alt={leader.photo.alt}
                      width={leader.photo.width}
                      height={leader.photo.height}
                      className="h-full w-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-forest font-display text-display-lg text-lime">
                      {leader.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent"
                  />
                  {leader.organization && (
                    <div className="absolute left-5 bottom-4">
                      <Badge variant="limeCompact">{leader.organization}</Badge>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-7 flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-headline-md text-on-forest">
                      {leader.name}
                    </h3>
                    <span className="font-serif italic text-title-md text-lime/80 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="font-label text-label-lg text-on-forest/80">
                    {leader.role}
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
