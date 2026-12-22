"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { CONTACT_PAGE_DATA } from "@/data/contact";
import {
  ImageScaleReveal,
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface EnquiryFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const INPUT_FIELDS: Array<{
  key: "name" | "email" | "phone" | "company";
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
  extraClass?: string;
}> = [
  { key: "name", label: "Name", type: "text", placeholder: "Aarav Mehta", required: true },
  { key: "email", label: "Email", type: "email", placeholder: "aarav@company.com", required: true },
  { key: "phone", label: "Phone", type: "tel", placeholder: "+1 (484) 000-0000", extraClass: "tabular-nums" },
  { key: "company", label: "Company", type: "text", placeholder: "Company / Product Team" },
];

const INITIAL_FORM_STATE: Omit<EnquiryFormState, "service"> = { name: "", email: "", phone: "", company: "", message: "" };

/**
 * Contact details sidebar paired with the interactive project enquiry form.
 */
export function ContactEnquirySection() {
  const { officeImage, directEmail, phoneLines, form } = CONTACT_PAGE_DATA;
  const [formState, setFormState] = React.useState<EnquiryFormState>({ ...INITIAL_FORM_STATE, service: form.services[0] ?? "" });
  const [submitted, setSubmitted] = React.useState(false);

  const updateField = <K extends keyof EnquiryFormState>(field: K, value: EnquiryFormState[K]) => {
    setSubmitted(false);
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-surface-alt py-section border-b border-outline">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <RevealUp y={20}>
              <div className="rounded-lg overflow-hidden border border-outline bg-forest">
                <ImageScaleReveal initialScale={1.07} scrubParallax>
                  <Image
                    data-scale-target
                    src={officeImage.src}
                    alt={officeImage.alt}
                    width={officeImage.width}
                    height={officeImage.height}
                    className="w-full h-[260px] object-cover block"
                  />
                </ImageScaleReveal>
              </div>
            </RevealUp>

            <RevealUp delay={0.06} y={18}>
              <div className="rounded-lg bg-surface border border-outline p-7 flex flex-col gap-3">
                <span className="font-label text-label-md text-secondary-text">{directEmail.eyebrow}</span>
                <a
                  href={`mailto:${directEmail.email}`}
                  className="font-headline text-title-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change break-all w-fit"
                >
                  {directEmail.email}
                </a>
                <p className="font-body text-body-md text-secondary-text text-pretty">{directEmail.description}</p>
              </div>
            </RevealUp>

            <RevealUp delay={0.12} y={18}>
              <div className="rounded-lg bg-surface border border-outline p-7 flex flex-col gap-4">
                <span className="font-label text-label-md text-secondary-text">{phoneLines.eyebrow}</span>
                <div className="flex flex-col divide-y divide-outline">
                  {phoneLines.lines.map((line) => (
                    <div key={line.region} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1">
                      <span className="font-label text-label-sm text-secondary-text">{line.region}</span>
                      <span className="font-body text-body-md text-on-surface tabular-nums">{line.numbers}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealUp>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <RevealUp delay={0.08} y={24}>
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                className="rounded-lg bg-surface border border-outline p-6 sm:p-8 lg:p-10 flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">{form.eyebrow}</span>
                  <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-on-surface text-balance">
                    {form.heading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {INPUT_FIELDS.map((field) => (
                    <label key={field.key} className="flex flex-col gap-2">
                      <span className="font-label text-label-md text-on-surface">{field.label}</span>
                      <Input
                        type={field.type}
                        required={field.required}
                        value={formState[field.key]}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className={`bg-surface-alt ${field.extraClass ?? ""}`}
                      />
                    </label>
                  ))}
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">Service</span>
                  <Select
                    value={formState.service}
                    onChange={(e) => updateField("service", e.target.value)}
                    className="bg-surface-alt"
                  >
                    {form.services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </Select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">Message</span>
                  <Textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Share your web app, UI/UX design system, data science, or BioClinPharm integration scope."
                    className="bg-surface-alt"
                  />
                </label>

                {submitted && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded bg-lime text-on-lime px-4 py-3 flex items-center gap-3 font-label text-label-md"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Thank you, {formState.name}. Your enquiry for {formState.service} has been received. Our
                      engineering leads will respond via {formState.email}.
                    </span>
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline">
                  <span className="font-label text-label-sm text-secondary-text">{form.footerNote}</span>
                  <MagneticWrap>
                    <Button type="submit" variant="primary" className="px-6 group/btn">
                      <span>{form.submitLabel}</span>
                      <NorthEastArrow />
                    </Button>
                  </MagneticWrap>
                </div>
              </form>
            </RevealUp>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
