"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_CONFIG, FOOTER_COLUMNS } from "@/data/site";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";

/**
 * Global mega-footer with architectural stepped ridge transition,
 * 3-column directory, giant wordmark, and origin footer bar.
 */
export function Footer() {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      scrollTo(href.slice(1));
    }
  };

  return (
    <footer className="relative bg-surface-dark text-on-forest overflow-hidden">
      {/* Architectural Stepped Ridge Transition */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden bg-lime text-surface-dark leading-none"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 lg:h-24 fill-current"
        >
          <polygon points="0,96 0,68 180,32 340,56 540,14 760,54 980,8 1220,44 1440,20 1440,96" />
        </svg>
      </div>

      <PageContainer className="pt-12 md:pt-16 pb-10">
        {/* Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-outline-dark">
          <div className="min-w-0 lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-on-forest/55">
              {FOOTER_COLUMNS.services.heading}
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-on-forest/90">
              {FOOTER_COLUMNS.services.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="inline-block bg-gradient-to-r from-lime to-lime bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[color,background-size] duration-state-change hover:text-lime hover:bg-[length:100%_1px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-on-forest/55">
              {FOOTER_COLUMNS.company.heading}
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-on-forest/90">
              {FOOTER_COLUMNS.company.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="inline-block bg-gradient-to-r from-lime to-lime bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[color,background-size] duration-state-change hover:text-lime hover:bg-[length:100%_1px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-5 flex flex-col gap-4">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-on-forest/55">
              Global Hubs &amp; {FOOTER_COLUMNS.contact.heading}
            </h3>
            <div className="flex flex-col gap-3 font-body text-body-md text-on-forest/90">
              {FOOTER_COLUMNS.contact.items.map((item) => (
                <span
                  key={item.text}
                  className={item.tabular ? "tabular-nums text-lime" : undefined}
                >
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Massive Wordmark & Origin Bar */}
        <div className="pt-12 flex flex-col gap-6">
          <div className="@container w-full overflow-hidden">
            <span className="block w-full font-display font-medium uppercase text-[clamp(30px,9.6cqw,146px)] leading-[0.86] tracking-[-0.045em] text-on-forest whitespace-nowrap select-none">
              {BRAND_CONFIG.name}
            </span>
          </div>

          <div className="pt-5 border-t border-outline-dark flex flex-wrap items-center justify-between gap-4 text-on-forest/65 font-label text-label-sm uppercase tracking-wider">
            <span>
              {BRAND_CONFIG.copyright} {BRAND_CONFIG.tagline}.
            </span>
            <span className="text-lime">India &amp; USA → Worldwide</span>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
