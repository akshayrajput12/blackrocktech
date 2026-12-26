"use client";

import * as React from "react";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Building2,
  CloudCog,
  Code2,
  Database,
  FileCode2,
  Palette,
  ShieldCheck,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetailItem } from "@/types/service";
import { NorthEastArrow, RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ServiceDetailRelatedSectionProps {
  service: ServiceDetailItem;
  relatedServices: ServiceDetailItem[];
}

const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  staffing: Users,
  "consulting-managed-services": Briefcase,
  "clinical-data-management": Database,
  "sas-programming": FileCode2,
  biostatistics: BarChart3,
  "full-stack": Code2,
  "ui-ux-design": Palette,
  "data-science-ai": BarChart3,
  "mobile-apps": Smartphone,
  "cloud-devops": CloudCog,
  "enterprise-clinical": Building2,
  "qa-security": ShieldCheck,
};

export function ServiceDetailRelatedSection({
  service,
  relatedServices,
}: ServiceDetailRelatedSectionProps) {
  return (
    <>
      <section className="bg-surface border-b border-outline py-16">
        <PageContainer className="flex flex-col gap-8">
          <RevealUp y={12}>
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                • Tools &amp; standards
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Platforms, regulatory frameworks &amp; core capabilities.
              </h2>
            </div>
          </RevealUp>
          <RevealUp delay={0.06} y={14}>
            <div className="flex flex-wrap gap-3">
              {service.tools.primary.map((tool) => (
                <Badge key={tool} variant="lime">{tool}</Badge>
              ))}
              {service.tools.secondary.map((tool) => (
                <Badge key={tool} variant="surface">{tool}</Badge>
              ))}
            </div>
          </RevealUp>
        </PageContainer>
      </section>

      <section className="bg-surface-alt border-b border-outline py-section">
        <PageContainer>
          <RevealUp y={12}>
            <div className="mb-10 pb-6 border-b border-outline flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">• Related services</span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  Continue exploring capabilities.
                </h2>
              </div>
              <Button variant="linkUnderline" className="group/btn" asChild>
                <Link href="/services">
                  <span>View all services</span>
                  <NorthEastArrow />
                </Link>
              </Button>
            </div>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedServices.map((item, idx) => {
              const Icon = SERVICE_ICON_MAP[item.id] ?? Code2;
              return (
                <RevealUp key={item.id} delay={idx * 0.05} y={18} className="min-w-0">
                  <Link
                    href={`/services/${item.slug}`}
                    data-cursor="View"
                    className="group relative h-full overflow-hidden rounded-lg bg-surface border border-outline p-7 flex flex-col justify-between gap-6 transition-[border-color,box-shadow] duration-state-change ease-state-change hover:border-primary/40 hover:shadow-md"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                    />
                    <div className="flex flex-col gap-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-10 h-10 rounded-md bg-lime text-on-lime border border-on-lime/15 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                        </span>
                        <span className="font-label text-label-md text-secondary-text tabular-nums">{item.number}</span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <h3 className="font-title text-title-lg text-on-surface transition-colors duration-state-change group-hover:text-primary">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-secondary-text text-pretty">{item.summary}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4 pt-2">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="limeCompact">{tag}</Badge>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-outline flex items-center justify-between gap-3 font-label text-label-md text-on-surface">
                        <span>Explore service</span>
                        <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </RevealUp>
              );
            })}
          </div>
        </PageContainer>
      </section>
    </>
  );
}
