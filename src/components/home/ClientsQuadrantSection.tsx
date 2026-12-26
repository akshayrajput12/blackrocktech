"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CLIENTS_QUADRANT_DATA } from "@/data/home";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Quadrant-pattern Clients & Sectors section fed from `CLIENTS_QUADRANT_DATA`.
 * Displays real permissioned client logos when provided in TS data, and strictly
 * avoids fictional client names or invented testimonials.
 */
export function ClientsQuadrantSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="bg-surface text-on-surface py-16 sm:py-20 lg:py-24 border-b border-outline"
    >
      <PageContainer>
        <div className="pb-12 border-b border-outline flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-on-surface">
                {CLIENTS_QUADRANT_DATA.eyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={22}>
              <h2
                id="clients-heading"
                className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-surface text-balance"
              >
                {CLIENTS_QUADRANT_DATA.headlinePrimary}{" "}
                <span className="font-serif italic font-normal text-primary">
                  {CLIENTS_QUADRANT_DATA.headlineAccent}
                </span>
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.1} y={14}>
            <div className="flex flex-col items-start lg:items-end gap-3">
              <p className="font-body text-body-md text-secondary-text max-w-[42ch] lg:text-right text-pretty">
                {CLIENTS_QUADRANT_DATA.subtitle}
              </p>
              <a
                href={CLIENTS_QUADRANT_DATA.partnerCallout.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-alt px-4 py-1.5 font-label text-label-sm text-primary transition-colors hover:border-primary hover:bg-lime"
              >
                <span>
                  {CLIENTS_QUADRANT_DATA.partnerCallout.label}:{" "}
                  {CLIENTS_QUADRANT_DATA.partnerCallout.name}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </RevealUp>
        </div>

        {/* 2x2 Industry Quadrant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-outline">
          {CLIENTS_QUADRANT_DATA.quadrants.map((quadrant, idx) => (
            <RevealUp
              key={quadrant.id}
              delay={idx * 0.05}
              y={18}
              className="flex"
            >
              <article
                className={`group relative w-full p-7 sm:p-9 flex flex-col justify-between gap-7 border-outline ${
                  idx % 2 === 0 ? "md:border-r" : ""
                } ${idx < 2 ? "border-b" : idx === 2 ? "border-b md:border-b-0" : ""}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif italic text-headline-md text-primary tabular-nums">
                      {quadrant.number}
                    </span>
                    <Badge variant="limeCompact">{quadrant.sector}</Badge>
                  </div>

                  <h3 className="font-display text-title-lg text-on-surface">
                    {quadrant.sector}
                  </h3>

                  <p className="font-body text-body-md text-secondary-text text-pretty">
                    {quadrant.summary}
                  </p>
                </div>

                {quadrant.logos.length > 0 ? (
                  <div className="pt-4 border-t border-outline flex flex-wrap items-center gap-4">
                    {quadrant.logos.map((logo) =>
                      logo.asset ? (
                        <Image
                          key={logo.name}
                          src={logo.asset.src}
                          alt={logo.name}
                          width={logo.asset.width}
                          height={logo.asset.height}
                          className="h-8 w-auto object-contain"
                        />
                      ) : (
                        <span
                          key={logo.name}
                          className="rounded-md border border-outline bg-surface-alt px-3 py-1.5 font-label text-label-sm text-on-surface"
                        >
                          {logo.name}
                        </span>
                      )
                    )}
                  </div>
                ) : (
                  <div className="pt-4 border-t border-outline flex flex-wrap gap-2">
                    {quadrant.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-outline bg-surface-alt px-3 py-1 font-label text-label-sm text-secondary-text"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
