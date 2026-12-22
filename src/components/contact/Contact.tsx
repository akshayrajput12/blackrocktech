"use client";

import * as React from "react";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { ContactEnquirySection } from "@/components/contact/ContactEnquirySection";
import { ContactOfficesSection } from "@/components/contact/ContactOfficesSection";
import { ContactCtaSection } from "@/components/contact/ContactCtaSection";

/**
 * Composes all modular Contact page sections.
 */
export function Contact() {
  return (
    <>
      <ContactHeroSection />
      <ContactEnquirySection />
      <ContactOfficesSection />
      <ContactCtaSection />
    </>
  );
}

export default Contact;
