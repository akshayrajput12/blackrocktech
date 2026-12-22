"use client";

import * as React from "react";
import { CONTACT_PAGE_DATA } from "@/data/contact";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

/**
 * Contact page hero with eyebrow bar, collaboration note, and split headline.
 */
export function ContactHeroSection() {
  return (
    <section className="bg-surface pt-16 pb-12 border-b border-outline">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {CONTACT_PAGE_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-secondary-text">
              {CONTACT_PAGE_DATA.collaborationBadge}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 min-w-0">
            <RevealUp delay={0.04} y={24}>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-balance">
                <span className="block text-on-surface">
                  {CONTACT_PAGE_DATA.headlinePrimary}
                </span>
                <span className="block text-muted">
                  {CONTACT_PAGE_DATA.headlineSecondary}
                </span>
              </h1>
            </RevealUp>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <RevealUp delay={0.1} y={18}>
              <p className="font-body text-body-lg text-secondary-text text-pretty">
                {CONTACT_PAGE_DATA.description}
              </p>
            </RevealUp>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
