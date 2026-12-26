"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SERVICES_DETAIL_DATA, SERVICES_PAGE_DATA } from "@/data/services";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ServicesListSectionProps {
  onEnquireService?: (serviceTitle: string) => void;
}

const ACCORDION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Interactive 12-service editorial accordion (5 featured core offerings first,
 * followed by 7 engineering practices) with left-to-right lime sweep.
 */
export function ServicesListSection({
  onEnquireService,
}: ServicesListSectionProps) {
  const [openId, setOpenId] = React.useState<string | null>(
    SERVICES_DETAIL_DATA[0]?.id ?? null
  );
  const shouldReduceMotion = useReducedMotion();

  const toggleRow = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section
      id="services-list"
      className="bg-forest text-on-forest py-section forest-grain border-b border-outline-dark"
    >
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12">
          <div className="min-w-0 lg:col-span-8 flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-lime">
                {SERVICES_PAGE_DATA.architectureEyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={22}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-forest text-balance">
                {SERVICES_PAGE_DATA.architectureHeadline}
              </h2>
            </RevealUp>
          </div>
          <div className="min-w-0 lg:col-span-4 lg:text-right">
            <RevealUp delay={0.1} y={14}>
              <p className="font-body text-body-md text-on-forest/80 text-pretty">
                {SERVICES_PAGE_DATA.architectureCaption}
              </p>
            </RevealUp>
          </div>
        </div>

        <div className="border-b border-outline-dark">
          {SERVICES_DETAIL_DATA.map((service) => {
            const isOpen = openId === service.id;
            return (
              <div key={service.id} className="group relative overflow-hidden border-t border-outline-dark px-4 sm:px-6">
                <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0 origin-left bg-lime transition-transform duration-sweep ease-accordion-expand", isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                <span aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 left-0 w-1 origin-top bg-primary transition-transform duration-sweep ease-accordion-expand", isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100")} />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => toggleRow(service.id)}
                  className="relative z-10 flex w-full items-center justify-between gap-6 py-7 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                    <span
                      className={cn(
                        "font-label text-label-md tabular-nums shrink-0 transition-colors duration-state-change",
                        isOpen ? "text-on-lime" : "text-lime group-hover:text-on-lime"
                      )}
                    >
                      {service.number}
                    </span>
                    <div className="min-w-0 flex flex-wrap items-center gap-3">
                      <span
                        className={cn(
                          "font-headline text-title-lg sm:text-headline-md transition-[color,transform] duration-state-change ease-state-change",
                          isOpen
                            ? "text-on-lime"
                            : "text-on-forest group-hover:text-on-lime group-hover:translate-x-1"
                        )}
                      >
                        {service.title}
                      </span>
                      {service.featured && (
                        <Badge
                          variant={isOpen ? "darkOutline" : "limeCompact"}
                          className={cn(
                            "transition-colors duration-state-change",
                            isOpen
                              ? "bg-forest text-on-forest border-forest"
                              : "group-hover:bg-forest group-hover:text-on-forest group-hover:border-forest"
                          )}
                        >
                          Core
                        </Badge>
                      )}
                    </div>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-6 w-6 shrink-0 transition-[transform,color] duration-accordion-expand ease-accordion-expand",
                      isOpen ? "rotate-180 text-on-lime" : "text-lime group-hover:text-on-lime"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: ACCORDION_EASE }}
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="pb-7 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="min-w-0 lg:col-span-6 flex flex-col gap-5">
                          <p
                            className={cn(
                              "font-body text-body-md text-pretty transition-colors duration-state-change",
                              isOpen ? "text-on-lime/90" : "text-on-forest/90 group-hover:text-on-lime/90"
                            )}
                          >
                            {service.summary}
                          </p>
                          <div className="flex flex-wrap items-center gap-4">
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={(e) => e.stopPropagation()}
                              className={cn(
                                "group/link inline-flex items-center gap-1.5 font-label text-label-md border-b pb-0.5 transition-colors duration-state-change",
                                isOpen
                                  ? "text-on-lime border-on-lime/40 hover:border-on-lime"
                                  : "text-lime border-lime/40 group-hover:text-on-lime group-hover:border-on-lime/40"
                              )}
                            >
                              <span>Explore service</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-state-change group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                            </Link>
                            {onEnquireService && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEnquireService(service.title);
                                }}
                                className={cn(
                                  "rounded-full border px-4 py-1.5 font-label text-label-sm cursor-pointer transition-colors duration-state-change",
                                  isOpen
                                    ? "border-on-lime/25 bg-forest text-on-forest hover:bg-primary"
                                    : "border-lime/30 bg-primary/60 text-lime group-hover:bg-forest group-hover:text-on-forest"
                                )}
                              >
                                Enquire
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="min-w-0 lg:col-span-6 flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="limeCompact"
                              className={cn(
                                "transition-colors duration-state-change",
                                isOpen
                                  ? "bg-forest text-on-forest border-forest hover:bg-primary"
                                  : "bg-lime text-on-lime group-hover:bg-forest group-hover:text-on-forest group-hover:border-forest"
                              )}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
