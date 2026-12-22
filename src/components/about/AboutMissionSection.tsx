"use client";

import * as React from "react";
import { ABOUT_MISSION_DATA } from "@/data/about";
import {
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Editorial mission statement with scroll-scrubbed word-by-word reveal.
 */
export function AboutMissionSection() {
  return (
    <section className="bg-surface-alt border-b border-outline py-section">
      <PageContainer className="flex flex-col gap-10">
        <RevealUp y={12}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {ABOUT_MISSION_DATA.eyebrow}
            </span>
            <Badge variant="lime">{ABOUT_MISSION_DATA.badge}</Badge>
          </div>
        </RevealUp>

        <ScrollWordReveal
          as="p"
          text={ABOUT_MISSION_DATA.statement}
          className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface max-w-6xl text-balance"
        />
      </PageContainer>
    </section>
  );
}
