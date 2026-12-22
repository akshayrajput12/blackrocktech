"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CAREER_DEPARTMENTS, CAREER_OPENINGS_DATA } from "@/data/career";
import type { CareerDepartment } from "@/types/about-career";
import {
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PILL_SPRING = { type: "spring", stiffness: 380, damping: 32 } as const;

interface CareerOpeningsSectionProps {
  activeDepartment: CareerDepartment;
  onSelectDepartment: (department: CareerDepartment) => void;
  onApplyRole: (roleValue: string) => void;
}

/**
 * Interactive department-filtered job openings list with lime hover sweeps
 * and one-click role prefill into the application form.
 */
export function CareerOpeningsSection({
  activeDepartment,
  onSelectDepartment,
  onApplyRole,
}: CareerOpeningsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const filteredOpenings = React.useMemo(
    () =>
      activeDepartment === "All"
        ? CAREER_OPENINGS_DATA.openings
        : CAREER_OPENINGS_DATA.openings.filter(
            (opening) => opening.department === activeDepartment
          ),
    [activeDepartment]
  );

  return (
    <section
      id="openings"
      className="bg-surface border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {CAREER_OPENINGS_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-secondary-text">
              {CAREER_OPENINGS_DATA.caption}
            </span>
          </div>
        </RevealUp>

        <div className="pb-10 border-b border-outline">
          <RevealUp delay={0.04} y={20}>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {CAREER_OPENINGS_DATA.headline}
            </h2>
          </RevealUp>

          <RevealUp delay={0.08} y={14}>
            <div
              role="tablist"
              aria-label="Filter career openings by department"
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {CAREER_DEPARTMENTS.map((dept) => {
                const isSelected = activeDepartment === dept;
                return (
                  <motion.button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectDepartment(dept)}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className={cn(
                      "relative rounded-full px-4 py-2 font-label text-label-md transition-[color,border-color,background-color] duration-state-change ease-state-change cursor-pointer",
                      isSelected
                        ? "text-on-primary border border-primary"
                        : "bg-surface-alt border border-outline text-on-surface hover:border-primary hover:bg-surface"
                    )}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="career-dept-pill"
                        aria-hidden="true"
                        transition={
                          shouldReduceMotion ? { duration: 0 } : PILL_SPRING
                        }
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    ) : null}
                    <span className="relative z-10">{dept}</span>
                  </motion.button>
                );
              })}
            </div>
          </RevealUp>
        </div>

        {filteredOpenings.length === 0 ? (
          <div className="mt-10 rounded-lg bg-surface-alt border border-outline p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="font-body text-body-md text-secondary-text text-pretty max-w-2xl">
              No sample openings listed in this discipline right now — submit a
              general application below or view all roles.
            </p>
            <Button
              type="button"
              variant="primary"
              onClick={() => onSelectDepartment("All")}
            >
              Show all roles
            </Button>
          </div>
        ) : (
          <div className="flex flex-col border-t border-outline mt-10">
            {filteredOpenings.map((opening, idx) => (
              <RevealUp key={opening.id} delay={idx * 0.04} y={14}>
                <article className="group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start lg:items-center py-7 px-4 border-b border-outline">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-lime/25 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />

                  <div className="relative z-10 min-w-0 lg:col-span-5 flex flex-col gap-2">
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {opening.title}
                    </h3>
                    <Badge variant="surface" className="w-fit text-label-sm">
                      {opening.statusTag}
                    </Badge>
                  </div>

                  <div className="relative z-10 min-w-0 lg:col-span-3 font-body text-body-md text-secondary-text">
                    {opening.practiceLabel}
                  </div>

                  <div className="relative z-10 min-w-0 lg:col-span-2 flex flex-col gap-0.5">
                    <span className="font-label text-label-md text-on-surface">
                      {opening.location}
                    </span>
                    <span className="font-label text-label-sm text-secondary-text">
                      {opening.schedule}
                    </span>
                  </div>

                  <div className="relative z-10 min-w-0 lg:col-span-2 flex lg:justify-end">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => onApplyRole(opening.roleSelectValue)}
                      className="group/btn"
                    >
                      <span>Apply</span>
                      <NorthEastArrow />
                    </Button>
                  </div>
                </article>
              </RevealUp>
            ))}
          </div>
        )}
      </PageContainer>
    </section>
  );
}
