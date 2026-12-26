"use client";

import * as React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, CheckCircle2, Handshake, X } from "lucide-react";
import { PageContainer } from "@/components/global/PageContainer";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { PARTNER_BIOCLINPHARM_DATA } from "@/data/home";

const emptySubscribe = () => () => {};

/**
 * Home section spotlighting BlackRock Tech's strategic alliance with BioClinPharm,
 * including external "Visit BioClinPharm ↗" links in both the section and modal.
 */
export function PartnerBioClinPharmSection() {
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { setScrollLocked } = useSmoothScroll();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const stageRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const leftHandX = useTransform(
    scrollYProgress,
    [0.05, 0.5, 0.95],
    shouldReduceMotion ? [0, 0, 0] : [-36, 0, -10]
  );
  const rightHandX = useTransform(
    scrollYProgress,
    [0.05, 0.5, 0.95],
    shouldReduceMotion ? [0, 0, 0] : [36, 0, 10]
  );
  const sealScale = useTransform(
    scrollYProgress,
    [0.15, 0.5, 0.85],
    shouldReduceMotion ? [1, 1, 1] : [0.88, 1.04, 0.96]
  );

  const openModal = () => setIsPopupOpen(true);
  const closeModal = React.useCallback(() => setIsPopupOpen(false), []);

  React.useEffect(() => {
    setScrollLocked(isPopupOpen);
    return () => {
      setScrollLocked(false);
    };
  }, [isPopupOpen, setScrollLocked]);

  React.useEffect(() => {
    if (!isPopupOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPopupOpen, closeModal]);

  return (
    <section
      id="partnership"
      aria-labelledby="partnership-heading"
      className="relative overflow-hidden bg-surface-dark text-on-forest border-y border-outline-dark py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px]"
        style={{
          background:
            "radial-gradient(45% 55% at 50% 50%, color-mix(in srgb, var(--palette-lime) 14%, transparent), transparent 72%)",
        }}
      />

      <PageContainer className="relative z-10">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-5">
          <RevealUp delay={0.05} y={20}>
            <h2
              id="partnership-heading"
              className="font-display text-[clamp(32px,4.8vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-forest text-balance"
            >
              {PARTNER_BIOCLINPHARM_DATA.headlinePrimary}{" "}
              <span className="font-serif italic font-normal text-lime">
                {PARTNER_BIOCLINPHARM_DATA.headlineAccent}
              </span>
            </h2>
          </RevealUp>

          <RevealUp delay={0.1} y={16}>
            <p className="font-body text-body-lg text-on-forest/75 text-pretty max-w-[46ch]">
              {PARTNER_BIOCLINPHARM_DATA.summary}
            </p>
          </RevealUp>
        </div>

        {/* Reaching Hands + Central Interactive Alliance Seal */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-6 sm:mt-8 mb-6 sm:mb-8 flex items-center justify-center min-h-[130px] sm:min-h-[175px] lg:min-h-[210px] max-w-5xl select-none"
        >
          <motion.div
            style={mounted && !shouldReduceMotion ? { x: leftHandX } : undefined}
            className="w-[46%] sm:w-[44%] -mr-7 sm:-mr-11 will-change-transform"
            aria-hidden="true"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/alliance-hand-left.svg"
              alt=""
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </motion.div>

          <motion.button
            type="button"
            onClick={openModal}
            style={mounted && !shouldReduceMotion ? { scale: sealScale } : undefined}
            aria-label={`Open BlackRock Tech and ${PARTNER_BIOCLINPHARM_DATA.partnerName} partnership details`}
            className="group relative z-20 flex h-24 w-24 sm:h-32 sm:w-32 shrink-0 items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-4 focus-visible:ring-offset-surface-dark"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-lime/40 bg-forest/90 shadow-[0_0_40px_-8px_rgba(217,249,157,0.45)] transition-all duration-state-change group-hover:scale-105 group-hover:border-lime group-hover:shadow-[0_0_56px_-4px_rgba(217,249,157,0.65)]"
            />
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
            >
              <defs>
                <path
                  id="alliance-seal-ring"
                  d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"
                />
              </defs>
              <text className="fill-lime/80 font-mono text-[8.3px] tracking-[0.22em] uppercase">
                <textPath href="#alliance-seal-ring" startOffset="0%">
                  {PARTNER_BIOCLINPHARM_DATA.badge.toUpperCase()} • ALLIANCE •
                </textPath>
              </text>
            </svg>

            <span className="relative flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-lime via-lime-bright to-emerald-glow text-on-lime shadow-inner transition-transform duration-state-change group-hover:scale-110">
              <Handshake className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.85} aria-hidden="true" />
            </span>
          </motion.button>

          <motion.div
            style={mounted && !shouldReduceMotion ? { x: rightHandX } : undefined}
            className="w-[46%] sm:w-[44%] -ml-7 sm:-ml-11 will-change-transform"
            aria-hidden="true"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/alliance-hand-right.svg"
              alt=""
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* 3 Compact Joint Capability Pillars */}
        <RevealUp delay={0.08} y={16}>
          <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {PARTNER_BIOCLINPHARM_DATA.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-outline-dark bg-forest/55 px-5 py-4 transition-colors duration-state-change hover:border-lime/50 hover:bg-forest/80"
              >
                <div className="font-title text-title-md text-lime">
                  {item.label}
                </div>
                <p className="mt-1 font-body text-body-md text-on-forest/75 text-pretty">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </RevealUp>

        {/* Centered Action Buttons (including external Partner Link) */}
        <RevealUp delay={0.12} y={14}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openModal}
              className="cta-pill cta-pill-lime inline-flex items-center gap-2.5 h-12 rounded-full bg-lime text-on-lime px-7 font-label text-label-md cursor-pointer transition-colors duration-state-change ease-state-change hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark motion-reduce:transition-none"
            >
              <span>{PARTNER_BIOCLINPHARM_DATA.openCardCta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <Link
              href="/services/enterprise-tech-and-clinical-systems"
              className="inline-flex items-center gap-2.5 h-12 rounded-full border border-outline-dark bg-transparent text-on-forest px-7 font-label text-label-md transition-colors duration-state-change ease-state-change hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark motion-reduce:transition-none"
            >
              <span>{PARTNER_BIOCLINPHARM_DATA.visitServicesCta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <a
              href={PARTNER_BIOCLINPHARM_DATA.partnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-12 rounded-full border border-lime/45 bg-forest/80 text-lime px-7 font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-lime hover:text-on-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark motion-reduce:transition-none"
            >
              <span>{PARTNER_BIOCLINPHARM_DATA.visitPartnerCta}</span>
            </a>
          </div>
        </RevealUp>
      </PageContainer>

      {/* Interactive BioClinPharm Partnership Popup Card */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bioclinpharm-modal-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-forest/75 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.95, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-lg bg-surface text-on-surface border border-outline shadow-2xl"
            >
              <div className="bg-forest text-on-forest px-6 sm:px-8 py-6 flex items-start justify-between gap-4 border-b border-outline-dark">
                <div className="flex flex-col gap-2">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-lime text-on-lime px-3.5 py-1 font-label text-label-sm uppercase tracking-wider">
                    <Handshake className="w-3.5 h-3.5" aria-hidden="true" />
                    {PARTNER_BIOCLINPHARM_DATA.modal.badge}
                  </span>
                  <h3
                    id="bioclinpharm-modal-title"
                    className="font-display text-headline-md text-on-forest"
                  >
                    {PARTNER_BIOCLINPHARM_DATA.modal.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close partnership modal"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-dark bg-primary text-on-forest cursor-pointer transition-colors duration-state-change hover:bg-lime hover:text-on-lime motion-reduce:transition-none"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <p className="font-body text-body-lg text-secondary-text text-pretty">
                  {PARTNER_BIOCLINPHARM_DATA.modal.subtitle}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-md bg-surface-alt border border-outline p-5 flex flex-col gap-3">
                    <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                      {PARTNER_BIOCLINPHARM_DATA.modal.blackrockTitle}
                    </span>
                    <ul className="flex flex-col gap-2.5">
                      {PARTNER_BIOCLINPHARM_DATA.modal.blackrockPillars.map(
                        (pillar) => (
                          <li
                            key={pillar}
                            className="flex items-start gap-2.5 font-body text-body-md text-on-surface"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-primary shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{pillar}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="rounded-md bg-lime/35 border border-outline p-5 flex flex-col gap-3">
                    <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                      {PARTNER_BIOCLINPHARM_DATA.modal.bioclinpharmTitle}
                    </span>
                    <ul className="flex flex-col gap-2.5">
                      {PARTNER_BIOCLINPHARM_DATA.modal.bioclinpharmPillars.map(
                        (pillar) => (
                          <li
                            key={pillar}
                            className="flex items-start gap-2.5 font-body text-body-md text-on-surface"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-primary shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{pillar}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                  <span className="font-label text-label-sm text-secondary-text">
                    {PARTNER_BIOCLINPHARM_DATA.modal.footerNote}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PARTNER_BIOCLINPHARM_DATA.modal.partnerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 rounded-full border border-primary/35 bg-lime/40 px-5 font-label text-label-sm uppercase tracking-wider text-on-lime transition-colors duration-state-change hover:bg-lime motion-reduce:transition-none"
                    >
                      <span>{PARTNER_BIOCLINPHARM_DATA.modal.visitPartnerAction}</span>
                    </a>
                    <Link
                      href="/services/enterprise-tech-and-clinical-systems"
                      onClick={closeModal}
                      className="inline-flex items-center gap-2 h-11 rounded-full border border-outline bg-surface px-5 font-label text-label-sm uppercase tracking-wider text-on-surface transition-colors duration-state-change hover:border-primary motion-reduce:transition-none"
                    >
                      <span>
                        {PARTNER_BIOCLINPHARM_DATA.modal.secondaryAction}
                      </span>
                    </Link>
                    <Link
                      href="/contact"
                      onClick={closeModal}
                      className="inline-flex items-center gap-2 h-11 rounded-full bg-primary text-on-primary px-6 font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change hover:bg-lime hover:text-on-lime motion-reduce:transition-none"
                    >
                      <span>
                        {PARTNER_BIOCLINPHARM_DATA.modal.primaryAction}
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
