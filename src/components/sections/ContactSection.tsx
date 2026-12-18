"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
} from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightGlassCard } from "@/components/ui/SpotlightGlassCard";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const QUICK_TOPICS = [
  "Full-Stack Role",
  "AI / ML Opportunity",
  "Data Engineering",
  "Project Collaboration",
];

const SUBMIT_COOLDOWN_MS = 20_000;

const sanitizeHeaderValue = (value: string) =>
  value.replace(/[\r\n]+/g, " ").trim();

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const lastSentAtRef = useRef(0);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<"emailjs" | "mailto" | false>(
    false
  );
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 12) {
      next.message = "Please include a short message (at least 12 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    // Silent anti-spam honeypot trap: bots filling hidden fields are ignored without hitting EmailJS
    if (honeypot.trim().length > 0) {
      setSubmitted("emailjs");
      return;
    }

    const validationErrors = validate(form);
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length > 0) return;

    const now = Date.now();
    if (lastSentAtRef.current > 0 && now - lastSentAtRef.current < SUBMIT_COOLDOWN_MS) {
      setSubmitError(
        "Please wait a few seconds before sending another message."
      );
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

    const isConfigured =
      Boolean(serviceId && templateId && publicKey) &&
      !serviceId?.startsWith("your_") &&
      !templateId?.startsWith("your_") &&
      !publicKey?.startsWith("your_");

    const cleanName = sanitizeHeaderValue(form.name);
    const cleanEmail = sanitizeHeaderValue(form.email);
    const resolvedSubject =
      sanitizeHeaderValue(form.subject) || `Portfolio Inquiry from ${cleanName}`;
    const cleanMessage = form.message.trim();

    if (isConfigured && serviceId && templateId && publicKey) {
      setSending(true);
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: cleanName,
            name: cleanName,
            from_email: cleanEmail,
            email: cleanEmail,
            reply_to: cleanEmail,
            subject: resolvedSubject,
            title: resolvedSubject,
            message: cleanMessage,
            to_email: profile.contact.email,
          },
          { publicKey }
        );
        lastSentAtRef.current = Date.now();
        setSubmitted("emailjs");
      } catch {
        setSubmitError(
          "Could not send via EmailJS right now. Please try again or email me directly using the address on the left."
        );
      } finally {
        setSending(false);
      }
      return;
    }

    // Fallback when EmailJS environment variables are not configured yet
    setSubmitted("mailto");
    const subjectLine = encodeURIComponent(resolvedSubject);
    const bodyText = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subjectLine}&body=${bodyText}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden border-t border-white/[0.08] bg-[#060204]/44 pt-20 pb-8 backdrop-blur-[1px]"
    >
      {/* Dramatic Overhead Deep Burgundy Studio Spotlight Cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(159,18,57,0.28),rgba(136,19,55,0.12)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for Opportunities
            </span>

            <h2 className="mt-3.5 font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
              Got a project?
              <span className="mt-1 block bg-gradient-to-r from-[#FB7185] via-[#FECDD3] to-[#F3D5A5] bg-clip-text text-transparent">
                Let&apos;s build it together.
              </span>
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-stone-300/90 sm:text-sm">
              Actively seeking entry-level engineering roles and impactful
              collaborations across full-stack development, data engineering,
              and applied AI/ML.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.1] bg-[#0C070A]/84 px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-red-400/25 bg-red-500/12 text-red-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-stone-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="block truncate text-sm font-medium text-stone-100 hover:text-rose-300"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-stone-300 hover:border-rose-400/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clean GitHub & LinkedIn Pills (Icon + Label only) */}
              <div className="grid grid-cols-2 gap-3 pt-0.5">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0C070A]/88 px-5 py-2.5 text-sm font-medium text-stone-100 backdrop-blur-2xl transition-all hover:border-rose-400/50 hover:bg-[#190810]/90 hover:text-white"
                >
                  <Github className="h-4 w-4 text-white" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0C070A]/88 px-5 py-2.5 text-sm font-medium text-stone-100 backdrop-blur-2xl transition-all hover:border-rose-400/50 hover:bg-[#190810]/90 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-white" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5 px-1 pt-0.5 font-mono-tech text-[11px] text-stone-400">
                <MapPin className="h-3.5 w-3.5 text-red-400" />
                <span>
                  Bengaluru, India · Open to Relocate, Onsite &amp; Remote
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightGlassCard
              showCrosshairs
              spotlightColor="rgba(239, 68, 68, 0.16)"
              className="p-5 sm:p-6"
            >
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {submitted === "emailjs"
                        ? "Message sent to Melston."
                        : "Message prepared for delivery."}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-300">
                      {submitted === "emailjs" ? (
                        <>
                          Thanks for reaching out! Your message has been
                          delivered directly to{" "}
                          <span className="text-rose-300">
                            {profile.contact.email}
                          </span>
                          . I&apos;ll get back to you soon.
                        </>
                      ) : (
                        <>
                          Your default mail client has been opened with your
                          message addressed to{" "}
                          <span className="text-rose-300">
                            {profile.contact.email}
                          </span>
                          . You can also copy my email directly on the left.
                        </>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 text-xs font-medium text-stone-200 hover:bg-white/[0.1]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  {/* Hidden anti-spam honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-stone-400">
                      Quick Topic
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {QUICK_TOPICS.map((topic) => {
                        const active = form.subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, subject: topic }))
                            }
                            className={`rounded-full px-3 py-1 font-mono-tech text-[10.5px] transition-all ${
                              active
                                ? "border border-rose-400/60 bg-red-500/20 text-rose-100"
                                : "border border-white/10 bg-[#050305]/80 text-stone-400 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-stone-400"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name)
                            setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050305]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-600 focus:border-rose-400/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          role="alert"
                          className="mt-1 text-xs text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-stone-400"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050305]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-600 focus:border-rose-400/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          role="alert"
                          className="mt-1 text-xs text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-stone-400"
                    >
                      Subject / Role (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={140}
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      placeholder="Full-Stack Role, Data Engineering, or Collaboration"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050305]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-600 focus:border-rose-400/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-stone-400"
                    >
                      Project or Opportunity Details *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      maxLength={1500}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message)
                          setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Share a brief overview of your project, role, or timeline..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#050305]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-600 focus:border-rose-400/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        role="alert"
                        className="mt-1 text-xs text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <MagneticButton
                      type="submit"
                      disabled={sending}
                      className="group relative overflow-hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#050305] shadow-[0_0_38px_rgba(239,68,68,0.3)] hover:bg-rose-50"
                    >
                      <span
                        aria-hidden="true"
                        className="cta-shimmer pointer-events-none absolute inset-y-0 w-14 -skew-x-12 bg-gradient-to-r from-transparent via-red-400/35 to-transparent"
                      />
                      <span className="relative z-10">
                        {sending ? "Sending..." : "Send Message"}
                      </span>
                      {sending ? (
                        <Loader2 className="relative z-10 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="relative z-10 h-4 w-4" />
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </SpotlightGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
