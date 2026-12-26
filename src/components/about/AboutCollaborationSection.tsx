"use client";

import * as React from "react";
import { ABOUT_COLLABORATION_DATA } from "@/data/about";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Collaboration overview introducing BLACKROCK TECH and BioClinPharm
 * as complementary specialized partners.
 */
export function AboutCollaborationSection() {
  return (
    <section
      id="who-we-are"
      className="bg-surface border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={14}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-outline">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-on-surface">
                {ABOUT_COLLABORATION_DATA.eyebrow}
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-balance">
                <span className="block text-on-surface">
                  {ABOUT_COLLABORATION_DATA.headlinePrimary}
                </span>
                <span className="block text-muted">
                  {ABOUT_COLLABORATION_DATA.headlineSecondary}
                </span>
              </h2>
            </div>

            <Badge variant="lime" className="self-start lg:self-auto">
              {ABOUT_COLLABORATION_DATA.badge}
            </Badge>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12">
          {ABOUT_COLLABORATION_DATA.partners.map((partner, idx) => {
            const isForest = partner.variant === "forest";

            return (
              <div key={partner.name} className="min-w-0 lg:col-span-6 flex">
                <RevealUp delay={idx * 0.08} y={20} className="w-full flex">
                  <article
                    className={cn(
                      "group relative w-full overflow-hidden rounded-xl border p-8 lg:p-10 flex flex-col justify-between gap-8 transition-[border-color,transform] duration-state-change ease-state-change hover:-translate-y-0.5",
                      isForest
                        ? "bg-forest text-on-forest forest-grain border-outline-dark hover:border-lime/60"
                        : "bg-surface-alt text-on-surface border-outline hover:border-primary/40"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100",
                        isForest ? "bg-lime" : "bg-primary"
                      )}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={cn(
                          "font-label text-label-sm tabular-nums",
                          isForest ? "text-lime" : "text-secondary-text"
                        )}
                      >
                        {partner.number}
                      </span>
                      <Badge variant={isForest ? "darkOutline" : "surface"}>
                        {partner.statusPill}
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-4">
                      <h3
                        className={cn(
                          "font-display text-headline-lg-mobile lg:text-headline-md",
                          isForest ? "text-lime" : "text-on-surface"
                        )}
                      >
                        {partner.name}
                      </h3>
                      <p
                        className={cn(
                          "font-body text-body-lg text-pretty",
                          isForest ? "text-on-forest/90" : "text-secondary-text"
                        )}
                      >
                        {partner.description}
                      </p>
                      {partner.externalLink && (
                        <div>
                          <a
                            href={partner.externalLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-lime/45 bg-surface-dark/60 px-5 py-2 font-label text-label-sm text-lime transition-colors hover:bg-lime hover:text-on-lime"
                          >
                            <span>{partner.externalLink.label}</span>
                          </a>
                        </div>
                      )}
                    </div>

                    <div
                      className={cn(
                        "pt-6 border-t flex flex-wrap items-center justify-between gap-3 font-label text-label-sm",
                        isForest
                          ? "border-outline-dark text-on-forest/75"
                          : "border-outline text-secondary-text"
                      )}
                    >
                      <span>{partner.footerLeft}</span>
                      <span className={isForest ? "text-lime" : "text-on-surface"}>
                        {partner.footerRight}
                      </span>
                    </div>
                  </article>
                </RevealUp>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
