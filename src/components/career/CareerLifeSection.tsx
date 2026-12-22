"use client";

import * as React from "react";
import Image from "next/image";
import { CAREER_LIFE_DATA } from "@/data/career";
import {
  ImageScaleReveal,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

/**
 * Four staggered workplace & research culture panels with contextual cursor cues.
 */
export function CareerLifeSection() {
  return (
    <section className="bg-surface-alt border-b border-outline py-section">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6">
            <span className="font-label text-label-md text-on-surface">
              {CAREER_LIFE_DATA.eyebrow}
            </span>
          </div>
        </RevealUp>

        <div className="pb-12 border-b border-outline">
          <RevealUp delay={0.04} y={20}>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {CAREER_LIFE_DATA.headline}
            </h2>
          </RevealUp>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start pt-12">
          {CAREER_LIFE_DATA.panels.map((panel, idx) => (
            <RevealUp
              key={panel.number}
              delay={idx * 0.06}
              y={20}
              className={cn("min-w-0", panel.staggered && "lg:mt-10")}
            >
              <figure data-cursor="Explore" className="group flex flex-col gap-3">
                <div className="rounded-lg overflow-hidden border border-outline bg-forest">
                  <ImageScaleReveal initialScale={1.06}>
                    <Image
                      data-scale-target
                      src={panel.asset.src}
                      alt={panel.asset.alt}
                      width={panel.asset.width}
                      height={panel.asset.height}
                      className="w-full h-[280px] sm:h-[320px] object-cover block transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.04]"
                    />
                  </ImageScaleReveal>
                </div>

                <figcaption className="font-label text-label-md text-on-surface tabular-nums">
                  {panel.number} · {panel.caption}
                </figcaption>
              </figure>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
