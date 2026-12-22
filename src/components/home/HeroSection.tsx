"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HERO_DATA } from "@/data/home";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
  SplitHeadlineReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PANEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MANIFESTO_NOTES = [
  "full-stack platforms, design systems & applied AI.",
  "strategically partnered with BioClinPharm.",
  "global delivery across India & USA.",
] as const;

function LiveStudioClocks() {
  const [times, setTimes] = React.useState<{ ist: string; est: string } | null>(
    null
  );

  React.useEffect(() => {
    const update = () => {
      const now = new Date();
      const ist = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      const est = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      setTimes({ ist, est });
    };

    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);

  if (!times) {
    return (
      <span className="font-mono text-label-sm text-secondary-text tabular-nums">
        BLR / HYD · US HUBS
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 font-mono text-label-sm text-secondary-text tabular-nums">
      <span
        className="w-1.5 h-1.5 rounded-full bg-primary motion-safe:animate-pulse"
        aria-hidden="true"
      />
      <span>BLR {times.ist} IST</span>
      <span className="text-muted" aria-hidden="true">
        ·
      </span>
      <span>PA / OH {times.est} EST</span>
    </span>
  );
}

function StudioOpticalEye() {
  const pillRef = React.useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const clipId = React.useId();

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frameId: number | null = null;

    const updateEye = (clientX: number, clientY: number) => {
      const el = pillRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist === 0) {
        el.style.setProperty("--eye-x", "0px");
        el.style.setProperty("--eye-y", "0px");
        return;
      }

      const maxDistance = 240;
      const magnitude = Math.min(1, dist / maxDistance) * 4;
      const clampedX = Math.max(-4, Math.min(4, (dx / dist) * magnitude));
      const clampedY = Math.max(-4, Math.min(4, (dy / dist) * magnitude));

      el.style.setProperty("--eye-x", `${clampedX.toFixed(2)}px`);
      el.style.setProperty("--eye-y", `${clampedY.toFixed(2)}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const { clientX, clientY } = event;
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        updateEye(clientX, clientY);
        frameId = null;
      });
    };

    const resetEye = () => {
      const el = pillRef.current;
      if (!el) return;
      el.style.setProperty("--eye-x", "0px");
      el.style.setProperty("--eye-y", "0px");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", resetEye);
    window.addEventListener("blur", resetEye);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", resetEye);
      window.removeEventListener("blur", resetEye);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className="inline-flex items-center rounded-full border border-outline bg-surface-alt px-2.5 py-1 text-primary select-none"
      style={
        {
          "--eye-x": "0px",
          "--eye-y": "0px",
        } as React.CSSProperties
      }
    >
      <svg viewBox="0 0 36 22" className="h-4 w-7" fill="none">
        <defs>
          <clipPath id={clipId}>
            <path d="M2.5 11C6.5 4.8 11.9 2.2 18 2.2C24.1 2.2 29.5 4.8 33.5 11C29.5 17.2 24.1 19.8 18 19.8C11.9 19.8 6.5 17.2 2.5 11Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <circle
            cx="18"
            cy="11"
            r="6.4"
            className="fill-lime stroke-primary/30"
            strokeWidth="1"
          />
          <g
            className="motion-reduce:transform-none"
            style={{
              transform:
                "translate3d(var(--eye-x, 0px), var(--eye-y, 0px), 0)",
              transition: "transform 110ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <circle cx="18" cy="11" r="2.6" className="fill-primary" />
            <circle cx="19" cy="10" r="0.85" className="fill-surface" />
          </g>
        </g>
        <path
          d="M2.5 11C6.5 4.8 11.9 2.2 18 2.2C24.1 2.2 29.5 4.8 33.5 11C29.5 17.2 24.1 19.8 18 19.8C11.9 19.8 6.5 17.2 2.5 11Z"
          className="stroke-primary/85"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

  const focusPanel = HERO_DATA.panels.find((panel) => panel.type === "focus");
  const photoPanel = HERO_DATA.panels.find((panel) => panel.type === "image");
  const slides = focusPanel?.type === "focus" ? focusPanel.slides : [];

  const [slideIndex, setSlideIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  React.useEffect(() => {
    if (shouldReduceMotion || isHovered || slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, isHovered, slides.length]);

  const activeSlide = slides[slideIndex] ?? slides[0];

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      scrollTo(href);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-72px)] bg-surface brt-film-grain flex flex-col justify-between pt-8 pb-10 lg:pt-12 lg:pb-12"
    >
      <PageContainer className="relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Quiet HUD Line */}
        <RevealUp y={10}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-label-sm tracking-wider text-secondary-text">
              ## 00 — blackrock tech
            </span>

            <div className="flex items-center gap-3">
              <StudioOpticalEye />
              <a
                href="#partnership"
                onClick={(event) => handleAnchor(event, "#partnership")}
                className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-alt px-3.5 py-1 font-mono text-label-sm tracking-wide text-primary hover:border-primary hover:bg-lime hover:text-on-lime transition-colors duration-state-change"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{HERO_DATA.collaboration}</span>
              </a>
            </div>
          </div>
        </RevealUp>

        {/* Upper Monumental Headline */}
        <div className="py-8 lg:py-12">
          <h1 className="font-display text-[clamp(44px,7.2vw,116px)] leading-[0.96] tracking-[-0.045em] text-balance">
            <span className="flex flex-wrap items-baseline gap-x-[0.22em] text-on-surface">
              <SplitHeadlineReveal text="Full-stack" delay={0.04} />
              <span className="font-serif italic font-normal text-primary">
                <SplitHeadlineReveal text="software," delay={0.12} />
              </span>
            </span>
            <span className="flex flex-wrap items-baseline gap-x-[0.22em]">
              <span className="text-muted">
                <SplitHeadlineReveal text="UI/UX &" delay={0.2} />
              </span>
              <span className="font-serif italic font-normal text-on-surface">
                <SplitHeadlineReveal text="data science." delay={0.28} />
              </span>
            </span>
          </h1>

          <div className="mt-7 lg:mt-9 flex flex-col gap-6">
            <RevealUp delay={0.16} y={16}>
              <p className="max-w-[38ch] font-body text-body-lg text-secondary-text text-pretty">
                {HERO_DATA.description}
              </p>
            </RevealUp>

            <RevealUp delay={0.22} y={14}>
              <div className="flex flex-wrap items-center gap-6">
                <MagneticWrap>
                  <Button asChild variant="primary" className="group/btn">
                    <a
                      href={HERO_DATA.primaryCta.href}
                      onClick={(e) => handleAnchor(e, HERO_DATA.primaryCta.href)}
                    >
                      <span>{HERO_DATA.primaryCta.label}</span>
                      <NorthEastArrow />
                    </a>
                  </Button>
                </MagneticWrap>

                <Button
                  asChild
                  variant="linkUnderline"
                  className="group/btn text-secondary-text border-outline hover:text-on-surface hover:border-on-surface"
                >
                  <a
                    href={HERO_DATA.secondaryCta.href}
                    onClick={(e) =>
                      handleAnchor(e, HERO_DATA.secondaryCta.href)
                    }
                  >
                    <span>{HERO_DATA.secondaryCta.label}</span>
                    <NorthEastArrow />
                  </a>
                </Button>
              </div>
            </RevealUp>
          </div>
        </div>

        {/* Lower Spacious Asymmetric Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-8 border-t border-outline/70">
          {/* Left: Monospace Manifesto Notes & Live Clocks */}
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp delay={0.18} y={14}>
              <ul className="flex flex-col gap-2">
                {MANIFESTO_NOTES.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 font-mono text-label-sm sm:text-label-md leading-[1.55] text-secondary-text"
                  >
                    <span
                      className="text-primary select-none shrink-0"
                      aria-hidden="true"
                    >
                      &gt;
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </RevealUp>

            <RevealUp delay={0.24} y={10}>
              <div className="pt-1">
                <LiveStudioClocks />
              </div>
            </RevealUp>
          </div>

          {/* Right: 2 Curated Floating Archival Panels + Quiet Scroll Cue */}
          <div className="min-w-0 lg:col-span-7 flex items-end justify-between lg:justify-end gap-8">
            <div className="flex items-end gap-5 sm:gap-7">
              {/* Main Interactive Spotlight Archival Card */}
              {activeSlide && (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 20, rotate: -1.5 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate: shouldReduceMotion ? 0 : -1.5,
                  }}
                  transition={{ duration: 0.55, delay: 0.14, ease: PANEL_EASE }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          rotate: 0,
                          y: -6,
                          transition: { duration: 0.28, ease: PANEL_EASE },
                        }
                  }
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % slides.length)
                  }
                  role="button"
                  tabIndex={0}
                  data-cursor="Cycle"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSlideIndex((prev) => (prev + 1) % slides.length);
                    }
                  }}
                  aria-label={`Cycle highlighted capability: ${activeSlide.title}`}
                  className="group/spotlight w-full max-w-[320px] sm:w-[320px] rounded-2xl border border-outline bg-surface-alt p-6 shadow-md cursor-pointer transition-shadow duration-surface-enter ease-surface-enter hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline">
                    <span className="font-mono text-label-sm tracking-wide text-primary">
                      {activeSlide.serviceCategory}
                    </span>
                    <span className="font-mono text-label-sm text-muted tabular-nums">
                      {isHovered ? "paused" : activeSlide.step}
                    </span>
                  </div>

                  <div className="py-5 min-h-[164px] flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlide.step}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, y: -8 }
                        }
                        transition={{ duration: 0.3, ease: PANEL_EASE }}
                        className="flex flex-col gap-2.5"
                      >
                        <h2 className="font-title text-title-lg text-on-surface text-balance">
                          {activeSlide.title}
                        </h2>
                        <p className="font-body text-body-md text-secondary-text text-pretty line-clamp-3">
                          {activeSlide.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {activeSlide.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-outline bg-surface px-2.5 py-0.5 font-mono text-label-sm text-secondary-text"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-outline">
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {slides.map((s, sIdx) => (
                        <button
                          key={s.step}
                          type="button"
                          aria-label={`Show spotlight slide ${sIdx + 1}`}
                          onClick={() => setSlideIndex(sIdx)}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-state-change cursor-pointer",
                            sIdx === slideIndex
                              ? "w-5 bg-primary"
                              : "w-1.5 bg-outline hover:bg-muted"
                          )}
                        />
                      ))}
                    </div>

                    <a
                      href="#services"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAnchor(e, "#services");
                      }}
                      aria-label="Explore all services"
                      className="inline-flex items-center gap-1 font-mono text-label-sm text-primary hover:opacity-75 transition-opacity"
                    >
                      <span>services</span>
                      <NorthEastArrow className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}

              {/* Paired Floating Photography Frame */}
              {photoPanel && photoPanel.type === "image" && (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 24, rotate: 1.8 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate: shouldReduceMotion ? 0 : 1.8,
                  }}
                  transition={{ duration: 0.55, delay: 0.22, ease: PANEL_EASE }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          rotate: 0,
                          y: -6,
                          transition: { duration: 0.28, ease: PANEL_EASE },
                        }
                  }
                  onClick={() => scrollTo("#services")}
                  role="button"
                  tabIndex={0}
                  data-cursor="Explore"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      scrollTo("#services");
                    }
                  }}
                  aria-label={`${photoPanel.eyebrow}: ${photoPanel.caption}`}
                  className="hidden sm:block group/photo w-[196px] xl:w-[216px] rounded-2xl border border-outline bg-surface-alt p-2.5 shadow-md cursor-pointer transition-shadow duration-surface-enter ease-surface-enter hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-forest">
                    <Image
                      src={photoPanel.asset.src}
                      alt={photoPanel.asset.alt}
                      width={photoPanel.asset.width}
                      height={photoPanel.asset.height}
                      priority
                      className="w-full h-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover/photo:scale-[1.04]"
                    />
                  </div>
                  <div className="px-1 pt-2.5 pb-1">
                    <span className="block font-mono text-label-sm text-primary truncate">
                      {photoPanel.eyebrow}
                    </span>
                    <span className="block font-body text-label-sm text-secondary-text truncate mt-0.5">
                      {photoPanel.caption}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quiet Bottom-Right Scroll Hairline */}
            <a
              href="#about"
              onClick={(e) => handleAnchor(e, "#about")}
              aria-label="Scroll to Who we are"
              className="hidden sm:flex flex-col items-center gap-2 font-mono text-label-sm text-muted hover:text-on-surface transition-colors duration-state-change"
            >
              <span>scroll</span>
              <span className="h-8 w-px bg-outline" aria-hidden="true" />
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
