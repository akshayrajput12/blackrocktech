"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, FileUp } from "lucide-react";
import { CAREER_APPLY_DATA } from "@/data/career";
import { MagneticWrap, NorthEastArrow, RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface ApplicationFormState {
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  message: string;
}

const TEXT_FIELDS: Array<{
  key: keyof Omit<ApplicationFormState, "message">;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
  extraClass?: string;
}> = [
  { key: "fullName", label: "Full name", type: "text", placeholder: "Your full name", required: true },
  { key: "email", label: "Email", type: "email", placeholder: "name@company.com", required: true },
  { key: "phone", label: "Phone", type: "tel", placeholder: "+1 or +91 phone number", extraClass: "tabular-nums" },
  { key: "experience", label: "Years of experience", type: "text", placeholder: "e.g., 4 years in CDISC / Cloud" },
];

const INITIAL_FORM_STATE: ApplicationFormState = {
  fullName: "",
  email: "",
  phone: "",
  experience: "",
  message: "",
};

interface CareerApplySectionProps {
  selectedRole: string;
  onSelectRole: (role: string) => void;
}

/**
 * Talent team contact details paired with the interactive resume submission form.
 */
export function CareerApplySection({ selectedRole, onSelectRole }: CareerApplySectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = React.useState<ApplicationFormState>(INITIAL_FORM_STATE);
  const [resumeFileName, setResumeFileName] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const updateField = <K extends keyof ApplicationFormState>(field: K, value: ApplicationFormState[K]) => {
    setSubmitted(false);
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="apply" className="bg-surface-alt border-b border-outline py-section">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-6">
            <RevealUp y={16}>
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-md text-on-surface">{CAREER_APPLY_DATA.eyebrow}</span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-balance">
                  <span className="block text-on-surface">{CAREER_APPLY_DATA.headlinePrimary}</span>
                  <span className="block text-muted">{CAREER_APPLY_DATA.headlineSecondary}</span>
                </h2>
                <p className="font-body text-body-md text-secondary-text text-pretty">{CAREER_APPLY_DATA.description}</p>
              </div>
            </RevealUp>

            <RevealUp delay={0.08} y={18}>
              <div className="rounded-lg bg-surface border border-outline p-7 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-secondary-text">Direct recruitment email</span>
                  <a href={`mailto:${CAREER_APPLY_DATA.contactEmail}`} className="font-headline text-title-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change break-all w-fit">
                    {CAREER_APPLY_DATA.contactEmail}
                  </a>
                </div>
                <div className="pt-4 border-t border-outline flex flex-col gap-2 font-body text-body-md text-secondary-text tabular-nums">
                  <span>{CAREER_APPLY_DATA.indiaPhones}</span>
                  <span>{CAREER_APPLY_DATA.usaPhone}</span>
                </div>
              </div>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.08} y={24}>
              <form onSubmit={handleSubmit} className="rounded-lg bg-surface border border-outline p-6 sm:p-8 lg:p-10 flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TEXT_FIELDS.map((field) => (
                    <label key={field.key} className="min-w-0 flex flex-col gap-2">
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
                  <span className="font-label text-label-md text-on-surface">Role applying for</span>
                  <Select value={selectedRole} onChange={(e) => { setSubmitted(false); onSelectRole(e.target.value); }} className="bg-surface-alt">
                    {CAREER_APPLY_DATA.roleOptions.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </Select>
                </label>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">Upload resume</span>
                  <label className="flex items-center justify-between gap-4 rounded border border-dashed border-outline bg-surface-alt px-4 py-3.5 cursor-pointer transition-colors duration-state-change ease-state-change hover:border-primary">
                    <span className="flex items-center gap-3 min-w-0">
                      <FileUp className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="font-body text-body-md text-secondary-text truncate">
                        {resumeFileName || "Choose PDF or DOCX resume"}
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-primary shrink-0">
                      {resumeFileName ? "Replace" : "Browse"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => { setSubmitted(false); setResumeFileName(e.target.files?.[0]?.name ?? ""); }}
                      className="sr-only"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">Message</span>
                  <Textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Share your engineering stack, UI/UX portfolio, or preferred studio hub."
                    className="bg-surface-alt"
                  />
                </label>

                {submitted && (
                  <motion.div
                    role="status"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded bg-lime text-on-lime px-4 py-3 flex items-center gap-3 font-label text-label-md"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Thank you, {formState.fullName}. Your application for {selectedRole}
                      {resumeFileName ? ` (${resumeFileName})` : ""} has been received. Our hiring team will follow up at {formState.email}.
                    </span>
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline">
                  <span className="font-label text-label-sm text-secondary-text">
                    Reviewed by {CAREER_APPLY_DATA.contactEmail}
                  </span>
                  <MagneticWrap>
                    <Button type="submit" variant="primary" className="group/btn">
                      <span>Submit application</span>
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
