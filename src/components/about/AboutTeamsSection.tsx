"use client";

import * as React from "react";
import { ABOUT_TEAMS_DATA } from "@/data/about";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Functional delivery disciplines grid with left-to-right lime sweep hover.
 */
export function AboutTeamsSection() {
  return (
    <section className="bg-surface border-b border-outline py-section">
      <PageContainer>
        <RevealUp y={14}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-12 border-b border-outline">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-on-surface">
                {ABOUT_TEAMS_DATA.eyebrow}
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {ABOUT_TEAMS_DATA.headline}
              </h2>
            </div>

            <span className="font-label text-label-sm text-secondary-text">
              {ABOUT_TEAMS_DATA.caption}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
          {ABOUT_TEAMS_DATA.items.map((team, idx) => (
            <div key={team.number} className="min-w-0 flex">
              <RevealUp delay={idx * 0.04} y={18} className="w-full flex">
                <article className="group relative w-full overflow-hidden rounded-xl border border-outline bg-surface-alt p-6 flex flex-col justify-between gap-8 transition-colors duration-state-change hover:border-primary/40">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-lime/25 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="font-label text-label-md text-secondary-text tabular-nums">
                      {team.number}
                    </span>
                    <Badge variant="limeCompact">{team.badge}</Badge>
                  </div>

                  <div className="relative z-10 flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-on-surface">
                      {team.title}
                    </h3>
                    <p className="font-body text-label-sm text-secondary-text text-pretty">
                      {team.focus}
                    </p>
                  </div>
                </article>
              </RevealUp>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
