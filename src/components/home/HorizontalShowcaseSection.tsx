"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { HORIZONTAL_REEL_DATA } from "@/data/home";
import { PageContainer } from "@/components/global/PageContainer";
import { NorthEastArrow } from "@/components/global/MotionPrimitives";

const REEL_SERVICE_ROUTES: Record<string, string> = {
  "01": "/services/full-stack-software-development",
  "02": "/services/ui-ux-product-design",
  "03": "/services/data-science-and-ai-engineering",
  "04": "/services/cloud-infrastructure-and-devops",
  "05": "/services/enterprise-tech-and-clinical-systems",
};

gsap.registerPlugin(ScrollTrigger);

/**
 * Dark pinned horizontal scrolling showcase (`.reel`):
 * - Desktop (`>= 768px`, motion enabled): pins `100svh`, scrubs horizontal track
 *   with progress bar, live `01 / 05` counter, outlined numerals, and `xPercent`
 *   parallax image scrub.
 * - Mobile (`< 768px`) & reduced-motion: cleanly stacks cards inside
 *   `PageContainer` bounds with zero horizontal overflow.
 */
export function HorizontalShowcaseSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const progressRef = React.useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();
  const router = useRouter();

  React.useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || shouldReduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - section.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.5,
          fastScrollEnd: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: 1 / (HORIZONTAL_REEL_DATA.items.length - 1),
          start: "top top",
          end: () => `+=${Math.round(getDistance() * 0.65)}`,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              HORIZONTAL_REEL_DATA.items.length - 1,
              Math.max(
                0,
                Math.round(
                  self.progress * (HORIZONTAL_REEL_DATA.items.length - 1)
                )
              )
            );
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      const images = gsap.utils.toArray<HTMLElement>("[data-reel-img]", track);
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest("[data-reel-card]") ?? img,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        window.cancelAnimationFrame(rafId);
      };
    });

    return () => {
      mm.revert();
    };
  }, [shouldReduceMotion]);

  const totalStr = String(HORIZONTAL_REEL_DATA.items.length).padStart(2, "0");
  const currentStr = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering and Capabilities Showcase"
      className="relative w-full bg-surface-dark text-on-forest overflow-hidden border-y border-outline-dark"
    >
      {/* Desktop Top Chrome: Progress Bar + Live Counter (pinned horizontal mode) */}
      {!shouldReduceMotion && (
        <div className="hidden md:block absolute inset-x-0 top-0 z-20 pt-10 pointer-events-none">
          <PageContainer className="flex flex-col gap-3.5">
            <div className="flex items-center justify-end gap-4">
              <span className="font-mono text-label-sm tracking-wider text-on-forest/80 tabular-nums">
                <span className="text-lime">{currentStr}</span> / {totalStr}
              </span>
            </div>
            <div className="h-[2px] w-full bg-outline-dark/70 overflow-hidden rounded-full">
              <div
                ref={progressRef}
                className="h-full w-full origin-left bg-lime"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </PageContainer>
        </div>
      )}

      {/* Stacked Header: Mobile always, plus Desktop when reduced-motion is active */}
      <div className={shouldReduceMotion ? "pt-20 pb-10" : "md:hidden pt-20 pb-10"}>
        <PageContainer className="flex flex-col gap-4">
          <h2 className="font-display text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.035em] text-on-forest max-w-[16ch] text-balance">
            {HORIZONTAL_REEL_DATA.headline}
          </h2>
        </PageContainer>
      </div>

      {/* Track: Horizontal flex on md+ when motion enabled; PageContainer stack otherwise */}
      <div
        ref={trackRef}
        className={
          shouldReduceMotion
            ? "w-full max-w-[var(--token-container-max)] mx-auto px-page-margin flex flex-col gap-8 pb-24"
            : "w-full max-w-[var(--token-container-max)] mx-auto px-page-margin flex flex-col gap-8 pb-24 md:max-w-none md:mx-0 md:px-0 md:pb-0 md:flex-row md:gap-0 md:w-max md:h-[100svh]"
        }
      >
        {HORIZONTAL_REEL_DATA.items.map((item) => {
          const targetHref = REEL_SERVICE_ROUTES[item.number] ?? "/services";
          return (
          <article
            key={item.number}
            data-reel-card
            data-cursor="Explore"
            onClick={() => router.push(targetHref)}
            className={
              shouldReduceMotion
                ? "group/reel relative w-full min-h-[440px] md:min-h-[520px] rounded-lg border border-outline-dark flex items-end overflow-hidden cursor-pointer"
                : "group/reel relative w-full min-h-[440px] rounded-lg border border-outline-dark md:w-screen md:h-full md:shrink-0 md:min-h-0 md:rounded-none md:border-0 md:border-r md:border-outline-dark flex items-end overflow-hidden cursor-pointer"
            }
          >
            {/* Full-Bleed Artwork with Horizontal Parallax on Desktop */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
                data-reel-img
                src={item.asset.src}
                alt={item.asset.alt}
                width={item.asset.width}
                height={item.asset.height}
                className={`w-full h-full object-cover block saturate-90 ${
                  shouldReduceMotion
                    ? ""
                    : "md:w-[116%] md:-ml-[8%] md:max-w-none transition-transform duration-image-reveal ease-image-reveal group-hover/reel:scale-[1.03]"
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/70 to-surface-dark/40"
              />
            </div>

            {/* Card Content Aligned to PageContainer */}
            <div
              className={
                shouldReduceMotion
                  ? "relative z-10 w-full p-7 sm:p-10 lg:p-14"
                  : "relative z-10 w-full p-7 sm:p-10 md:px-0 md:pt-32 md:pb-20"
              }
            >
              <div
                className={`w-full max-w-[var(--token-container-max)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end ${
                  shouldReduceMotion ? "" : "md:px-page-margin"
                }`}
              >
                <div className="min-w-0 lg:col-span-8 flex flex-col gap-5">
                  <span className="inline-flex w-fit items-center rounded-full border border-lime/30 bg-forest/70 px-3.5 py-1 font-mono text-label-sm tracking-wider text-lime">
                    {`${item.number} · ${item.category}`}
                  </span>
                  <h3 className="max-w-[14ch] font-display text-[clamp(32px,4.4vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-forest text-balance">
                    {item.title}
                  </h3>
                  <p className="max-w-[34ch] font-body text-body-lg text-on-forest/80 text-pretty">
                    {item.description}
                  </p>
                </div>

                <div className="min-w-0 lg:col-span-4 flex flex-wrap lg:flex-col items-end justify-between lg:justify-end gap-6 pt-2 lg:pt-0">
                  <span
                    aria-hidden="true"
                    className="font-serif italic text-[clamp(64px,8.5vw,132px)] leading-[0.84] tracking-tight reel-num-stroke tabular-nums select-none"
                  >
                    {item.number}
                  </span>
                  <Link
                    href={targetHref}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-lime px-6 font-label text-label-md text-on-lime transition-transform duration-state-change ease-state-change hover:scale-[1.03] group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark cursor-pointer motion-reduce:transition-none"
                  >
                    <span>Explore service</span>
                    <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover/reel:translate-x-0.5 group-hover/reel:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/reel:translate-x-0 motion-reduce:group-hover/reel:translate-y-0" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
