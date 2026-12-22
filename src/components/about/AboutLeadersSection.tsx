"use client";

import * as React from "react";
import { User } from "lucide-react";
import { ABOUT_LEADERS_DATA } from "@/data/about";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Practice leaders grid with custom `View` cursor hover cue
 * and minimalist portrait placeholders.
 */
export function AboutLeadersSection() {
  return (
    <section
      id="leaders"
      className="bg-surface-alt border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={14}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-12 border-b border-outline">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-on-surface">
                {ABOUT_LEADERS_DATA.eyebrow}
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {ABOUT_LEADERS_DATA.headline}
              </h2>
            </div>

            <span className="font-label text-label-sm text-secondary-text">
              {ABOUT_LEADERS_DATA.caption}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
          {ABOUT_LEADERS_DATA.items.map((leader, idx) => (
            <div key={leader.role} className="min-w-0 flex">
              <RevealUp delay={idx * 0.06} y={20} className="w-full flex">
                <article
                  data-cursor="View"
                  className="group relative w-full overflow-hidden rounded-xl border border-outline bg-surface p-6 flex flex-col gap-5 transition-[border-color,transform] duration-state-change ease-state-change hover:border-primary/40 hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />

                  <div className="aspect-[4/3] w-full rounded-lg border border-outline bg-surface-alt flex flex-col items-center justify-center gap-2 text-muted transition-colors duration-state-change group-hover:border-primary/30 group-hover:text-on-surface">
                    <div className="w-11 h-11 rounded-full border border-outline bg-surface flex items-center justify-center">
                      <User className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <span className="font-label text-label-sm">
                      Portrait frame
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-title text-title-lg text-on-surface">
                        {leader.role}
                      </h3>
                      <div>
                        <Badge variant="limeCompact">{leader.nameStatus}</Badge>
                      </div>
                    </div>

                    <p className="font-body text-body-md text-secondary-text text-pretty">
                      {leader.bio}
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
