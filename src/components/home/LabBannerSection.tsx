"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { SITE_VIDEOS } from "@/data/assets";
import { PageContainer } from "@/components/global/PageContainer";

/**
 * Light editorial cinema-stage video showcase placed after AboutSection:
 * - Viewport-gated playback: plays with audio while visible, pauses when scrolled
 *   out of view, and resumes from the exact timestamp on re-entry.
 * - Falls back gracefully to muted playback if browser autoplay policy blocks
 *   unmuted play before user interaction, with an explicit Sound toggle.
 */
export function LabBannerSection() {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const userPausedRef = React.useRef(false);
  const [isPaused, setIsPaused] = React.useState(true);
  const [isMuted, setIsMuted] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(4% 4% 4% 4% round 24px)", "inset(0% 0% 0% 0% round 20px)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  React.useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!stage || !video) return;

    const tryPlayWithAudio = async () => {
      if (userPausedRef.current) return;
      try {
        video.muted = isMuted;
        await video.play();
      } catch {
        // Browser blocked unmuted autoplay before user gesture: fall back to muted
        video.muted = true;
        setIsMuted(true);
        await video.play().catch(() => {});
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void tryPlayWithAudio();
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    io.observe(stage);
    return () => io.disconnect();
  }, [isMuted]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      video.muted = isMuted;
      void video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
        void video.play().catch(() => {});
      });
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !isMuted;
    video.muted = next;
    setIsMuted(next);
  };

  return (
    <section
      aria-label="BlackRock Tech Studio Motion Showcase"
      className="relative w-full bg-surface text-on-surface py-16 sm:py-20 lg:py-24 border-b border-outline"
    >
      <PageContainer>
        {/* Editorial Section Header */}
        <div className="mb-10 lg:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-surface max-w-[16ch] text-balance">
              Software craft,{" "}
              <span className="font-serif italic font-normal text-primary">
                design
              </span>{" "}
              &amp; applied AI.
            </h2>
          </div>

          <p className="max-w-[28ch] font-body text-body-md text-secondary-text shrink-0 lg:text-right">
            Studio motion reel — plays in view, pauses as you scroll past.
          </p>
        </div>

        {/* GPU-Composited Video Cinema Stage */}
        <div ref={stageRef} className="relative">
          <motion.div
            data-cursor="Watch"
            style={shouldReduceMotion ? undefined : { clipPath, scale }}
            className={`relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[76vh] overflow-hidden rounded-[20px] bg-surface-dark border border-outline shadow-lg ${
              shouldReduceMotion ? "" : "will-change-transform"
            }`}
          >
            {/* Top Scroll-Linked Progress Bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-outline-dark/60"
            >
              <motion.div
                className="h-full w-full origin-left bg-lime"
                style={{ scaleX: shouldReduceMotion ? 1 : scrollYProgress }}
              />
            </div>

            <video
              ref={videoRef}
              src={SITE_VIDEOS.studioShowcase.src}
              poster={SITE_VIDEOS.studioShowcase.poster}
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              onPlay={() => setIsPaused(false)}
              onPause={() => setIsPaused(true)}
              className="absolute inset-0 h-full w-full object-cover block"
            />

            {/* Contrast Scrim for HUD & Caption Legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-surface-dark/80 via-surface-dark/15 to-transparent"
            />

            {/* Bottom Caption & Floating Playback + Audio Controls */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6 md:p-8 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
              <div className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-surface-dark/80 backdrop-blur-md border border-outline-dark px-4 py-2 text-on-forest shadow-sm max-w-full">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isPaused ? "bg-muted" : "bg-lime"
                  }`}
                />
                <span className="font-mono text-label-sm tracking-wider text-on-forest/90 truncate">
                  Cloud, Data &amp; Product Engineering
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute studio audio" : "Mute studio audio"}
                  aria-pressed={!isMuted}
                  className="inline-flex items-center gap-2 rounded-full bg-surface-dark/85 backdrop-blur-md border border-outline-dark px-3.5 py-2 font-mono text-label-sm tracking-wider text-on-forest shadow-sm transition-colors duration-state-change ease-state-change hover:border-lime/50 hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime cursor-pointer motion-reduce:transition-none"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      <span className="hidden sm:inline">Muted</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                      <span className="hidden sm:inline">Sound On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={
                    isPaused
                      ? "Play studio motion film"
                      : "Pause studio motion film"
                  }
                  aria-pressed={isPaused}
                  className="inline-flex items-center gap-2 rounded-full bg-surface-dark/85 backdrop-blur-md border border-outline-dark px-4 py-2 font-mono text-label-sm tracking-wider text-on-forest shadow-sm transition-colors duration-state-change ease-state-change hover:border-lime/50 hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark cursor-pointer motion-reduce:transition-none"
                >
                  {isPaused ? (
                    <>
                      <Play
                        className="h-3.5 w-3.5 text-lime fill-lime"
                        aria-hidden="true"
                      />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause
                        className="h-3.5 w-3.5 text-lime"
                        aria-hidden="true"
                      />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </PageContainer>
    </section>
  );
}
