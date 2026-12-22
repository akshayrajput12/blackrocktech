"use client";

import * as React from "react";
import { SERVICES_PAGE_DATA } from "@/data/services";
import {
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Editorial clinical lifecycle statement with scroll-scrubbed word-by-word reveal.
 */
export function ServicesLifecycleSection() {
  return (
    <section className="bg-surface-alt border-b border-outline py-section">
      <PageContainer className="flex flex-col gap-10">
        <RevealUp y={12}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {SERVICES_PAGE_DATA.lifecycleEyebrow}
            </span>
            <Badge variant="lime">{SERVICES_PAGE_DATA.lifecycleBadge}</Badge>
          </div>
        </RevealUp>

        <ScrollWordReveal
          as="p"
          text={SERVICES_PAGE_DATA.lifecycleStatement}
          className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface max-w-6xl text-balance"
        />
      </PageContainer>
    </section>
  );
}
