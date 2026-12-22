"use client";

import * as React from "react";
import {
  motion as fmMotion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import * as m from "motion/react-client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const SURFACE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * GPU-composited scroll-in reveal using Framer Motion.
 * Respects reduced-motion automatically via useReducedMotion and MotionConfig.
 */
export function RevealUp({
  children,
  className,
  delay = 0,
  y = 24,
}: RevealUpProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <fmMotion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay,
        ease: SURFACE_EASE,
      }}
      className={className}
    >
      {children}
    </fmMotion.div>
  );
}

interface ScrollWordTokenProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  dimOpacity?: number;
}

function ScrollWordToken({
  word,
  progress,
  range,
  dimOpacity = 0.24,
}: ScrollWordTokenProps) {
  const opacity = useTransform(progress, range, [dimOpacity, 1]);

  return (
    <fmMotion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </fmMotion.span>
  );
}

interface ScrollWordRevealProps {
  text: string;
  className?: string;
  as?: "h2" | "p";
  dimOpacity?: number;
}

/**
 * Word-by-word scroll-scrubbed opacity reveal.
 */
export function ScrollWordReveal({
  text,
  className,
  as = "p",
  dimOpacity = 0.24,
}: ScrollWordRevealProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const words = React.useMemo(() => text.split(" "), [text]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.55"],
  });

  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <div ref={containerRef}>
      <Tag className={className} aria-label={text}>
        {words.map((word, idx) => {
          const start = idx / words.length;
          const end = Math.min(start + 1 / words.length + 0.12, 1);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <ScrollWordToken
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                dimOpacity={dimOpacity}
              />
              {idx < words.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </Tag>
    </div>
  );
}

interface SplitHeadlineRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Masked word-by-word kinetic reveal inspired by editorial SplitText choreography.
 */
export function SplitHeadlineReveal({
  text,
  className,
  delay = 0,
}: SplitHeadlineRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = React.useMemo(() => text.split(" "), [text]);

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.24em]", className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <fmMotion.span
            initial={{ y: "105%", rotate: 1.8, opacity: 0 }}
            animate={{ y: "0%", rotate: 0, opacity: 1 }}
            transition={{
              duration: 0.62,
              delay: delay + idx * 0.05,
              ease: SURFACE_EASE,
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </fmMotion.span>
        </span>
      ))}
    </span>
  );
}

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Pointer-tracking spotlight container writing directly to CSS custom properties
 * (--mouse-x, --mouse-y) to avoid React state re-renders on mousemove.
 */
export function SpotlightSurface({
  children,
  className,
}: SpotlightSurfaceProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    if (e.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn("brt-spotlight", className)}
    >
      {children}
    </div>
  );
}

interface ImageScaleRevealProps {
  children: React.ReactNode;
  className?: string;
  initialScale?: number;
  scrubParallax?: boolean;
}

/**
 * GSAP ScrollTrigger image scale reveal (initialScale -> 1.0) with optional
 * scroll-linked subtle scale/parallax scrub.
 */
export function ImageScaleReveal({
  children,
  className,
  initialScale = 1.08,
  scrubParallax = false,
}: ImageScaleRevealProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldReduceMotion) return;

    const target = el.querySelector<HTMLElement>("[data-scale-target]") ?? el;

    const ctx = gsap.context(() => {
      if (scrubParallax) {
        gsap.fromTo(
          target,
          { scale: initialScale, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      } else {
        gsap.fromTo(
          target,
          { scale: initialScale, opacity: 0.88 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [initialScale, scrubParallax, shouldReduceMotion]);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}

/**
 * Minute scroll-linked vertical parallax wrapper using Framer Motion useScroll.
 */
export function ParallaxFrame({
  children,
  className,
  yOffset = 18,
}: ParallaxFrameProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-yOffset, yOffset]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <fmMotion.div style={{ y }}>{children}</fmMotion.div>
    </div>
  );
}

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle pointer-only magnetic hover interaction built with the `motion` package.
 */
export function MagneticWrap({
  children,
  className,
  strength = 6,
}: MagneticWrapProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = React.useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <m.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.5 }}
      className={cn("inline-flex", className)}
    >
      {children}
    </m.div>
  );
}

interface NorthEastArrowProps {
  className?: string;
}

export function NorthEastArrow({ className }: NorthEastArrowProps) {
  return (
    <ArrowUpRight
      className={cn(
        "h-4 w-4 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
        className
      )}
      strokeWidth={1.85}
      aria-hidden="true"
    />
  );
}
