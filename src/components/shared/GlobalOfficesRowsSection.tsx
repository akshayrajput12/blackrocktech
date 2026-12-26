"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { GLOBAL_OFFICE_ROWS_DATA } from "@/data/about";
import {
  getOfficeAddressString,
  getOfficeDirectionsUrl,
  getPhoneTelHref,
} from "@/data/site";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Shared global office rows strip (USA first) with live EST/IST timezone clocks,
 * phone links, and Google Maps directions links. Used on `/about` and `/career`.
 */
export function GlobalOfficesRowsSection() {
  const [liveTimes, setLiveTimes] = React.useState<{
    IST: string;
    EST: string;
  } | null>(null);

  React.useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const ist = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      const est = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      setLiveTimes({ IST: ist, EST: est });
    };

    updateTimes();
    const intervalId = setInterval(updateTimes, 15000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section
      id="offices"
      className="bg-surface border-b border-outline py-section"
    >
      <PageContainer>
        <RevealUp y={16}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-on-surface">
                {GLOBAL_OFFICE_ROWS_DATA.eyebrow}
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {GLOBAL_OFFICE_ROWS_DATA.headline}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-label text-label-sm text-secondary-text tabular-nums">
              <span className="rounded-full bg-surface-alt border border-outline px-3.5 py-1.5 text-on-surface">
                EST {liveTimes ? liveTimes.EST : "--:--"}
              </span>
              <span className="rounded-full bg-surface-alt border border-outline px-3.5 py-1.5 text-on-surface">
                IST {liveTimes ? liveTimes.IST : "--:--"}
              </span>
            </div>
          </div>
        </RevealUp>

        <div className="flex flex-col border-t border-outline">
          {GLOBAL_OFFICE_ROWS_DATA.offices.map((office, idx) => (
            <RevealUp key={office.id} delay={idx * 0.04} y={14}>
              <div className="group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start lg:items-center py-7 px-4 border-b border-outline">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-lime/35 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                />

                <div className="relative z-10 min-w-0 lg:col-span-3 flex flex-wrap items-center gap-3">
                  <Badge variant="limeCompact" className="tabular-nums">
                    {office.timezone}
                    {liveTimes ? ` · ${liveTimes[office.timezone]}` : ""}
                  </Badge>
                  <span className="font-headline text-title-lg text-on-surface">
                    {office.isHQ ? `${office.label} (HQ)` : office.label}
                  </span>
                </div>

                <div className="relative z-10 min-w-0 lg:col-span-5 font-body text-body-md text-secondary-text text-pretty">
                  {getOfficeAddressString(office)}
                </div>

                <div className="relative z-10 min-w-0 lg:col-span-2 font-label text-label-md text-on-surface tabular-nums">
                  <a
                    href={getPhoneTelHref(office.phone)}
                    className="hover:text-primary transition-colors"
                  >
                    {office.phone}
                  </a>
                </div>

                <div className="relative z-10 min-w-0 lg:col-span-2 lg:text-right">
                  <a
                    href={getOfficeDirectionsUrl(office)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline"
                  >
                    <span>{GLOBAL_OFFICE_ROWS_DATA.directionsLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
