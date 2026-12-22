"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { ABOUT_PROCESS_REEL_DATA } from "@/data/about";
import { PageContainer } from "@/components/global/PageContainer";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger pinned horizontal reel for the 5-step clinical delivery process
 * on desktop (`>= 768px`) with crisp framed cards and `.reel-num-stroke` numerals.
 * Stacks vertically on mobile (`< 768px`) and when reduced motion is enabled.
 */
export function AboutProcessReelSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const progressRef = React.useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || shouldReduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          start: "top top",
          end: () => `+=${Math.max(getDistance(), 600)}`,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              ABOUT_PROCESS_REEL_DATA.steps.length - 1,
              Math.floor(self.progress * ABOUT_PROCESS_REEL_DATA.steps.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [shouldReduceMotion]);

  const totalStr = String(ABOUT_PROCESS_REEL_DATA.steps.length).padStart(
    2,
    "0"
  );
  const currentStr = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      aria-label="Clinical Delivery Workflow"
      className="relative w-full bg-forest text-on-forest forest-grain overflow-hidden border-b border-outline-dark"
    >
      {/* Desktop Top Chrome: Progress Hairline + Headline + Live Counter */}
      {!shouldReduceMotion && (
        <div className="hidden md:block absolute inset-x-0 top-0 z-20 pt-10 pointer-events-none">
          <PageContainer className="flex flex-col gap-5">
            <div className="h-[2px] w-full bg-outline-dark overflow-hidden rounded-full">
              <div
                ref={progressRef}
                className="h-full w-full origin-left bg-lime"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <div className="flex items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-lime">
                  {ABOUT_PROCESS_REEL_DATA.eyebrow}
                </span>
                <h2 className="font-display text-headline-lg text-on-forest text-balance">
                  {ABOUT_PROCESS_REEL_DATA.headline}
                </h2>
              </div>

              <span className="font-label text-title-lg text-lime tabular-nums">
                {currentStr}{" "}
                <span className="text-on-forest/65">/ {totalStr}</span>
              </span>
            </div>
          </PageContainer>
        </div>
      )}

      {/* Mobile & Reduced-Motion Header */}
      <div className={cn("pt-16 pb-8", !shouldReduceMotion && "md:hidden")}>
        <PageContainer className="flex flex-col gap-3">
          <span className="font-label text-label-md text-lime">
            {ABOUT_PROCESS_REEL_DATA.eyebrow}
          </span>
          <h2 className="font-display text-display-lg-mobile text-on-forest text-balance">
            {ABOUT_PROCESS_REEL_DATA.headline}
          </h2>
        </PageContainer>
      </div>

      {/* Track: Horizontal framed cards on md+ when motion enabled, stacked on mobile */}
      <div
        ref={trackRef}
        className={cn(
          "flex flex-col gap-5 px-page-margin pb-16",
          !shouldReduceMotion &&
            "md:flex-row md:w-max md:h-[100svh] md:items-center md:gap-8 md:pt-36 md:pb-12 md:pl-[max(20px,4vw)] md:pr-[16vw]"
        )}
      >
        {ABOUT_PROCESS_REEL_DATA.steps.map((step) => (
          <article
            key={step.number}
            className={cn(
              "rounded-lg bg-primary/80 border border-outline-dark p-8 lg:p-12 flex flex-col justify-between gap-10 transition-colors duration-state-change hover:border-lime/50",
              !shouldReduceMotion &&
                "md:w-[min(68vw,780px)] md:min-h-[380px] md:shrink-0"
            )}
          >
            <div className="flex items-start justify-between gap-6">
              <span className="block font-display text-[clamp(64px,8vw,112px)] leading-[0.88] tracking-tighter reel-num-stroke tabular-nums">
                {step.number}
              </span>
              <span className="rounded-full border border-outline-dark bg-forest/70 px-3.5 py-1 font-label text-label-sm text-lime tabular-nums">
                Step {step.number} / {totalStr}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-forest text-balance">
                {step.title}
              </h3>
              <p className="font-body text-body-lg text-on-forest/85 max-w-2xl text-pretty">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
