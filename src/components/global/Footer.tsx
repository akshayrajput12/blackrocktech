"use client";

import * as React from "react";
import Image from "next/image";
import { BRAND_CONFIG, FOOTER_COLUMNS } from "@/data/site";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";

/**
 * Global Pushpin Tear Footer styled in BlackRock Tech's deep forest & warm paper
 * palette, wired to live site navigation, Lansdale PA HQ details, and contact links.
 */
export function Footer() {
  return (
    <PushpinTearFooter
      brand="blackrock."
      name="BlackRock Tech LLC"
      logo={
        <Image
          src="/brand-mark.svg"
          alt="BlackRock Tech"
          width={36}
          height={36}
          className="h-9 w-9 rounded-lg block"
        />
      }
      logoHref="/"
      sheet="#06281a"
      paper="#fafaf8"
      sheetInk="#ffffff"
      paperInk="#0b2417"
      seed={11}
      height="clamp(620px, 88svh, 820px)"
      fontSans="var(--font-sans)"
      email={BRAND_CONFIG.contactEmail}
      newsletter={{
        label: "cloud, data & product engineering notes",
        placeholder: "you@company.com",
      }}
      status={{
        label: "taking Q1 engineering & cloud projects",
        href: "/contact",
      }}
      mark="PA · EST 2024"
      timeZone="America/New_York"
      timeLabel="EST"
      socials={[
        {
          icon: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/blackrock-technologies-llc/",
        },
        {
          icon: "globe",
          label: "Website",
          href: "https://theblackrocktechnology.com",
        },
        {
          icon: "mail",
          label: "Contact",
          href: "/contact",
        },
      ]}
      columns={[
        {
          title: "services",
          links: [
            {
              label: "Full-Stack Engineering",
              href: "/services/full-stack-software-development",
            },
            {
              label: "UI/UX & Product Design",
              href: "/services/ui-ux-product-design",
            },
            {
              label: "Data Science & AI",
              href: "/services/data-science-and-ai-engineering",
            },
          ],
          cta: { label: "All services", href: "/services" },
        },
        {
          title: "company",
          links: FOOTER_COLUMNS.company.links.slice(0, 4),
          cta: { label: "Let's talk", href: "/contact" },
        },
      ]}
      sideLinks={[
        { icon: "globe", label: "Lansdale, PA", href: "/contact#offices" },
        { icon: "doc", label: "+1 479-696-1171", href: "tel:+14796961171" },
      ]}
      chat={{ label: "let's talk", href: "/contact" }}
      copyright={BRAND_CONFIG.copyright}
      credit="Lansdale, PA · US & India"
      handle={{
        label: "theblackrocktechnology.com",
        href: "https://theblackrocktechnology.com",
      }}
    />
  );
}

export default Footer;
