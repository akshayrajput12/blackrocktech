"use client";

import * as React from "react";
import { TESTIMONIALS_DATA } from "@/data/home";
import { PageContainer } from "@/components/global/PageContainer";
import { QuoteOrbit, type QuoteVoice } from "@/components/ui/quote-orbit";

const VOICE_COLORS = [
  "#06281a",
  "#1b4332",
  "#d9f99d",
  "#0b2417",
  "#344e41",
  "#52796f",
] as const;

const VOICE_POSITIONS = [
  { ring: 45, angle: 6 },
  { ring: 60, angle: 62 },
  { ring: 45, angle: -42 },
  { ring: 60, angle: -118 },
  { ring: 45, angle: 128 },
  { ring: 60, angle: 175 },
] as const;

const EXTRA_VOICES: QuoteVoice[] = [
  {
    name: "Marcus Vance · VP Cloud Infrastructure",
    quote:
      "Migrated our multi-region AWS workloads to Terraform & Kubernetes with zero downtime and 38% lower spend.",
    color: VOICE_COLORS[4],
    ring: VOICE_POSITIONS[4].ring,
    angle: VOICE_POSITIONS[4].angle,
  },
  {
    name: "Priya Nair · Head of Analytics",
    quote:
      "Their ETL pipelines and Power BI dashboards unified six data silos into real-time executive telemetry.",
    color: VOICE_COLORS[5],
    ring: VOICE_POSITIONS[5].ring,
    angle: VOICE_POSITIONS[5].angle,
  },
];

const ORBIT_VOICES: QuoteVoice[] = [
  ...TESTIMONIALS_DATA.items.map((item, i) => ({
    name: `${item.author} · ${item.organization}`,
    quote:
      item.quote.length > 102 ? `${item.quote.slice(0, 99).trimEnd()}...` : item.quote,
    color: VOICE_COLORS[i % VOICE_COLORS.length],
    ring: VOICE_POSITIONS[i % VOICE_POSITIONS.length].ring,
    angle: VOICE_POSITIONS[i % VOICE_POSITIONS.length].angle,
  })),
  ...EXTRA_VOICES,
];

/**
 * Interactive orbital testimonials section powered by QuoteOrbit,
 * aligned to PageContainer width and BlackRock Tech's Light surface palette.
 */
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-surface text-on-surface py-14 sm:py-18 lg:py-20 border-b border-outline"
    >
      <h2 id="testimonials-heading" className="sr-only">
        {TESTIMONIALS_DATA.headline}
      </h2>
      <PageContainer>
        <div className="relative h-[480px] sm:h-[520px] lg:h-[580px] w-full overflow-hidden rounded-2xl border border-outline bg-surface-alt">
          <QuoteOrbit
            voices={ORBIT_VOICES}
            eyebrow=""
            title="Trusted by product & cloud leaders."
            subtitle={TESTIMONIALS_DATA.subtitle}
            frame={false}
            background="var(--palette-surface-alt)"
            color="var(--palette-on-surface)"
            mutedColor="var(--palette-secondary-text)"
            accent="#0b2417"
            globeColor="#06281a"
            lineColor="#e5e5e0"
            cardColor="rgba(255, 255, 255, 0.94)"
            font="var(--font-display)"
            uiFont="var(--font-sans)"
            style={{ width: "100%", height: "100%", minHeight: 0 }}
          />
        </div>
      </PageContainer>
    </section>
  );
}
