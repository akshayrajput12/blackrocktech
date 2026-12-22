"use client";

import * as React from "react";
import {
  BarChart3,
  CheckSquare,
  Code2,
  Database,
  GitBranch,
  Package,
  type LucideIcon,
} from "lucide-react";
import type {
  ServiceDeliverableItem,
  ServiceDetailItem,
} from "@/types/service";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

interface ServiceDetailDeliverablesSectionProps {
  service: ServiceDetailItem;
}

const DELIVERABLE_ICON_MAP: Record<ServiceDeliverableItem["icon"], LucideIcon> =
  {
    dataset: Database,
    analytics: BarChart3,
    code: Code2,
    factCheck: CheckSquare,
    schema: GitBranch,
    package: Package,
  };

export function ServiceDetailDeliverablesSection({
  service,
}: ServiceDetailDeliverablesSectionProps) {
  return (
    <section
      id="deliverables"
      className="bg-surface-alt border-b border-outline py-section"
    >
      <PageContainer>
        <div className="mb-12 pb-8 border-b border-outline flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-on-surface">
                • Deliverables
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={20}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {service.deliverablesHeading}
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.08} y={14}>
            <p className="font-body text-body-md text-secondary-text max-w-md text-pretty">
              {service.deliverablesCaption}
            </p>
          </RevealUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.deliverables.map((item, idx) => {
            const Icon = DELIVERABLE_ICON_MAP[item.icon];
            const isHighlighted = Boolean(item.highlighted);

            return (
              <RevealUp
                key={item.number}
                delay={idx * 0.05}
                y={18}
                className="min-w-0"
              >
                <article
                  className={cn(
                    "group relative h-full overflow-hidden rounded-lg border p-7 flex flex-col justify-between gap-8 transition-[border-color,box-shadow] duration-state-change ease-state-change",
                    isHighlighted
                      ? "bg-forest text-on-forest forest-grain border-outline-dark hover:border-lime/60"
                      : "bg-surface text-on-surface border-outline hover:border-primary/40 hover:shadow-sm"
                  )}
                >
                  {!isHighlighted && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                    />
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        "w-11 h-11 rounded-md flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105",
                        isHighlighted
                          ? "bg-lime text-on-lime"
                          : "bg-lime text-on-lime border border-on-lime/15"
                      )}
                    >
                      <Icon
                        className="w-5 h-5"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className={cn(
                        "font-label text-label-md tabular-nums",
                        isHighlighted ? "text-lime" : "text-secondary-text"
                      )}
                    >
                      {item.number}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <h3
                      className={cn(
                        "font-title text-title-lg",
                        isHighlighted ? "text-on-forest" : "text-on-surface"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "font-body text-body-md text-pretty",
                        isHighlighted
                          ? "text-on-forest/85"
                          : "text-secondary-text"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              </RevealUp>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
