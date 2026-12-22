"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { CONTACT_DATA } from "@/data/home";
import { SERVICE_TITLES } from "@/data/services";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const CONDENSED_CONTACT_ROWS = [
  {
    label: CONTACT_DATA.details[0]?.label ?? "Email",
    lines: CONTACT_DATA.details[0]?.lines ?? ["hr@bioclinpharm.com"],
    tabular: false,
  },
  {
    label: CONTACT_DATA.details[1]?.label ?? "Phone",
    lines: CONTACT_DATA.details[1]?.lines ?? [
      "+91-9182665924 / +91-9390281309",
      "USA +1 (484) 630-1569",
    ],
    tabular: true,
  },
  {
    label: "Global Hubs",
    lines: ["Bangalore · Hyderabad · Devon, PA · Cincinnati, OH"],
    tabular: false,
  },
] as const;

/**
 * Spacious contact section pairing condensed global contact rows with an enquiry form.
 */
export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = React.useState<FormState>({
    name: "",
    email: "",
    company: "",
    service: SERVICE_TITLES[0] ?? "",
    message: "",
  });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface text-on-surface py-28 sm:py-36 lg:py-44"
    >
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Condensed Contact Details & Global Hubs */}
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <RevealUp delay={0.05} y={24}>
                <h2
                  id="contact-heading"
                  className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-surface text-balance"
                >
                  Let&apos;s build{" "}
                  <span className="font-serif italic font-normal text-primary">
                    together.
                  </span>
                </h2>
              </RevealUp>

              <RevealUp delay={0.1} y={18}>
                <p className="font-body text-body-lg text-secondary-text text-pretty max-w-[40ch]">
                  {CONTACT_DATA.description}
                </p>
              </RevealUp>
            </div>

            <RevealUp delay={0.14} y={18}>
              <div className="flex flex-col divide-y divide-outline border-y border-outline">
                {CONDENSED_CONTACT_ROWS.map((group) => (
                  <div
                    key={group.label}
                    className="group/city relative overflow-hidden py-5 px-3 flex flex-col gap-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-lime/45 origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover/city:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="relative z-10 font-mono text-label-sm tracking-wider text-secondary-text transition-colors duration-state-change group-hover/city:text-on-surface motion-reduce:transition-none">
                      {group.label}
                    </span>
                    {group.lines.map((line) => (
                      <span
                        key={line}
                        className={`relative z-10 font-body text-body-md text-on-surface ${
                          group.tabular ? "tabular-nums" : ""
                        }`}
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </RevealUp>
          </div>

          {/* Right: Clean Enquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.1} y={24}>
              <form
                onSubmit={handleSubmit}
                className="rounded-xl bg-surface-alt border border-outline p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {CONTACT_DATA.form.nameLabel}
                    </span>
                    <Input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => {
                        setSubmitted(false);
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }));
                      }}
                      placeholder={CONTACT_DATA.form.namePlaceholder}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {CONTACT_DATA.form.emailLabel}
                    </span>
                    <Input
                      type="email"
                      required
                      autoComplete="email"
                      className="min-h-[52px] text-base"
                      value={formState.email}
                      onChange={(e) => {
                        setSubmitted(false);
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                      }}
                      placeholder={CONTACT_DATA.form.emailPlaceholder}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {CONTACT_DATA.form.companyLabel} <span className="text-secondary-text font-normal">(optional)</span>
                    </span>
                    <Input
                      type="text"
                      autoComplete="organization"
                      className="min-h-[52px] text-base"
                      value={formState.company}
                      onChange={(e) => {
                        setSubmitted(false);
                        setFormState((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }));
                      }}
                      placeholder={CONTACT_DATA.form.companyPlaceholder}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {CONTACT_DATA.form.serviceLabel}
                    </span>
                    <Select
                      value={formState.service}
                      onChange={(e) => {
                        setSubmitted(false);
                        setFormState((prev) => ({
                          ...prev,
                          service: e.target.value,
                        }));
                      }}
                    >
                      {SERVICE_TITLES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </Select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">
                    {CONTACT_DATA.form.messageLabel}
                  </span>
                  <Textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }));
                    }}
                    placeholder={CONTACT_DATA.form.messagePlaceholder}
                  />
                </label>

                {submitted && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded bg-lime text-on-lime px-4 py-3 flex items-center gap-3 font-label text-label-md"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Thank you, {formState.name}. Your enquiry for{" "}
                      {formState.service} has been recorded. Our team will reach
                      out via {formState.email}.
                    </span>
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-label text-label-sm text-secondary-text">
                    {CONTACT_DATA.form.collaborationNote}
                  </span>

                  <MagneticWrap>
                    <Button
                      type="submit"
                      variant="primary"
                      className="px-6 group/btn"
                    >
                      <span>{CONTACT_DATA.form.submitLabel}</span>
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
