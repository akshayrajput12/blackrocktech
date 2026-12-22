"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { BRAND_CONFIG, HEADER_SECONDARY_LINK, PRIMARY_NAV_LINKS } from "@/data/site";
import type { NavMegaMenuKey } from "@/types/site";
import { MagneticWrap } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { BrandMark, HeaderCtaButton, MobileNavDrawer, ScrolledMenuGlyph } from "@/components/global/NavbarIcons";
import { NavbarMegaMenu } from "@/components/global/NavbarMegaMenu";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 80;

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Slate-inspired floating pill header:
 * - Unscrolled: transparent/clean top bar with Brand, centered Pill Nav, Careers link, and Start an enquiry pill CTA.
 * - Hovering Services/Case Studies/Insights/About wraps a unified rounded mega-menu card seamlessly behind the pill bar over a subtle dimmed backdrop.
 * - Scrolled (scrollY > 80): left brand & pill smoothly collapse into a top-right circular toggle + CTA; hovering/clicking expands a floating white capsule bar.
 */
export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [scrolledOpenPath, setScrolledOpenPath] = React.useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = React.useState<string | null>(null);
  const [activeMenuState, setActiveMenuState] = React.useState<{ key: NavMegaMenuKey; path: string } | null>(null);
  const [hoveredLabel, setHoveredLabel] = React.useState<string | null>(null);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const isExpanded = isScrolled && scrolledOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const activeMenu = activeMenuState?.path === pathname ? activeMenuState.key : null;
  const showDesktopBar = !isScrolled || isExpanded;

  const cancelClose = React.useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }, []);

  const scheduleClose = React.useCallback(() => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenuState(null);
      setHoveredLabel(null);
      setScrolledOpenPath(null);
    }, 170);
  }, [cancelClose]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > SCROLL_THRESHOLD;
    setIsScrolled(next);
    if (!next) setScrolledOpenPath(null);
  });

  React.useEffect(() => {
    const rafId = requestAnimationFrame(() => setIsScrolled(window.scrollY > SCROLL_THRESHOLD));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setActiveMenuState(null);
      setHoveredLabel(null);
      setScrolledOpenPath(null);
      setMobileOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      cancelClose();
    };
  }, [cancelClose]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    cancelClose();
    setActiveMenuState(null);
    setHoveredLabel(null);
    setScrolledOpenPath(null);
    setMobileOpenPath(null);
    if (href.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      scrollTo(href.slice(1));
    }
  };

  const activePillLabel =
    (activeMenu && PRIMARY_NAV_LINKS.find((l) => l.megaMenuKey === activeMenu)?.label) ||
    hoveredLabel ||
    PRIMARY_NAV_LINKS.find((l) => isLinkActive(pathname, l.href))?.label ||
    null;

  const barTransition = shouldReduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <>
      <AnimatePresence>
        {(activeMenu || mobileOpen) && (
          <motion.div
            key="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={barTransition}
            onClick={() => { setActiveMenuState(null); setScrolledOpenPath(null); setMobileOpenPath(null); }}
            className="fixed inset-0 z-30 bg-primary/25 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        onMouseLeave={scheduleClose}
        className={cn(
          "sticky top-0 z-40 w-full transition-[background-color,border-color] duration-state-change",
          isScrolled && !mobileOpen
            ? "pointer-events-none bg-transparent"
            : "bg-surface/95 backdrop-blur-md border-b border-outline/60"
        )}
      >
        <PageContainer className="relative py-3 lg:py-3.5">
          <div
            className={cn(
              "relative flex items-center justify-between gap-4 lg:gap-6 transition-[background-color,border-color,box-shadow,padding] duration-300",
              isExpanded && "lg:rounded-full lg:border lg:border-outline lg:bg-surface/98 lg:px-3 lg:py-1.5 lg:shadow-xl lg:pointer-events-auto"
            )}
          >
            {/* Left Brand */}
            <div
              className={cn(
                "shrink-0 pointer-events-auto transition-[opacity,transform] duration-state-change ease-surface-enter",
                !showDesktopBar && "lg:opacity-0 lg:invisible lg:translate-x-2 lg:pointer-events-none",
                isScrolled && !mobileOpen && "opacity-0 invisible pointer-events-none lg:opacity-100 lg:visible",
                isScrolled && !isExpanded && "lg:opacity-0 lg:invisible lg:pointer-events-none"
              )}
            >
              <Link href="/" onClick={(e) => handleNavClick(e, "/")} className="group inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap">
                <BrandMark />
                <span className="font-headline text-title-md xl:text-title-lg tracking-tight text-on-surface whitespace-nowrap">{BRAND_CONFIG.name}</span>
              </Link>
            </div>

            {/* Center Floating Pill */}
            <div className="hidden lg:flex flex-1 justify-center relative z-40">
              <AnimatePresence initial={false}>
                {showDesktopBar && (
                  <motion.nav
                    key="desktop-pill-nav"
                    aria-label="Primary Navigation"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
                    transition={barTransition}
                    onMouseEnter={cancelClose}
                    className={cn(
                      "pointer-events-auto flex items-center gap-0.5 rounded-full border border-outline/80 px-1.5 py-1.5 transition-colors duration-state-change",
                      activeMenu ? "bg-surface-alt" : "bg-surface-alt/95 shadow-xs"
                    )}
                  >
                    {PRIMARY_NAV_LINKS.map((link) => {
                      const isHighlighted = activePillLabel === link.label;
                      const activate = () => {
                        cancelClose();
                        setHoveredLabel(link.label);
                        setActiveMenuState(link.megaMenuKey ? { key: link.megaMenuKey, path: pathname } : null);
                      };
                      return (
                        <Link
                          key={link.label}
                          href={link.href}
                          onMouseEnter={activate}
                          onFocus={activate}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={cn(
                            "relative rounded-full px-3.5 py-1.5 font-label text-label-md whitespace-nowrap transition-colors duration-state-change",
                            isHighlighted ? "text-on-primary" : "text-on-surface hover:bg-surface hover:text-primary"
                          )}
                        >
                          {isHighlighted && (
                            <motion.span
                              layoutId={shouldReduceMotion ? undefined : "nav-pill-active"}
                              transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{link.label}</span>
                        </Link>
                      );
                    })}
                  </motion.nav>
                )}
              </AnimatePresence>
            </div>

            {/* Right Actions */}
            <div className="pointer-events-auto flex items-center gap-2.5 justify-self-end shrink-0 relative z-40">
              <div className="hidden lg:flex items-center gap-3">
                {isScrolled && !isExpanded ? (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={barTransition}
                    className="flex items-center gap-2 rounded-full border border-outline bg-surface/95 p-1 backdrop-blur-md shadow-lg"
                  >
                    <button
                      type="button"
                      aria-label="Open navigation bar"
                      aria-expanded={false}
                      onMouseEnter={() => { cancelClose(); setScrolledOpenPath(pathname); }}
                      onClick={() => { cancelClose(); setScrolledOpenPath(pathname); }}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary transition-colors duration-state-change hover:bg-forest cursor-pointer"
                    >
                      <ScrolledMenuGlyph open={false} />
                    </button>
                    <MagneticWrap><HeaderCtaButton onClick={handleNavClick} /></MagneticWrap>
                  </motion.div>
                ) : (
                  <>
                    <Link
                      href={HEADER_SECONDARY_LINK.href}
                      onClick={(e) => handleNavClick(e, HEADER_SECONDARY_LINK.href)}
                      className={cn(
                        "px-2 py-1 font-label text-label-md transition-colors duration-state-change hover:text-primary whitespace-nowrap",
                        pathname === HEADER_SECONDARY_LINK.href ? "text-primary underline underline-offset-4" : "text-secondary-text"
                      )}
                    >
                      {HEADER_SECONDARY_LINK.label}
                    </Link>
                    <MagneticWrap><HeaderCtaButton onClick={handleNavClick} /></MagneticWrap>
                  </>
                )}
              </div>

              <button
                type="button"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
                className={cn(
                  "lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-state-change",
                  isScrolled || mobileOpen ? "border-primary bg-primary text-on-primary shadow-md" : "border-primary bg-primary text-on-primary"
                )}
              >
                <ScrolledMenuGlyph open={mobileOpen} />
              </button>
            </div>
          </div>

          <NavbarMegaMenu activeMenu={activeMenu} onLinkClick={handleNavClick} onMouseEnter={cancelClose} onMouseLeave={scheduleClose} />
        </PageContainer>

        <MobileNavDrawer open={mobileOpen} shouldReduceMotion={shouldReduceMotion} onLinkClick={handleNavClick} />
      </header>
    </>
  );
}
