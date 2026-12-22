"use client";

import * as React from "react";
import { ABOUT_VALUES_DATA } from "@/data/about";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

/**
 * Four numbered core values grid with highlighted Collaboration card
 * and left-to-right top sweep accent on hover.
 */
export function AboutValuesSection() {
  return (
    <section className="bg-surface-alt border-b border-outline py-section">
      <PageContainer>
        <RevealUp y={14}>
          <div className="flex flex-col gap-3 pb-12 border-b border-outline">
            <span className="font-label text-label-md text-on-surface">
              {ABOUT_VALUES_DATA.eyebrow}
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {ABOUT_VALUES_DATA.headline}
            </h2>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
          {ABOUT_VALUES_DATA.items.map((item, idx) => {
            const isHighlighted = Boolean(item.highlighted);

            return (
              <div key={item.number} className="min-w-0 flex">
                <RevealUp delay={idx * 0.06} y={20} className="w-full flex">
                  <article
                    className={cn(
                      "group relative w-full overflow-hidden rounded-xl border p-7 flex flex-col justify-between gap-10 transition-[border-color,transform] duration-state-change ease-state-change hover:-translate-y-0.5",
                      isHighlighted
                        ? "bg-lime text-on-lime border-on-lime/15 hover:border-on-lime/35"
                        : "bg-surface text-on-surface border-outline hover:border-primary/40"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                    />

                    <span
                      className={cn(
                        "font-label text-label-md tabular-nums",
                        isHighlighted ? "text-on-lime/80" : "text-secondary-text"
                      )}
                    >
                      {item.number}
                    </span>

                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-headline-md">
                        {item.title}
                      </h3>
                      <p
                        className={cn(
                          "font-body text-body-md text-pretty",
                          isHighlighted
                            ? "text-on-lime/90"
                            : "text-secondary-text"
                        )}
                      >
                        {item.description}
                      </p>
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
