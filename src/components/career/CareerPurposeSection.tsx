"use client";

import * as React from "react";
import { CAREER_PURPOSE_DATA } from "@/data/career";
import {
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Shared purpose statement revealed word-by-word on scroll.
 */
export function CareerPurposeSection() {
  return (
    <section className="bg-surface-alt border-b border-outline py-section">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {CAREER_PURPOSE_DATA.eyebrow}
            </span>
            <Badge variant="lime">{CAREER_PURPOSE_DATA.badge}</Badge>
          </div>
        </RevealUp>

        <div className="max-w-5xl">
          <ScrollWordReveal
            as="p"
            text={CAREER_PURPOSE_DATA.statement}
            className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          />
        </div>
      </PageContainer>
    </section>
  );
}
