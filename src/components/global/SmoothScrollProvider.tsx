"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type LocomotiveScroll from "locomotive-scroll";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string) => void;
  setScrollLocked: (locked: boolean) => void;
}

const SmoothScrollContext = React.createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  setScrollLocked: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return React.useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Coordinates Locomotive Scroll v5, GSAP ScrollTrigger refresh across routes,
 * preloader scroll-lock coordination, and Framer Motion reduced-motion preferences.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const scrollRef = React.useRef<LocomotiveScroll | null>(null);
  const lockedRef = React.useRef<boolean>(false);

  React.useEffect(() => {
    let isMounted = true;
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
    let observer: ResizeObserver | null = null;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    async function initSmoothScroll() {
      const { default: LocomotiveScrollClass } = await import(
        "locomotive-scroll"
      );
      if (!isMounted) return;

      const instance = new LocomotiveScrollClass({
        lenisOptions: {
          lerp: 0.09,
          duration: 1.2,
          smoothWheel: true,
        },
        scrollCallback: () => {
          ScrollTrigger.update();
        },
      });

      scrollRef.current = instance;

      if (lockedRef.current) {
        instance.stop();
      }

      observer = new ResizeObserver(() => {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          instance.resize();
          ScrollTrigger.refresh();
        }, 120);
      });

      observer.observe(document.body);
    }

    void initSmoothScroll();

    return () => {
      isMounted = false;
      if (resizeTimeout) clearTimeout(resizeTimeout);
      if (observer) observer.disconnect();
      if (scrollRef.current) {
        scrollRef.current.destroy();
        scrollRef.current = null;
      }
    };
  }, []);

  React.useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      scrollRef.current?.scrollTo(0, { immediate: true });
    }

    const refreshId = setTimeout(() => {
      scrollRef.current?.resize();
      ScrollTrigger.refresh();
      if (hash) {
        const el = document.querySelector<HTMLElement>(hash);
        if (el) {
          if (scrollRef.current) {
            scrollRef.current.scrollTo(el, { immediate: true });
          } else {
            el.scrollIntoView();
          }
        }
      }
    }, 80);

    return () => clearTimeout(refreshId);
  }, [pathname]);

  const setScrollLocked = React.useCallback((locked: boolean) => {
    lockedRef.current = locked;
    document.documentElement.classList.toggle("brt-scroll-locked", locked);

    if (scrollRef.current) {
      if (locked) {
        scrollRef.current.stop();
      } else {
        scrollRef.current.start();
        scrollRef.current.resize();
        ScrollTrigger.refresh();
      }
    }
  }, []);

  const scrollTo = React.useCallback((target: string) => {
    const selector = target.startsWith("/#") ? target.slice(1) : target;
    if (selector.startsWith("#")) {
      const el = document.querySelector<HTMLElement>(selector);
      if (el) {
        if (scrollRef.current) {
          scrollRef.current.scrollTo(el, { duration: 1.05 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollContext.Provider value={{ scrollTo, setScrollLocked }}>
        {children}
      </SmoothScrollContext.Provider>
    </MotionConfig>
  );
}
