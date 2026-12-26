"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { SERVICE_ENQUIRY_DATA, SERVICES_DETAIL_DATA } from "@/data/services";
import {
  BRAND_CONFIG,
  OFFICES,
  getOfficeAddressString,
  getRegionPhoneSummary,
} from "@/data/site";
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

interface ServiceEnquirySectionProps {
  eyebrow?: string;
  headlinePrimary?: string;
  headlineSecondary?: string;
  description?: string;
  messagePlaceholder?: string;
  selectedService: string;
  onSelectService: (value: string) => void;
}

const PHONE_SUMMARY = getRegionPhoneSummary();

export function ServiceEnquirySection({
  eyebrow = SERVICE_ENQUIRY_DATA.eyebrow,
  headlinePrimary = SERVICE_ENQUIRY_DATA.headlinePrimary,
  headlineSecondary = SERVICE_ENQUIRY_DATA.headlineSecondary,
  description = SERVICE_ENQUIRY_DATA.description,
  messagePlaceholder = "Share your study phase, staffing need, or software timeline",
  selectedService,
  onSelectService,
}: ServiceEnquirySectionProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="enquiry"
      className="bg-surface-alt border-b border-outline py-section"
    >
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp y={14}>
              <span className="font-label text-label-md text-on-surface">
                {eyebrow}
              </span>
            </RevealUp>

            <RevealUp delay={0.05} y={18}>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                <span className="block text-on-surface">
                  {headlinePrimary}
                </span>
                <span className="block text-muted">{headlineSecondary}</span>
              </h2>
            </RevealUp>

            <RevealUp delay={0.09} y={14}>
              <p className="font-body text-body-lg text-secondary-text text-pretty">
                {description}
              </p>
            </RevealUp>

            <RevealUp delay={0.12} y={16}>
              <div className="rounded-lg bg-surface border border-outline p-7 flex flex-col gap-4">
                <span className="font-label text-label-sm uppercase tracking-wider text-secondary-text">
                  Direct contact details
                </span>
                <div className="flex flex-col gap-2 font-body text-body-md text-on-surface">
                  <span>
                    Email:{" "}
                    <a
                      href={`mailto:${BRAND_CONFIG.contactEmail}`}
                      className="font-medium underline underline-offset-4 hover:text-primary transition-colors duration-state-change"
                    >
                      {BRAND_CONFIG.contactEmail}
                    </a>
                  </span>
                  <span className="tabular-nums">USA: {PHONE_SUMMARY.usa}</span>
                  <span className="tabular-nums">
                    India: {PHONE_SUMMARY.india}
                  </span>
                </div>
                <div className="pt-4 border-t border-outline flex flex-col gap-2 font-body text-label-sm text-secondary-text">
                  {OFFICES.map((office) => (
                    <span key={office.id} className="text-pretty">
                      <strong className="font-medium text-on-surface">
                        {office.isHQ ? `${office.label} (HQ)` : office.label}:
                      </strong>{" "}
                      {getOfficeAddressString(office)}
                    </span>
                  ))}
                </div>
              </div>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.08} y={20}>
              <form
                onSubmit={handleSubmit}
                className="rounded-lg bg-surface border border-outline p-6 sm:p-8 lg:p-10 flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="service-enquiry-name"
                      className="font-label text-label-sm text-on-surface"
                    >
                      Name
                    </label>
                    <Input
                      id="service-enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setSubmitted(false);
                        setName(e.target.value);
                      }}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="service-enquiry-email"
                      className="font-label text-label-sm text-on-surface"
                    >
                      Email
                    </label>
                    <Input
                      id="service-enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setSubmitted(false);
                        setEmail(e.target.value);
                      }}
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="service-enquiry-phone"
                      className="font-label text-label-sm text-on-surface"
                    >
                      Phone
                    </label>
                    <Input
                      id="service-enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setSubmitted(false);
                        setPhone(e.target.value);
                      }}
                      placeholder="+1 or +91 phone number"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="service-enquiry-company"
                      className="font-label text-label-sm text-on-surface"
                    >
                      Company
                    </label>
                    <Input
                      id="service-enquiry-company"
                      type="text"
                      value={company}
                      onChange={(e) => {
                        setSubmitted(false);
                        setCompany(e.target.value);
                      }}
                      placeholder="Sponsor or organization name"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="service-enquiry-select"
                    className="font-label text-label-sm text-on-surface"
                  >
                    Service
                  </label>
                  <Select
                    id="service-enquiry-select"
                    value={selectedService}
                    onChange={(e) => {
                      setSubmitted(false);
                      onSelectService(e.target.value);
                    }}
                  >
                    {SERVICES_DETAIL_DATA.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="service-enquiry-message"
                    className="font-label text-label-sm text-on-surface"
                  >
                    Message
                  </label>
                  <Textarea
                    id="service-enquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setSubmitted(false);
                      setMessage(e.target.value);
                    }}
                    placeholder={messagePlaceholder}
                  />
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="rounded-md bg-lime text-on-lime border border-outline px-4 py-3 flex items-center gap-2.5 font-label text-label-md"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Thank you, {name}. Your enquiry for {selectedService} has
                      been received. Our team will respond via {email}.
                    </span>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <MagneticWrap>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="group/btn"
                    >
                      <span>{SERVICE_ENQUIRY_DATA.submitLabel}</span>
                      <NorthEastArrow />
                    </Button>
                  </MagneticWrap>
                  <span className="font-label text-label-sm text-secondary-text">
                    {SERVICE_ENQUIRY_DATA.footerNote}
                  </span>
                </div>
              </form>
            </RevealUp>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
