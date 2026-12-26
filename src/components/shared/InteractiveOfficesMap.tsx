"use client";

import * as React from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  OFFICES,
  getOfficeAddressString,
  getOfficeDirectionsUrl,
  getOfficeMapEmbedUrl,
  getPhoneTelHref,
} from "@/data/site";
import type { Office } from "@/types/site";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface InteractiveOfficesMapProps {
  offices?: Office[];
  compact?: boolean;
}

/**
 * Interactive office selector cards/tabs paired with a single lazy Google Map
 * embed that swaps cleanly on selection, plus a "Get directions" link per office.
 */
export function InteractiveOfficesMap({
  offices = OFFICES,
  compact = false,
}: InteractiveOfficesMapProps) {
  const [selectedId, setSelectedId] = React.useState<string>(
    offices[0]?.id ?? ""
  );

  const selectedOffice =
    offices.find((office) => office.id === selectedId) ?? offices[0];

  if (!selectedOffice) return null;

  const selectedAddress = getOfficeAddressString(selectedOffice);

  return (
    <div className="flex flex-col gap-6">
      {/* Selectable Office Tabs / Cards */}
      <div
        role="tablist"
        aria-label="Office locations"
        className={cn(
          "grid grid-cols-1 gap-3",
          compact
            ? "sm:grid-cols-2"
            : "sm:grid-cols-2 lg:grid-cols-5 gap-4"
        )}
      >
        {offices.map((office) => {
          const isSelected = office.id === selectedOffice.id;
          return (
            <button
              key={office.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(office.id)}
              className={cn(
                "group relative w-full text-left rounded-xl border p-4 sm:p-5 flex flex-col justify-between gap-3 cursor-pointer transition-[border-color,background-color,box-shadow] duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isSelected
                  ? "bg-forest text-on-forest border-forest shadow-md"
                  : "bg-surface-alt text-on-surface border-outline hover:border-primary/45 hover:bg-surface"
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={isSelected ? "limeCompact" : "surface"}
                    className="text-[11px]"
                  >
                    {office.isHQ ? `${office.country} · HQ` : office.country}
                  </Badge>
                  <span
                    className={cn(
                      "font-mono text-[11px] tabular-nums",
                      isSelected ? "text-lime" : "text-secondary-text"
                    )}
                  >
                    {office.timezone}
                  </span>
                </div>

                <h3
                  className={cn(
                    "font-title text-title-md",
                    isSelected ? "text-on-forest" : "text-on-surface"
                  )}
                >
                  {office.label}
                </h3>

                <div
                  className={cn(
                    "font-body text-label-sm text-pretty flex flex-col",
                    isSelected ? "text-on-forest/80" : "text-secondary-text"
                  )}
                >
                  {office.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  "pt-2.5 border-t flex items-center justify-between gap-2 text-label-sm font-label tabular-nums",
                  isSelected
                    ? "border-outline-dark text-lime"
                    : "border-outline text-primary"
                )}
              >
                <span className="truncate">{office.phone}</span>
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Office Details Bar + Single Lazy Google Map Embed */}
      <div className="rounded-xl border border-outline bg-surface overflow-hidden shadow-xs">
        <div className="p-5 sm:p-6 bg-surface-alt border-b border-outline flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="limeCompact">
                {selectedOffice.isHQ
                  ? `${selectedOffice.country} · HQ`
                  : selectedOffice.country}
              </Badge>
              <span className="font-title text-title-md text-on-surface">
                {selectedOffice.label}
              </span>
            </div>
            <p className="font-body text-body-md text-secondary-text text-pretty">
              {selectedAddress}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 font-label text-label-sm text-on-surface">
              <a
                href={getPhoneTelHref(selectedOffice.phone)}
                className="inline-flex items-center gap-1.5 tabular-nums hover:text-primary transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{selectedOffice.phone}</span>
              </a>
              <a
                href={`mailto:${selectedOffice.email}`}
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{selectedOffice.email}</span>
              </a>
            </div>
          </div>

          <a
            href={getOfficeDirectionsUrl(selectedOffice)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 h-11 rounded-full bg-primary text-on-primary px-5 font-label text-label-md transition-colors duration-state-change hover:bg-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Get directions</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div
          className={cn(
            "relative w-full bg-surface-alt",
            compact ? "h-[240px] sm:h-[280px]" : "h-[320px] sm:h-[400px]"
          )}
        >
          <iframe
            key={selectedOffice.id}
            src={getOfficeMapEmbedUrl(selectedOffice)}
            title={`Google Map for ${selectedOffice.label}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 block"
          />
        </div>
      </div>
    </div>
  );
}
