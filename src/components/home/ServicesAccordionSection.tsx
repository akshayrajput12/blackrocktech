"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  HOME_SERVICES_SECTION_DATA,
  SERVICES_DETAIL_DATA,
} from "@/data/services";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ACCORDION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CARD_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CARD_TILTS = [-1.8, 1.4, -1.2, 1.6, -1.5, 1.1, -1.3] as const;

/**
 * Light-polarity homepage services section fed exclusively from `@/data/services`.
 * Features the 5 core offerings first followed by the 7 engineering practices.
 */
export function ServicesAccordionSection() {
  const [openId, setOpenId] = React.useState<string | null>(
    SERVICES_DETAIL_DATA[0]?.id ?? null
  );
  const [activeServiceId, setActiveServiceId] = React.useState<string>(
    SERVICES_DETAIL_DATA[0]?.id ?? "staffing"
  );
  const [isStageHovered, setIsStageHovered] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = React.useMemo(() => {
    const idx = SERVICES_DETAIL_DATA.findIndex(
      (service) => service.id === activeServiceId
    );
    return idx >= 0 ? idx : 0;
  }, [activeServiceId]);

  const activeService =
    SERVICES_DETAIL_DATA[activeIndex] ?? SERVICES_DETAIL_DATA[0];

  const cardTilt =
    shouldReduceMotion || isStageHovered
      ? 0
      : CARD_TILTS[activeIndex % CARD_TILTS.length];

  const handleToggle = (id: string) => {
    setActiveServiceId(id);
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-label={HOME_SERVICES_SECTION_DATA.headline}
      className="bg-surface text-on-surface py-16 sm:py-20 lg:py-24 border-b border-outline"
    >
      <PageContainer>
        {/* Clean Editorial Header */}
        <div className="pb-12 border-b border-outline flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="min-w-0 flex flex-col gap-4">
            <RevealUp y={12}>
              <span className="font-label text-label-md text-on-surface">
                {HOME_SERVICES_SECTION_DATA.eyebrow}
              </span>
            </RevealUp>
            <RevealUp delay={0.05} y={24}>
              <h2 className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] max-w-[18ch] text-on-surface text-balance">
                {HOME_SERVICES_SECTION_DATA.headlinePrimary}{" "}
                <span className="font-serif italic font-normal text-primary">
                  {HOME_SERVICES_SECTION_DATA.headlineAccent}
                </span>{" "}
                {HOME_SERVICES_SECTION_DATA.headlineSuffix}
              </h2>
            </RevealUp>
          </div>

          <RevealUp delay={0.12} y={14}>
            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="font-body text-body-md text-secondary-text max-w-[44ch] lg:text-right text-pretty">
                {HOME_SERVICES_SECTION_DATA.description}
              </p>
              <Link
                href="/services"
                className="group/all inline-flex items-center gap-1.5 font-label text-label-lg text-primary border-b border-primary/35 pb-0.5 transition-colors duration-state-change ease-state-change hover:border-primary"
              >
                <span>{HOME_SERVICES_SECTION_DATA.allServicesLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-state-change ease-state-change group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/all:translate-x-0 motion-reduce:group-hover/all:translate-y-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </RevealUp>
        </div>

        {/* 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-14">
          {/* Left: Clean Editorial Index Rows (01 - 12) */}
          <div className="min-w-0 lg:col-span-6 border-b border-outline">
            {SERVICES_DETAIL_DATA.map((service, idx) => {
              const isOpen = openId === service.id;
              const isPreviewActive = activeService?.id === service.id;
              const indexNumeral =
                service.number.replace(/[()]/g, "") ||
                String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  className="group/row relative overflow-hidden border-t border-outline"
                >
                  {/* Smooth Left-to-Right Lime Hover Sweep */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 origin-left bg-lime transition-transform duration-sweep ease-accordion-expand motion-reduce:transition-none",
                      isOpen
                        ? "scale-x-100"
                        : "scale-x-0 group-hover/row:scale-x-100"
                    )}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`home-service-panel-${service.id}`}
                    onFocus={() => setActiveServiceId(service.id)}
                    onClick={() => handleToggle(service.id)}
                    className="relative z-10 flex w-full items-center justify-between gap-4 py-5 px-3 sm:px-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex min-w-0 items-baseline gap-3.5 sm:gap-5">
                      <span
                        className={cn(
                          "font-serif italic text-title-lg sm:text-headline-md leading-none tabular-nums shrink-0 transition-colors duration-state-change motion-reduce:transition-none",
                          isOpen
                            ? "text-on-lime"
                            : isPreviewActive
                              ? "text-primary group-hover/row:text-on-lime"
                              : "text-secondary-text group-hover/row:text-on-lime"
                        )}
                      >
                        {indexNumeral}
                      </span>
                      <div className="min-w-0 flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            "font-display text-title-md sm:text-title-lg transition-[color,transform] duration-state-change ease-state-change motion-reduce:transition-none",
                            isOpen
                              ? "text-on-lime"
                              : "text-on-surface group-hover/row:text-on-lime group-hover/row:translate-x-1 motion-reduce:group-hover/row:translate-x-0"
                          )}
                        >
                          {service.title}
                        </span>
                        {service.featured && (
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 font-mono text-[11px] leading-none transition-colors",
                              isOpen
                                ? "bg-forest text-on-forest"
                                : "bg-lime text-on-lime group-hover/row:bg-forest group-hover/row:text-on-forest"
                            )}
                          >
                            {HOME_SERVICES_SECTION_DATA.featuredBadgeLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 shrink-0 transition-[transform,color] duration-accordion-expand ease-accordion-expand motion-reduce:transition-none",
                        isOpen
                          ? "rotate-180 text-on-lime"
                          : "text-primary group-hover/row:text-on-lime"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`home-service-panel-${service.id}`}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.32,
                          ease: ACCORDION_EASE,
                        }}
                        className="relative z-10 overflow-hidden"
                      >
                        <div className="pb-6 pt-1 px-3 sm:px-4 flex flex-col gap-4 sm:pl-14">
                          <p className="font-body text-body-md text-on-lime/90 text-pretty max-w-xl">
                            {service.summary}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {service.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="darkOutline"
                                className="bg-forest text-on-forest border-forest text-[11px]"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Mobile-only inline preview image */}
                          <div className="lg:hidden rounded-xl overflow-hidden border border-primary/20 bg-forest">
                            <Image
                              src={service.heroAsset.src}
                              alt={service.heroAsset.alt}
                              width={service.heroAsset.width}
                              height={service.heroAsset.height}
                              className="w-full aspect-[4/3] object-cover block"
                            />
                          </div>

                          <div>
                            <Link
                              href={`/services/${service.slug}`}
                              className="group/link inline-flex items-center gap-1.5 font-label text-label-md text-on-lime border-b border-on-lime/40 pb-0.5 transition-colors duration-state-change hover:border-on-lime"
                            >
                              <span>Explore service</span>
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-state-change group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
                                strokeWidth={1.85}
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Archival Index Card Deck (Desktop) */}
          <div className="min-w-0 lg:col-span-6 hidden lg:flex lg:justify-center lg:sticky lg:top-28">
            <div
              className="relative w-full max-w-[390px]"
              onMouseEnter={() => setIsStageHovered(true)}
              onMouseLeave={() => setIsStageHovered(false)}
            >
              {/* Two Subtle Tilted Deck Backing Cards */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 rounded-2xl bg-surface-alt border border-outline transition-transform duration-state-change ease-state-change motion-reduce:transition-none",
                  shouldReduceMotion ? "rotate-0" : "-rotate-3"
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 rounded-2xl bg-surface-alt border border-outline transition-transform duration-state-change ease-state-change motion-reduce:transition-none",
                  shouldReduceMotion ? "rotate-0" : "rotate-2"
                )}
              />

              {/* Active Foreground Archival Index Card */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? { rotate: 0, y: 0, scale: 1 }
                    : isStageHovered
                      ? { rotate: 0, y: -8, scale: 1.03 }
                      : { rotate: cardTilt, y: 0, scale: 1 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: CARD_EASE }
                }
                className={cn(
                  "relative z-10 w-full rounded-2xl border-[1.5px] border-primary/25 bg-surface-alt p-5 pb-7 will-change-transform transition-shadow duration-state-change ease-state-change motion-reduce:transition-none",
                  isStageHovered && !shouldReduceMotion
                    ? "shadow-2xl"
                    : "shadow-lg"
                )}
              >
                {activeService && (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeService.id}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 10, scale: 0.985 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8, scale: 0.985 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.24,
                        ease: CARD_EASE,
                      }}
                      className="flex flex-col gap-5"
                    >
                      {/* Visual Asset Frame */}
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border-[1.5px] border-primary/20 bg-forest">
                        <Image
                          src={activeService.heroAsset.src}
                          alt={activeService.heroAsset.alt}
                          width={activeService.heroAsset.width}
                          height={activeService.heroAsset.height}
                          className={cn(
                            "w-full h-full object-cover block transition-transform duration-image-reveal ease-image-reveal motion-reduce:transition-none",
                            isStageHovered && !shouldReduceMotion
                              ? "scale-[1.04]"
                              : "scale-100"
                          )}
                        />
                      </div>

                      {/* Oversized Archival Numeral + Title + Concise Caption */}
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif italic text-headline-lg leading-none text-primary tabular-nums">
                            {activeService.number.replace(/[()]/g, "") ||
                              String(activeIndex + 1).padStart(2, "0")}
                          </span>
                          <Badge variant="limeCompact">{activeService.category}</Badge>
                        </div>
                        <h3 className="font-display font-medium text-title-lg text-on-surface text-balance">
                          {activeService.title}
                        </h3>
                        <p className="font-body text-body-md text-secondary-text text-pretty">
                          {activeService.heroCaption}
                        </p>
                      </div>

                      {/* Subtle Footer Action */}
                      <div className="pt-4 border-t border-outline">
                        <Link
                          href={`/services/${activeService.slug}`}
                          className="group/spec inline-flex items-center justify-between w-full font-label text-label-md text-primary transition-colors duration-state-change hover:text-forest"
                        >
                          <span>Open specification</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-state-change group-hover/spec:translate-x-0.5 group-hover/spec:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/spec:translate-x-0 motion-reduce:group-hover/spec:translate-y-0"
                            strokeWidth={1.85}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
