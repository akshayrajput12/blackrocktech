"use client";

import * as React from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";

/**
 * Bushkoppies-inspired precision cursor follower with contextual circular verb
 * bubbles triggered by `[data-cursor="..."]` attributes on fine-pointer devices.
 */
export function CustomCursor() {
  const cursorRef = React.useRef<HTMLDivElement | null>(null);
  const dotRef = React.useRef<HTMLSpanElement | null>(null);
  const bubbleRef = React.useRef<HTMLSpanElement | null>(null);
  const [label, setLabel] = React.useState<string>("");
  const [visible, setVisible] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (shouldReduceMotion) return;

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    if (!mediaQuery.matches) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" });

    const handlePointerMove = (e: PointerEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>("[data-cursor]");
      if (trigger) {
        const nextLabel = trigger.getAttribute("data-cursor") ?? "";
        setLabel(nextLabel);
      } else {
        setLabel("");
      }
    };

    const handlePointerLeave = () => {
      setVisible(false);
      setLabel("");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    document.documentElement.addEventListener(
      "mouseleave",
      handlePointerLeave
    );

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave
      );
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  const hasLabel = label.length > 0;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`hidden lg:block fixed top-0 left-0 z-[70] pointer-events-none select-none [@media(hover:none)]:hidden transition-opacity duration-state-change ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Default 10px Lime Precision Dot */}
      <span
        ref={dotRef}
        className={`block w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full bg-lime ring-1 ring-primary/70 transition-transform duration-surface-enter ease-surface-enter ${
          hasLabel ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
      />

      {/* Contextual 72px Circular Verb Bubble */}
      <span
        ref={bubbleRef}
        className={`flex items-center justify-center min-w-[72px] h-[72px] px-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary text-lime border border-lime/50 font-label text-label-sm uppercase tracking-wider shadow-lg transition-transform duration-surface-enter ease-surface-enter ${
          hasLabel ? "scale-100 opacity-90" : "scale-0 opacity-0"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
