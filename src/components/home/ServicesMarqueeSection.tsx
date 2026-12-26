"use client";

import * as React from "react";
import { HOME_SERVICES_SECTION_DATA, SERVICE_TITLES } from "@/data/services";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";

interface MarqueeTrackProps {
  ariaHidden?: boolean;
  onSelectService: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

function MarqueeTrack({
  ariaHidden = false,
  onSelectService,
}: MarqueeTrackProps) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex items-center gap-x-6 pr-6 shrink-0"
    >
      {SERVICE_TITLES.map((service) => (
        <React.Fragment key={`${service}-${ariaHidden ? "dup" : "main"}`}>
          <a
            href="#services"
            onClick={onSelectService}
            tabIndex={ariaHidden ? -1 : undefined}
            className="font-mono text-label-sm tracking-wide text-secondary-text hover:text-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            {service}
          </a>
          <span className="font-mono text-label-sm text-muted" aria-hidden="true">
            ·
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

/**
 * Ultra-slim horizontal capabilities strip bounded inside PageContainer,
 * smoothly scrolling to #services on interaction.
 */
export function ServicesMarqueeSection() {
  const { scrollTo } = useSmoothScroll();

  const handleSelectService = React.useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      scrollTo("#services");
    },
    [scrollTo]
  );

  return (
    <section
      aria-label={HOME_SERVICES_SECTION_DATA.marqueeAriaLabel}
      className="py-3.5 border-y border-outline bg-surface-alt group/marquee"
    >
      <PageContainer className="overflow-hidden">
        <div className="hidden motion-reduce:flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {SERVICE_TITLES.map((service, index) => (
            <React.Fragment key={service}>
              <a
                href="#services"
                onClick={handleSelectService}
                className="font-mono text-label-sm tracking-wide text-secondary-text hover:text-primary transition-colors duration-state-change cursor-pointer"
              >
                {service}
              </a>
              {index < SERVICE_TITLES.length - 1 && (
                <span
                  className="font-mono text-label-sm text-muted"
                  aria-hidden="true"
                >
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="motion-reduce:hidden flex overflow-hidden">
          <div className="animate-brt-marquee">
            <MarqueeTrack onSelectService={handleSelectService} />
            <MarqueeTrack ariaHidden onSelectService={handleSelectService} />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
