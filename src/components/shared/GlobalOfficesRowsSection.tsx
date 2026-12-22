"use client";

import * as React from "react";
import { GLOBAL_OFFICE_ROWS_DATA } from "@/data/about";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

/**
 * Shared global office rows strip with live IST/EST timezone clocks
 * and left-to-right lime sweep hover highlight. Used on `/about` and `/career`.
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
                IST {liveTimes ? liveTimes.IST : "--:--"}
              </span>
              <span className="rounded-full bg-surface-alt border border-outline px-3.5 py-1.5 text-on-surface">
                EST {liveTimes ? liveTimes.EST : "--:--"}
              </span>
            </div>
          </div>
        </RevealUp>

        <div className="flex flex-col border-t border-outline">
          {GLOBAL_OFFICE_ROWS_DATA.offices.map((office, idx) => (
            <RevealUp key={office.city} delay={idx * 0.04} y={14}>
              <div className="group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start lg:items-center py-7 px-4 border-b border-outline">
                {/* Left-to-Right Lime Hover Sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-lime/35 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                />

                <div className="relative z-10 min-w-0 lg:col-span-3 flex items-center gap-3">
                  <Badge variant="limeCompact" className="tabular-nums">
                    {office.timezone}
                    {liveTimes ? ` · ${liveTimes[office.timezone]}` : ""}
                  </Badge>
                  <span className="font-headline text-title-lg text-on-surface">
                    {office.city}
                  </span>
                </div>

                <div className="relative z-10 min-w-0 lg:col-span-6 font-body text-body-md text-secondary-text text-pretty">
                  {office.address}
                </div>

                <div className="relative z-10 min-w-0 lg:col-span-3 lg:text-right font-label text-label-md text-on-surface tabular-nums">
                  {office.phone}
                </div>
              </div>
            </RevealUp>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
