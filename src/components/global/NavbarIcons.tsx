"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Building2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Database,
  FileText,
  Globe,
  Layers,
  Microscope,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  HEADER_CTA,
  NAV_MEGA_MENU_DIRECTORY,
  NAV_MEGA_MENU_SERVICES,
} from "@/data/site";
import type { NavMegaMenuKey } from "@/types/site";
import { NorthEastArrow } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type IconKey =
  | "microscope"
  | "database"
  | "clipboard"
  | "chart"
  | "layers"
  | "shield"
  | "file"
  | "globe"
  | "sparkles"
  | "users"
  | "building"
  | "compass";

const ICON_MAP: Record<IconKey, React.ComponentType<{ className?: string }>> = {
  microscope: Microscope,
  database: Database,
  clipboard: ClipboardCheck,
  chart: BarChart3,
  layers: Layers,
  shield: ShieldCheck,
  file: FileText,
  globe: Globe,
  sparkles: Sparkles,
  users: Users,
  building: Building2,
  compass: Compass,
};

export function NavbarIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = ICON_MAP[name];
  return <Icon className={cn("h-4 w-4", className)} aria-hidden="true" />;
}

export function BrandMark() {
  return (
    <Image
      src="/brand-mark.svg"
      alt=""
      width={32}
      height={32}
      className="h-8 w-8 shrink-0 rounded-sm block"
      priority
    />
  );
}

/**
 * Animated 3-line toggle button glyph morphing cleanly to `×` when drawer opens.
 */
export function ScrolledMenuGlyph({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-4 w-4 flex-col items-center justify-center" aria-hidden="true">
      <span
        className={cn(
          "absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-state-change ease-surface-enter",
          open ? "rotate-45 translate-y-0" : "-translate-y-[5px]"
        )}
      />
      <span
        className={cn(
          "h-[1.75px] w-3 rounded-full bg-current transition-opacity duration-state-change",
          open ? "opacity-0" : "opacity-100"
        )}
      />
      <span
        className={cn(
          "absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-state-change ease-surface-enter",
          open ? "-rotate-45 translate-y-0" : "translate-y-[5px]"
        )}
      />
    </span>
  );
}

export function HeaderCtaButton({
  onClick,
  className,
}: {
  onClick: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  className?: string;
}) {
  return (
    <Button asChild variant="primary" className={cn("group/btn h-11 lg:h-12 px-5", className)}>
      <Link href={HEADER_CTA.href} onClick={(e) => onClick(e, HEADER_CTA.href)}>
        <span>{HEADER_CTA.label}</span>
        <NorthEastArrow />
      </Link>
    </Button>
  );
}

const ACCORDION_GROUPS: Array<{ key: NavMegaMenuKey; label: string }> = [
  { key: "services", label: "Services" },
  { key: "insights", label: "Insights" },
  { key: "about", label: "About" },
];

export function MobileNavDrawer({
  open,
  shouldReduceMotion,
  onLinkClick,
}: {
  open: boolean;
  shouldReduceMotion: boolean;
  onLinkClick: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const [openAccordion, setOpenAccordion] = React.useState<NavMegaMenuKey | null>("services");

  const toggleSection = (key: NavMegaMenuKey) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="lg:hidden pointer-events-auto max-h-[calc(100dvh-4.75rem)] overflow-y-auto rounded-b-lg border-b border-outline bg-surface shadow-2xl"
        >
          <PageContainer className="py-5">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              <Link href="/" onClick={(e) => onLinkClick(e, "/")} className="border-b border-outline/70 py-3 font-headline text-title-md text-on-surface">
                Home
              </Link>

              {ACCORDION_GROUPS.map(({ key, label }) => {
                const isOpen = openAccordion === key;
                const items =
                  key === "services"
                    ? NAV_MEGA_MENU_SERVICES.map((s) => ({ title: s.title, href: s.href }))
                    : NAV_MEGA_MENU_DIRECTORY[key].flatMap((col) => col.items);

                return (
                  <div key={key} className="border-b border-outline/70 py-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSection(key)}
                      className="flex w-full items-center justify-between py-2 font-headline text-title-md text-on-surface"
                    >
                      <span>{label}</span>
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-state-change",
                          isOpen ? "border-primary bg-primary text-on-primary" : "border-outline bg-surface-alt text-on-surface"
                        )}
                      >
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-accordion-expand", isOpen && "rotate-180")} aria-hidden="true" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="mt-1 flex flex-col gap-1 pb-2 pl-2">
                        {key === "services" && (
                          <Link href="/services" onClick={(e) => onLinkClick(e, "/services")} className="py-1.5 font-label text-label-md text-primary">
                            All Clinical Services
                          </Link>
                        )}
                        {items.map((item) => (
                          <Link key={item.title} href={item.href} onClick={(e) => onLinkClick(e, item.href)} className="py-1.5 font-label text-label-md text-secondary-text hover:text-on-surface">
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <Link href="/career" onClick={(e) => onLinkClick(e, "/career")} className="border-b border-outline/70 py-3 font-headline text-title-md text-on-surface">
                Careers
              </Link>
              <Link href="/contact" onClick={(e) => onLinkClick(e, "/contact")} className="py-3 font-headline text-title-md text-on-surface">
                Contact
              </Link>

              <div className="mt-3 flex flex-col gap-2.5">
                <HeaderCtaButton onClick={onLinkClick} className="w-full justify-between" />
                <Link
                  href="/services"
                  onClick={(e) => onLinkClick(e, "/services")}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-outline bg-surface-alt font-label text-label-md text-on-surface hover:border-primary"
                >
                  Explore all services
                </Link>
              </div>
            </nav>
          </PageContainer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
