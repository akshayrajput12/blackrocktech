"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Handshake, X } from "lucide-react";
import { PageContainer } from "@/components/global/PageContainer";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { PARTNER_BIOCLINPHARM_DATA } from "@/data/home";

/**
 * Home section spotlighting BlackRock Tech's strategic partnership with BioClinPharm,
 * featuring an interactive popup card detailing joint software and clinical capabilities.
 */
export function PartnerBioClinPharmSection() {
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);
  const { setScrollLocked } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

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
      className="bg-surface-dark text-on-forest border-y border-outline-dark py-28 sm:py-36 lg:py-44"
    >
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content Column */}
          <div className="min-w-0 lg:col-span-7 flex flex-col gap-8">
            <RevealUp y={16}>
              <div className="flex flex-col gap-5">
                <span className="font-mono text-label-sm tracking-wider text-lime">
                  ## 06 — strategic alliance
                </span>

                <h2
                  id="partnership-heading"
                  className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-forest text-balance"
                >
                  Now partnered with{" "}
                  <span className="font-serif italic font-normal text-lime">
                    BioClinPharm.
                  </span>
                </h2>
              </div>
            </RevealUp>

            <RevealUp delay={0.06} y={16}>
              <p className="font-body text-body-lg text-on-forest/80 text-pretty max-w-[44ch]">
                {PARTNER_BIOCLINPHARM_DATA.summary}
              </p>
            </RevealUp>

            <RevealUp delay={0.12} y={14}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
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
              </div>
            </RevealUp>
          </div>

          {/* Right Clean Framed Image */}
          <div className="min-w-0 lg:col-span-5">
            <RevealUp delay={0.1} y={20}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-outline-dark bg-forest group">
                <Image
                  src={PARTNER_BIOCLINPHARM_DATA.image.src}
                  alt={PARTNER_BIOCLINPHARM_DATA.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 border-t border-outline-dark/70 bg-surface-dark/80 backdrop-blur-md flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-mono text-label-sm tracking-wider text-lime">
                      {PARTNER_BIOCLINPHARM_DATA.badge}
                    </span>
                    <span className="font-title text-title-md text-on-forest truncate">
                      {PARTNER_BIOCLINPHARM_DATA.modal.title}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={openModal}
                    aria-label="Open BioClinPharm partnership popup card"
                    className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-lime text-on-lime cursor-pointer transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime motion-reduce:transition-none motion-reduce:hover:scale-100"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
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
              className="relative w-full max-w-3xl rounded-lg bg-surface text-on-surface border border-outline shadow-2xl overflow-hidden"
            >
              {/* Modal Top Bar */}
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

              {/* Modal Body */}
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <p className="font-body text-body-lg text-secondary-text text-pretty">
                  {PARTNER_BIOCLINPHARM_DATA.modal.subtitle}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-md bg-surface-alt border border-outline p-5 flex flex-col gap-3">
                    <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                      BlackRock Tech Core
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
                      BioClinPharm Alliance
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

                {/* Modal Footer */}
                <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                  <span className="font-label text-label-sm text-secondary-text">
                    {PARTNER_BIOCLINPHARM_DATA.modal.footerNote}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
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
