"use client";

import * as React from "react";
import { Compass, Cpu, Layers, Rocket, ShieldCheck } from "lucide-react";
import { PROCESS_DATA } from "@/data/home";
import { PageContainer } from "@/components/global/PageContainer";
import { StepStack, type Step } from "@/components/ui/step-stack";

const STEP_ICONS = [Compass, Layers, Cpu, ShieldCheck, Rocket] as const;

const STEP_DELIVERABLES: string[][] = [
  ["Architecture Blueprint", "Tech Stack & Scope", "Sprint Roadmap"],
  ["Figma Design Tokens", "Interactive Prototypes", "Component Specs"],
  ["Next.js & Python APIs", "Cloud & ETL Pipelines", "AI Workflows"],
  ["Automated E2E Suites", "WCAG & Load Audits", "Security Hardening"],
  ["Zero-Downtime CI/CD", "Live Telemetry", "Ongoing Iteration"],
];

const PROCESS_STEPS: Step[] = PROCESS_DATA.steps.map((step, i) => {
  const Icon = STEP_ICONS[i] ?? Rocket;
  const deliverables = STEP_DELIVERABLES[i] ?? [];

  return {
    label: `Step ${step.number} of ${PROCESS_DATA.steps.length}: ${step.title}. ${step.description}`,
    content: (
      <div className="h-full w-full bg-[var(--step-bg,var(--palette-surface))] text-[var(--step-ink,var(--palette-on-surface))] ring-1 ring-inset ring-outline [container-type:size]">
        <div className="flex h-full flex-col px-[8cqw] pt-[8.5cqw] pb-[7.5cqw]">
          {/* Top row: big step numeral + subtle stage icon */}
          <div className="flex items-start justify-between gap-[4cqw]">
            <span className="font-display text-[26cqw] leading-[0.78] font-light tracking-[-0.07em] text-[var(--step-accent,var(--palette-primary))] tabular-nums">
              {step.number}
            </span>
            <span className="flex h-[11cqw] w-[11cqw] shrink-0 items-center justify-center rounded-full border border-[var(--step-track,var(--palette-outline))] text-[var(--step-accent,var(--palette-primary))]">
              <Icon className="h-[5.2cqw] w-[5.2cqw]" strokeWidth={1.75} />
            </span>
          </div>

          <h3 className="mt-auto font-display text-[8.2cqw] leading-[1.04] font-medium tracking-[-0.035em] text-balance">
            {step.title}
          </h3>

          <p className="mt-[2.2cqw] font-body text-[4.2cqw] leading-[1.36] text-[var(--step-mute,var(--palette-secondary-text))] text-pretty">
            {step.description}
          </p>

          {/* Compact deliverable pills */}
          <div className="mt-[3.5cqw] flex flex-wrap gap-[1.5cqw]">
            {deliverables.map((d) => (
              <span
                key={d}
                className="rounded-full border border-[var(--step-track,var(--palette-outline))] px-[2.6cqw] py-[0.8cqw] font-mono text-[3.1cqw] leading-none text-[var(--step-mute,var(--palette-secondary-text))]"
              >
                {d}
              </span>
            ))}
          </div>

          {/* Progress track: one segment per stage, filled up to this card */}
          <span className="mt-[5.5cqw] flex gap-[1.6cqw]" aria-hidden="true">
            {PROCESS_DATA.steps.map((_, j) => (
              <span
                key={j}
                className="h-[1.1cqw] flex-1 rounded-full"
                style={{
                  background:
                    j <= i
                      ? "var(--step-accent, var(--palette-primary))"
                      : "var(--step-track, var(--palette-outline))",
                }}
              />
            ))}
          </span>
        </div>
      </div>
    ),
  };
});

/**
 * Scroll-pinned card-stack storyboard detailing BlackRock Tech's five-stage delivery cadence.
 */
export function ProcessSection() {
  return (
    <StepStack
      id="process"
      aria-labelledby="process-heading"
      steps={PROCESS_STEPS}
      marquee="How We Ship"
      length={4.5}
      tint="var(--palette-primary)"
      tintInk="var(--palette-on-primary)"
      curl={110}
      bounce={0.5}
      className="bg-surface-alt text-on-surface border-b border-outline"
      marqueeClassName="font-display text-[clamp(4.5rem,12vw,12rem)] leading-none font-light tracking-[-0.045em] text-primary/10"
    >
      {/* Subtle ambient lime/forest glow + film grain under the marquee & deck */}
      <div className="pointer-events-none absolute inset-0 bg-surface-alt brt-film-grain" />
      <div
        className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[68svh]"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 100%, color-mix(in srgb, var(--palette-lime) 48%, transparent), color-mix(in srgb, var(--palette-lime) 14%, transparent) 50%, transparent 80%)",
        }}
      />

      {/* Editorial Section Header pinned cleanly at the top of the viewport */}
      <div className="pointer-events-none relative z-10 pt-16 sm:pt-20 lg:pt-24">
        <PageContainer>
          <div className="flex flex-col gap-3 sm:gap-4">
            <h2
              id="process-heading"
              className="font-display text-[clamp(28px,4vw,56px)] leading-[1.02] tracking-[-0.035em] text-on-surface text-balance"
            >
              Five deliberate{" "}
              <span className="font-serif italic font-normal text-primary">
                stages.
              </span>
            </h2>
          </div>
        </PageContainer>
      </div>
    </StepStack>
  );
}
