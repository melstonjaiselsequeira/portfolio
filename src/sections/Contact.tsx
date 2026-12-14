import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { ActionSpiralMotif } from '../animations/ActionSpiralMotif';
import { MagneticButton } from '../animations/MagneticButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'mailto-fallback' | 'error';

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim()) {
      next.message = 'Please enter a message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setFeedback('');

    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    const hasEmailJsConfig =
      Boolean(serviceId && templateId && publicKey) &&
      serviceId !== 'your_service_id' &&
      templateId !== 'your_template_id' &&
      publicKey !== 'your_public_key';

    if (hasEmailJsConfig && serviceId && templateId && publicKey) {
      setStatus('sending');
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            reply_to: form.email.trim(),
            time: new Date().toLocaleString(),
          },
          publicKey
        );
        setStatus('success');
        setFeedback('Your message has been delivered. I will respond soon.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        console.error('EmailJS submission failed:', err);
        setStatus('error');
        setFeedback(
          `Delivery failed. Please try again or email me directly at ${profile.email}.`
        );
      }
      return;
    }

    // Honest real fallback when EmailJS env vars are not yet configured:
    // Opens the visitor's email client with pre-populated subject & body.
    const mailtoSubject = encodeURIComponent(form.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus('mailto-fallback');
    setFeedback(
      `Opened your email client to send directly to ${profile.email}. (Configure VITE_EMAILJS_* environment variables to enable direct in-page delivery.)`
    );
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <ActionSpiralMotif
        accent="ember"
        size={260}
        className="absolute -right-20 bottom-12 hidden opacity-20 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="07"
          eyebrow="Get in Touch"
          title="Let's Build Something Meaningful."
          description="Open to entry-level software engineering, data engineering, and AI/ML opportunities, as well as technical collaborations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Channels Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="editorial-card flex flex-col justify-between rounded-2xl p-7 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-ivory">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-silver">
                Reach out directly via email, phone, or LinkedIn — or download my full resume below.
              </p>

              <div className="mt-8 space-y-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-start gap-4 rounded-xl border border-ivory/8 bg-obsidian/60 p-4 transition-colors hover:border-cobalt/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cobalt/25 bg-cobalt/10 text-cobalt">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-medium text-ivory group-hover:text-cobalt">
                      {profile.email}
                    </span>
                  </div>
                </a>

                <a
                  href={profile.phoneHref}
                  className="group flex items-start gap-4 rounded-xl border border-ivory/8 bg-obsidian/60 p-4 transition-colors hover:border-cobalt/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet/25 bg-violet/10 text-violet">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                      Phone
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-ivory group-hover:text-cobalt">
                      {profile.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-ivory/8 bg-obsidian/60 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ember/25 bg-ember/10 text-ember">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                      Location
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-ivory">
                      {profile.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-ivory/10 pt-6">
              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ivory/15 bg-obsidian px-4 py-2.5 text-xs font-medium text-ivory transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ivory/15 bg-obsidian px-4 py-2.5 text-xs font-medium text-ivory transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <MagneticButton
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="w-full rounded-full bg-ivory py-3 text-xs font-semibold text-obsidian hover:bg-cobalt hover:text-ivory"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="editorial-card rounded-2xl p-7 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-silver"
                  >
                    Name <span className="text-ember">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    value={form.name}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-ivory/12 bg-obsidian px-4 py-3 text-base text-ivory placeholder:text-silver/60 focus:border-cobalt focus:outline-none sm:text-sm"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-ember">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-silver"
                  >
                    Email <span className="text-ember">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    value={form.email}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-ivory/12 bg-obsidian px-4 py-3 text-base text-ivory placeholder:text-silver/60 focus:border-cobalt focus:outline-none sm:text-sm"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-ember">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-silver"
                >
                  Subject <span className="text-ember">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  value={form.subject}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  placeholder="Role opportunity, project collaboration, or inquiry"
                  className="w-full rounded-xl border border-ivory/12 bg-obsidian px-4 py-3 text-base text-ivory placeholder:text-silver/60 focus:border-cobalt focus:outline-none sm:text-sm"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-ember">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-silver"
                >
                  Message <span className="text-ember">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  value={form.message}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  placeholder="Tell me about the opportunity, project, or idea..."
                  className="w-full resize-none rounded-xl border border-ivory/12 bg-obsidian px-4 py-3 text-base text-ivory placeholder:text-silver/60 focus:border-cobalt focus:outline-none sm:text-sm"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-ember">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback */}
              {(status === 'success' || status === 'mailto-fallback') && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-cobalt/35 bg-cobalt/10 p-4 text-sm text-ivory"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                  <p>{feedback}</p>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-ember/40 bg-ember/10 p-4 text-sm text-ivory"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  <p>{feedback}</p>
                </div>
              )}

              <MagneticButton
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-full bg-ivory py-3.5 text-sm font-semibold text-obsidian hover:bg-cobalt hover:text-ivory disabled:opacity-60 sm:w-auto sm:px-8"
              >
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                <Send className="h-4 w-4" />
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
