"use client";

import * as React from "react";
import type { ServiceDetailItem } from "@/types/service";
import { SERVICES_PAGE_DATA } from "@/data/services";
import {
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

interface ServiceDetailOverviewSectionProps {
  service: ServiceDetailItem;
}

export function ServiceDetailOverviewSection({
  service,
}: ServiceDetailOverviewSectionProps) {
  return (
    <section
      id="overview"
      className="bg-surface-alt border-b border-outline py-section"
    >
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <RevealUp y={12}>
            <span className="font-label text-label-md text-on-surface">
              • Overview
            </span>
          </RevealUp>

          <RevealUp delay={0.05} y={12}>
            <Badge variant="lime">{SERVICES_PAGE_DATA.lifecycleBadge}</Badge>
          </RevealUp>
        </div>

        <ScrollWordReveal
          as="p"
          text={service.overviewStatement}
          className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance max-w-5xl pb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-outline">
          {service.overviewColumns.map((column, idx) => (
            <RevealUp
              key={column.heading}
              delay={idx * 0.06}
              y={18}
              className="min-w-0 lg:col-span-6 flex flex-col gap-3"
            >
              <h2 className="font-title text-title-lg text-on-surface">
                {column.heading}
              </h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                {column.body}
              </p>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
