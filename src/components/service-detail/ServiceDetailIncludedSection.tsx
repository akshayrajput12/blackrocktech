"use client";

import * as React from "react";
import { Check } from "lucide-react";
import type { ServiceDetailItem } from "@/types/service";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

interface ServiceDetailIncludedSectionProps {
  service: ServiceDetailItem;
}

export function ServiceDetailIncludedSection({
  service,
}: ServiceDetailIncludedSectionProps) {
  return (
    <section className="bg-surface border-b border-outline py-section">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="min-w-0 lg:col-span-4 flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-on-surface">
                • Scope of work
              </span>
            </RevealUp>

            <RevealUp delay={0.05} y={18}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {service.includedTitle}
              </h2>
            </RevealUp>

            <RevealUp delay={0.1} y={14}>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                {service.includedDescription}
              </p>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <ul className="border-t border-outline">
              {service.includedItems.map((item, idx) => (
                <li
                  key={item}
                  className="group relative overflow-hidden border-b border-outline"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-lime-soft/65 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />
                  <RevealUp delay={idx * 0.04} y={12}>
                    <div className="relative z-10 py-5 px-2 flex items-center gap-4">
                      <span className="w-7 h-7 rounded-full bg-lime text-on-lime flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                        <Check
                          className="w-4 h-4"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-title text-title-md text-on-surface">
                        {item}
                      </span>
                    </div>
                  </RevealUp>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
