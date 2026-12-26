"use client";

import * as React from "react";
import Image from "next/image";
import {
  BRAND_CONFIG,
  FOOTER_COLUMNS,
  FOOTER_CONFIG,
  FOOTER_SIDE_LINKS,
  FOOTER_SOCIALS,
} from "@/data/site";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";

/**
 * Global Pushpin Tear Footer styled in BlackRock Tech's deep forest & warm paper
 * palette, wired exclusively from `@/data/site`.
 */
export function Footer() {
  return (
    <PushpinTearFooter
      brand={FOOTER_CONFIG.brand}
      name={FOOTER_CONFIG.name}
      logo={
        <Image
          src="/brand-mark.svg"
          alt={BRAND_CONFIG.name}
          width={36}
          height={36}
          className="h-9 w-9 rounded-lg block"
        />
      }
      logoHref={FOOTER_CONFIG.logoHref}
      sheet="#06281a"
      paper="#fafaf8"
      sheetInk="#ffffff"
      paperInk="#0b2417"
      seed={11}
      height="clamp(640px, 90svh, 840px)"
      fontSans="var(--font-sans)"
      email={BRAND_CONFIG.contactEmail}
      newsletter={FOOTER_CONFIG.newsletter}
      status={FOOTER_CONFIG.status}
      mark={FOOTER_CONFIG.mark}
      timeZone={FOOTER_CONFIG.timeZone}
      timeLabel={FOOTER_CONFIG.timeLabel}
      socials={FOOTER_SOCIALS}
      columns={[
        {
          title: FOOTER_COLUMNS.services.heading,
          links: FOOTER_COLUMNS.services.links,
          cta: FOOTER_CONFIG.servicesCta,
        },
        {
          title: FOOTER_COLUMNS.company.heading,
          links: FOOTER_COLUMNS.company.links,
          cta: FOOTER_CONFIG.companyCta,
        },
      ]}
      sideLinks={FOOTER_SIDE_LINKS}
      chat={FOOTER_CONFIG.chat}
      copyright={BRAND_CONFIG.copyright}
      credit={FOOTER_CONFIG.credit}
      handle={FOOTER_CONFIG.handle}
    />
  );
}

export default Footer;
