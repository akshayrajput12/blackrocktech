"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_LEADERS_DATA } from "@/data/about";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Confirmed leadership section at `/about#leadership`.
 * Renders only leaders with `status === "confirmed"` and only fields present in TS data.
 */
export function AboutLeadersSection() {
  if (ABOUT_LEADERS_DATA.items.length === 0) {
    return null;
  }

  return (
    <section
      id="leadership"
      className="bg-surface-alt border-b border-outline py-section"
    >
      <span id="leaders" className="sr-only" aria-hidden="true" />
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-12 max-w-5xl">
          {ABOUT_LEADERS_DATA.items.map((leader, idx) => (
            <div key={leader.id} className="min-w-0 flex">
              <RevealUp delay={idx * 0.06} y={20} className="w-full flex">
                <article
                  data-cursor="View"
                  className="group relative w-full overflow-hidden rounded-2xl border border-outline bg-surface flex flex-col transition-[border-color,transform] duration-state-change ease-state-change hover:border-primary/40 hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />

                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-outline bg-forest">
                    {leader.photo ? (
                      <Image
                        src={leader.photo.src}
                        alt={leader.photo.alt}
                        width={leader.photo.width}
                        height={leader.photo.height}
                        className="h-full w-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="h-full w-full bg-lime text-on-lime flex items-center justify-center font-display text-display-lg">
                        {leader.name.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-transparent to-transparent"
                    />
                    {leader.organization && (
                      <div className="absolute left-5 bottom-4">
                        <Badge variant="limeCompact">{leader.organization}</Badge>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col gap-3 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-headline-md text-on-surface">
                        {leader.name}
                      </h3>
                      <span className="font-serif italic text-title-md text-primary tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="font-label text-label-lg text-secondary-text">
                      {leader.role}
                    </p>

                    {leader.bio && (
                      <p className="font-body text-body-md text-secondary-text text-pretty">
                        {leader.bio}
                      </p>
                    )}

                    {leader.linkedin && (
                      <div className="pt-2 border-t border-outline">
                        <a
                          href={leader.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:underline"
                        >
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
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
