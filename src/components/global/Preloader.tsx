"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND_CONFIG } from "@/data/site";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";

const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const WIPE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const GLYPH_COUNT = 5;

function MonogramGlyph({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <rect
            x="16"
            y="16"
            width="88"
            height="88"
            rx="16"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle cx="44" cy="44" r="6" fill="currentColor" />
          <circle cx="76" cy="44" r="6" fill="currentColor" />
          <circle cx="44" cy="76" r="6" fill="currentColor" />
          <circle cx="76" cy="76" r="6" fill="currentColor" />
          <path
            d="M44 44L76 76M76 44L44 76"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <path
            d="M32 24C56 42 64 78 88 96M88 24C64 42 56 78 32 96"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line x1="40" y1="38" x2="80" y2="38" stroke="currentColor" strokeWidth="2" />
          <line x1="48" y1="60" x2="72" y2="60" stroke="currentColor" strokeWidth="2" />
          <line x1="40" y1="82" x2="80" y2="82" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <circle cx="60" cy="60" r="40" stroke="currentColor" strokeWidth="2.5" />
          <path
            d="M24 72C40 72 44 36 60 36C76 36 80 72 96 72"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <polygon
            points="60,16 100,38 100,82 60,104 20,82 20,38"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <polygon
            points="60,34 82,47 82,73 60,86 38,73 38,47"
            fill="currentColor"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <path
            d="M34 24H66C79 24 88 32 88 43C88 51 83 57 74 60C84 62 90 69 90 79C90 91 80 98 66 98H34V24ZM49 54H64C70 54 74 50 74 44C74 39 70 36 64 36H49V54ZM49 85H65C72 85 76 82 76 76C76 70 72 66 65 66H49V85Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}

/**
 * Bushkoppies-inspired preloader:
 * - Hard-cutting geometric brand glyphs
 * - Left-to-right clipped wordmark reveal
 * - Oversized bottom-left zero-padded tabular counter (000 -> 100)
 * - Bottom-right uppercase studio status tag
 * - Upward polygon clip-path curtain exit
 */
export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const { setScrollLocked } = useSmoothScroll();
  const [phase, setPhase] = React.useState<"glyphs" | "wordmark" | "exiting" | "done">(
    "glyphs"
  );
  const [glyphIdx, setGlyphIdx] = React.useState(0);
  const [percent, setPercent] = React.useState(0);

  React.useEffect(() => {
    if (shouldReduceMotion) {
      setScrollLocked(false);
      return;
    }

    setScrollLocked(true);

    const startTime = performance.now();
    const countDurationMs = 1750;
    let rafId = 0;

    const updateCounter = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / countDurationMs, 1);
      const eased =
        ratio < 0.5
          ? 2 * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      setPercent(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(updateCounter);
      }
    };

    rafId = requestAnimationFrame(updateCounter);

    const glyphInterval = setInterval(() => {
      setGlyphIdx((prev) => (prev + 1) % GLYPH_COUNT);
    }, 180);

    const wordmarkTimer = setTimeout(() => {
      clearInterval(glyphInterval);
      setPhase("wordmark");
    }, 1050);

    const exitTimer = setTimeout(() => {
      setPhase("exiting");
    }, 1850);

    const doneTimer = setTimeout(() => {
      setPhase("done");
      setScrollLocked(false);
    }, 2700);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(glyphInterval);
      clearTimeout(wordmarkTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      setScrollLocked(false);
    };
  }, [shouldReduceMotion, setScrollLocked]);

  if (shouldReduceMotion || phase === "done") {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      animate={
        phase === "exiting"
          ? { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }
          : { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
      }
      transition={{ duration: 0.85, ease: CURTAIN_EASE }}
      className="fixed inset-0 z-[60] bg-surface-dark text-lime flex flex-col justify-between p-page-margin overflow-hidden select-none"
    >
      {/* Top Row Subtle Status */}
      <div className="flex items-center justify-between gap-4 opacity-70">
        <span className="font-label text-label-sm uppercase tracking-wider text-on-forest">
          {BRAND_CONFIG.name}
        </span>
        <span className="font-label text-label-sm uppercase tracking-wider text-lime">
          {BRAND_CONFIG.collaborationBadge}
        </span>
      </div>

      {/* Center Stage: Hard-Cutting Glyphs -> Left-to-Right Clipped Wordmark */}
      <div className="relative flex items-center justify-center flex-1">
        {phase === "glyphs" ? (
          <div className="w-[min(28vw,180px)] aspect-square text-lime">
            <MonogramGlyph index={glyphIdx} />
          </div>
        ) : (
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.55, ease: WIPE_EASE }}
            className="flex flex-col items-center text-center gap-2"
          >
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-lime tracking-tight">
              {BRAND_CONFIG.name}
            </span>
            <span className="font-label text-label-sm uppercase tracking-wider text-on-forest/80">
              {BRAND_CONFIG.tagline}
            </span>
          </motion.div>
        )}
      </div>

      {/* Bottom Bar: Oversized Counter Left + Status Tag Right */}
      <div className="flex items-end justify-between gap-6">
        <span className="font-display text-[clamp(64px,14vw,180px)] leading-[0.82] tracking-tighter text-lime tabular-nums">
          {String(percent).padStart(3, "0")}
        </span>

        <div className="flex flex-col items-end gap-1 text-right pb-2">
          <span className="font-label text-label-sm uppercase tracking-wider text-on-forest/75">
            Clinical Data Science
          </span>
          <span className="font-label text-label-sm uppercase tracking-wider text-lime/90">
            Initializing Experience
          </span>
        </div>
      </div>
    </motion.div>
  );
}
