"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BRAND_CONFIG } from "@/data/site";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";

const SCRIBBLE_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];
const LABEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const COVER_DURATION_MS = 480;
const MIN_HOLD_MS = 220;
const REVEAL_DURATION_MS = 500;
const SAFETY_TIMEOUT_MS = 2600;

type TransitionPhase = "idle" | "covering" | "holding" | "revealing";

/**
 * Continuous back-and-forth organic scribble path in 0..100 viewBox space.
 * Paired with strokeWidth=34 and preserveAspectRatio="none", it guarantees
 * 100% full-bleed viewport coverage across mobile, tablet, and desktop.
 */
const SCRIBBLE_PATH =
  "M -20 -8 Q 50 -10 120 4 Q 50 18 -20 26 Q 50 38 120 48 Q 50 62 -20 72 Q 50 84 120 96 Q 50 108 -20 112";

function getRouteLabel(href: string): string {
  const path = href.split("?")[0]?.split("#")[0] ?? "/";
  if (path === "/" || path === "") return "Home";
  const segment = path.split("/").filter(Boolean)[0] ?? "";
  if (segment === "blog") return "Insights";
  if (segment === "career") return "Careers";
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

/**
 * Scribble Page Transition (Effect #2 from the reel, adapted to BlackRock Tech's palette):
 * - Intercepts internal route link clicks globally
 * - Draws an expressive, thick scribble brushstroke (lime edge + deep forest-dark fill)
 *   rapidly back-and-forth across the viewport to mask the outgoing page
 * - Navigates to the new route while covered
 * - Sweeps/erases the scribble away to reveal the new page underneath
 */
export function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const { setScrollLocked } = useSmoothScroll();

  const [phase, setPhase] = React.useState<TransitionPhase>("idle");
  const [targetLabel, setTargetLabel] = React.useState<string>("");

  const phaseRef = React.useRef<TransitionPhase>("idle");
  const startPathnameRef = React.useRef<string>(pathname);
  const holdStartRef = React.useRef<number>(0);

  const coverTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = React.useCallback(() => {
    if (coverTimerRef.current) clearTimeout(coverTimerRef.current);
    if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    coverTimerRef.current = null;
    revealTimerRef.current = null;
    doneTimerRef.current = null;
    safetyTimerRef.current = null;
  }, []);

  const updatePhase = React.useCallback((next: TransitionPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const beginReveal = React.useCallback(() => {
    if (phaseRef.current === "revealing" || phaseRef.current === "idle") return;
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    const elapsedHold = performance.now() - holdStartRef.current;
    const waitMs = Math.max(0, MIN_HOLD_MS - elapsedHold);

    revealTimerRef.current = setTimeout(() => {
      updatePhase("revealing");
      setScrollLocked(false);

      doneTimerRef.current = setTimeout(() => {
        updatePhase("idle");
      }, REVEAL_DURATION_MS + 40);
    }, waitMs);
  }, [setScrollLocked, updatePhase]);

  // Trigger reveal once Next.js pathname updates to the new route
  React.useEffect(() => {
    if (
      (phaseRef.current === "holding" || phaseRef.current === "covering") &&
      pathname !== startPathnameRef.current
    ) {
      if (phaseRef.current === "holding") {
        beginReveal();
      }
    }
  }, [pathname, beginReveal]);

  // Global capture-phase click interceptor for internal Next.js links
  React.useEffect(() => {
    if (shouldReduceMotion) return;

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.dataset.noTransition === "true"
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) return;
      if (
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (parsedUrl.origin !== window.location.origin) return;

      const nextPathWithSearch = `${parsedUrl.pathname}${parsedUrl.search}`;
      const currentPathWithSearch = `${window.location.pathname}${window.location.search}`;

      // Same page (e.g. hash scroll or current route click) -> let default handler run
      if (nextPathWithSearch === currentPathWithSearch) return;

      // Prevent instant jump and run Scribble transition
      event.preventDefault();

      if (phaseRef.current !== "idle") return;

      const destination = `${nextPathWithSearch}${parsedUrl.hash}`;
      clearTimers();

      startPathnameRef.current = pathname;
      setTargetLabel(getRouteLabel(parsedUrl.pathname));
      setScrollLocked(true);
      updatePhase("covering");

      router.prefetch(destination);

      coverTimerRef.current = setTimeout(() => {
        holdStartRef.current = performance.now();
        updatePhase("holding");
        router.push(destination);

        // Safety fallback so user is never stuck if route redirects back
        safetyTimerRef.current = setTimeout(() => {
          beginReveal();
        }, SAFETY_TIMEOUT_MS);
      }, COVER_DURATION_MS);
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      clearTimers();
      setScrollLocked(false);
    };
  }, [
    shouldReduceMotion,
    pathname,
    router,
    clearTimers,
    setScrollLocked,
    updatePhase,
    beginReveal,
  ]);

  if (shouldReduceMotion) {
    return null;
  }

  const isRevealing = phase === "revealing";

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <div
          key="scribble-page-transition"
          aria-hidden="true"
          className="fixed inset-0 z-[70] pointer-events-auto overflow-hidden select-none"
        >
          {/* Full-bleed responsive SVG scribble canvas */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full block"
          >
            {/* Leading lime accent brushstroke */}
            <motion.path
              d={SCRIBBLE_PATH}
              fill="none"
              stroke="var(--palette-lime)"
              strokeWidth="36"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, pathOffset: 0 }}
              animate={
                isRevealing
                  ? { pathLength: 0, pathOffset: 1 }
                  : { pathLength: 1, pathOffset: 0 }
              }
              transition={{
                duration: isRevealing
                  ? REVEAL_DURATION_MS / 1000
                  : COVER_DURATION_MS / 1000,
                ease: SCRIBBLE_EASE,
              }}
            />

            {/* Primary deep forest-dark scribble fill */}
            <motion.path
              d={SCRIBBLE_PATH}
              fill="none"
              stroke="var(--palette-surface-dark)"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, pathOffset: 0 }}
              animate={
                isRevealing
                  ? { pathLength: 0, pathOffset: 1 }
                  : { pathLength: 1, pathOffset: 0 }
              }
              transition={{
                duration: isRevealing
                  ? (REVEAL_DURATION_MS - 30) / 1000
                  : (COVER_DURATION_MS - 30) / 1000,
                delay: isRevealing ? 0 : 0.03,
                ease: SCRIBBLE_EASE,
              }}
            />
          </svg>

          {/* Subtle centered brand & route label while screen is masked */}
          <AnimatePresence>
            {phase === "holding" && (
              <motion.div
                key="scribble-label"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: LABEL_EASE }}
                className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-2 px-page-margin text-center"
              >
                <span className="font-label text-label-sm uppercase tracking-[0.22em] text-lime/80">
                  {BRAND_CONFIG.name}
                </span>
                <span className="font-display text-headline-lg-mobile sm:text-headline-lg text-lime tracking-tight">
                  {targetLabel}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
