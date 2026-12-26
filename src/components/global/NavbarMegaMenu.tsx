"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_MEGA_MENU_DIRECTORY, NAV_MEGA_MENU_SERVICES } from "@/data/site";
import type { NavMegaMenuKey } from "@/types/site";
import { NorthEastArrow } from "@/components/global/MotionPrimitives";
import { NavbarIcon } from "@/components/global/NavbarIcons";
import { cn } from "@/lib/utils";

interface NavbarMegaMenuProps {
  activeMenu: NavMegaMenuKey | null;
  onLinkClick: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

/**
 * Unified desktop mega-menu panel anchored smoothly around the top centered nav pill,
 * keeping a single interactive pill bar with smooth layout transitions across tabs.
 */
export function NavbarMegaMenu({
  activeMenu,
  onLinkClick,
  onMouseEnter,
  onMouseLeave,
}: NavbarMegaMenuProps) {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredServiceId, setHoveredServiceId] = React.useState(NAV_MEGA_MENU_SERVICES[0].id);

  const activeService =
    NAV_MEGA_MENU_SERVICES.find((item) => item.id === hoveredServiceId) ?? NAV_MEGA_MENU_SERVICES[0];

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.17, 0.67, 0.3, 1.1] as const };

  return (
    <AnimatePresence>
      {activeMenu && (
        <motion.div
          key="navbar-mega-menu"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
          transition={transition}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          role="region"
          aria-label="Expanded navigation directory"
          className="hidden lg:block pointer-events-auto absolute left-1/2 top-0.5 z-30 w-[min(860px,calc(100vw-4rem))] xl:w-[min(880px,calc(100vw-24rem))] -translate-x-1/2 rounded-[28px] border border-outline bg-surface px-7 pb-7 pt-20 shadow-2xl"
        >
          {activeMenu === "services" ? (
            <div className="grid grid-cols-12 items-stretch gap-6 border-t border-outline pt-5">
              <div className="col-span-6 flex max-h-[380px] flex-col gap-1 overflow-y-auto pr-1">
                {NAV_MEGA_MENU_SERVICES.map((service) => {
                  const isActive = service.id === activeService.id;
                  return (
                    <Link
                      key={service.id}
                      href={service.href}
                      onMouseEnter={() => setHoveredServiceId(service.id)}
                      onFocus={() => setHoveredServiceId(service.id)}
                      onClick={(e) => onLinkClick(e, service.href)}
                      className={cn(
                        "group flex items-center gap-3 rounded-md border px-2.5 py-2 transition-colors duration-state-change",
                        isActive ? "border-outline bg-surface-alt" : "border-transparent hover:bg-surface-alt/70"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors duration-state-change",
                          isActive
                            ? "border-primary/20 bg-lime/50 text-primary"
                            : "border-outline bg-surface-alt text-on-surface"
                        )}
                      >
                        <NavbarIcon name={service.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-label text-label-md text-on-surface">
                            {service.title}
                          </span>
                          {service.badge && (
                            <span className="shrink-0 rounded-full bg-lime px-2 py-0.5 font-label text-label-sm leading-none text-on-lime">
                              {service.badge}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-label-sm text-secondary-text">
                          {service.subtitle}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="col-span-6 flex">
                <Link
                  href={activeService.href}
                  onClick={(e) => onLinkClick(e, activeService.href)}
                  className="group/btn flex w-full flex-col justify-between overflow-hidden rounded-lg border border-outline-dark bg-forest text-on-forest transition-colors duration-state-change hover:border-lime/45"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-surface-dark">
                    <Image
                      key={activeService.asset.id}
                      src={activeService.asset.src}
                      alt={activeService.asset.alt}
                      width={activeService.asset.width}
                      height={activeService.asset.height}
                      className="h-full w-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover/btn:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-label text-label-sm uppercase tracking-wider text-lime">
                          Service Spotlight
                        </span>
                        {activeService.badge && (
                          <span className="rounded-full bg-lime px-2 py-0.5 font-label text-label-sm leading-none text-on-lime">
                            {activeService.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-headline text-title-md text-on-forest">
                        {activeService.title}
                      </h3>
                      <p className="line-clamp-2 text-label-md text-on-forest/80">
                        {activeService.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-lime">
                      <span>View service specification</span>
                      <NorthEastArrow />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6 border-t border-outline pt-5">
              {NAV_MEGA_MENU_DIRECTORY[activeMenu].map((column) => (
                <div key={column.heading} className="flex flex-col gap-2">
                  <p className="px-2 font-label text-label-sm uppercase tracking-wider text-secondary-text">
                    {column.heading}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {column.items.map((item) =>
                      item.external ? (
                        <a
                          key={item.title}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-3.5 rounded-md border border-transparent p-2.5 transition-colors duration-state-change hover:border-outline hover:bg-surface-alt"
                        >
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-outline bg-surface-alt text-on-surface transition-colors duration-state-change group-hover:border-primary/20 group-hover:bg-lime/50 group-hover:text-primary">
                            <NavbarIcon name={item.icon} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block font-label text-label-md text-on-surface group-hover:text-primary">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block line-clamp-2 text-label-sm text-secondary-text">
                              {item.subtitle}
                            </span>
                          </div>
                        </a>
                      ) : (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={(e) => onLinkClick(e, item.href)}
                          className="group flex items-start gap-3.5 rounded-md border border-transparent p-2.5 transition-colors duration-state-change hover:border-outline hover:bg-surface-alt"
                        >
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-outline bg-surface-alt text-on-surface transition-colors duration-state-change group-hover:border-primary/20 group-hover:bg-lime/50 group-hover:text-primary">
                            <NavbarIcon name={item.icon} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block font-label text-label-md text-on-surface group-hover:text-primary">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block line-clamp-2 text-label-sm text-secondary-text">
                              {item.subtitle}
                            </span>
                          </div>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
