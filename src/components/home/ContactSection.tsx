"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { CONTACT_DATA } from "@/data/home";
import { SERVICE_TITLES } from "@/data/services";
import { InteractiveOfficesMap } from "@/components/shared/InteractiveOfficesMap";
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

/**
 * Homepage contact section pairing canonical contact details, interactive
 * office map selector (USA first), and the service-linked enquiry form.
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
      className="bg-surface text-on-surface py-24 sm:py-32 lg:py-36"
    >
      <PageContainer className="flex flex-col gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Canonical Contact Details */}
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <RevealUp y={12}>
                <span className="font-label text-label-md text-on-surface">
                  {CONTACT_DATA.eyebrow}
                </span>
              </RevealUp>
              <RevealUp delay={0.05} y={24}>
                <h2
                  id="contact-heading"
                  className="font-display text-[clamp(32px,4.6vw,64px)] leading-[1.02] tracking-[-0.035em] text-on-surface text-balance"
                >
                  {CONTACT_DATA.headlinePrimary}{" "}
                  <span className="font-serif italic font-normal text-primary">
                    {CONTACT_DATA.headlineAccent}
                  </span>
                </h2>
              </RevealUp>

              <RevealUp delay={0.1} y={18}>
                <p className="font-body text-body-lg text-secondary-text text-pretty max-w-[42ch]">
                  {CONTACT_DATA.description}
                </p>
              </RevealUp>
            </div>

            <RevealUp delay={0.14} y={18}>
              <div className="flex flex-col divide-y divide-outline border-y border-outline">
                <div className="py-5 px-3 flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm tracking-wider text-secondary-text">
                    {CONTACT_DATA.emailLabel}
                  </span>
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="font-body text-body-md text-on-surface hover:text-primary transition-colors w-fit"
                  >
                    {CONTACT_DATA.email}
                  </a>
                </div>

                <div className="py-5 px-3 flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm tracking-wider text-secondary-text">
                    {CONTACT_DATA.phoneLabel}
                  </span>
                  {CONTACT_DATA.phoneLines.map((line) => (
                    <span
                      key={line}
                      className="font-body text-body-md text-on-surface tabular-nums"
                    >
                      {line}
                    </span>
                  ))}
                </div>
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
                      {CONTACT_DATA.form.companyLabel}{" "}
                      <span className="text-secondary-text font-normal">
                        (optional)
                      </span>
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

        {/* Interactive Offices & Lazy Google Map (USA First) */}
        <RevealUp delay={0.12} y={20}>
          <div className="flex flex-col gap-5 pt-4 border-t border-outline">
            <span className="font-label text-label-md text-on-surface">
              • {CONTACT_DATA.officesLabel}
            </span>
            <InteractiveOfficesMap offices={CONTACT_DATA.offices} compact />
          </div>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
