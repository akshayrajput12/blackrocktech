"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MagneticWrap,
  NorthEastArrow,
} from "@/components/global/MotionPrimitives";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";

/**
 * Persistent bottom-right floating lime enquiry trigger.
 */
export function FloatingContactButton() {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <MagneticWrap strength={8}>
        <Link
          href="/contact"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              scrollTo("#contact");
            }
          }}
          aria-label="Start an enquiry"
          className="group/btn inline-flex items-center justify-center w-12 h-12 rounded-full bg-lime text-on-lime border border-on-lime/20 shadow-md transition-colors duration-state-change ease-state-change hover:bg-lime-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <NorthEastArrow className="h-5 w-5" />
        </Link>
      </MagneticWrap>
    </div>
  );
}
