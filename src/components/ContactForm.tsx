import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'unconfigured'; text: string }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    } else if (values.fullName.trim().length < 2) {
      next.fullName = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      next.subject = 'Please add a subject.';
    }

    if (!values.message.trim()) {
      next.message = 'Please write a short message.';
    } else if (values.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }

    return next;
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (status.type !== 'idle') {
        setStatus({ type: 'idle' });
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'idle' });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      if (!SITE_CONFIG.contactFormEndpoint) {
        // Honest behavior: never show fake success notifications when no backend is configured
        await new Promise((resolve) => setTimeout(resolve, 450));
        setStatus({
          type: 'unconfigured',
          text: 'Your inputs are valid, but message delivery is currently unavailable because no email service or backend endpoint has been configured yet. Connect an endpoint in src/data/portfolio.ts to enable live submissions.',
        });
        return;
      }

      const res = await fetch(SITE_CONFIG.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setForm({ fullName: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been delivered successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to send your message right now. Please try again later once the contact service is available.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const emailConfig = SITE_CONFIG.socials.find((s) => s.id === 'email');
  const linkedinConfig = SITE_CONFIG.socials.find((s) => s.id === 'linkedin');
  const githubConfig = SITE_CONFIG.socials.find((s) => s.id === 'github');

  const contactCards = [
    {
      id: 'email',
      label: 'Email',
      value: emailConfig?.url ? emailConfig.displayValue : 'Not yet provided',
      url: emailConfig?.url ?? null,
      icon: Mail,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: linkedinConfig?.url ? linkedinConfig.displayValue : 'Not yet provided',
      url: linkedinConfig?.url ?? null,
      icon: LinkedInIcon,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: githubConfig?.url ? githubConfig.displayValue : 'Not yet provided',
      url: githubConfig?.url ?? null,
      icon: GitHubIcon,
    },
    {
      id: 'location',
      label: 'Location',
      value: SITE_CONFIG.location,
      url: null,
      icon: MapPin,
    },
  ];

  const inputBase =
    'w-full rounded-xl px-4 py-3 text-[14.5px] bg-[var(--bg-secondary)] border text-ink placeholder:text-caption transition-colors focus:outline-none focus:border-[#E50914] focus:ring-2 focus:ring-[#E50914]/15';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="surface-primary py-20 sm:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Side — Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3 block">
              Get In Touch
            </span>
            <h2
              id="contact-heading"
              className="font-heading font-extrabold text-ink leading-[1.12] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)' }}
            >
              Let&rsquo;s Connect
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-body">
              Have an interesting cybersecurity project, internship opportunity, collaboration idea, or just want to talk about technology? Feel free to connect with me.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const inner = (
                  <>
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        card.id === 'location' || card.url
                          ? 'bg-[#E50914]/10 text-[#E50914] group-hover:bg-[#E50914] group-hover:text-white'
                          : 'bg-gray-100 dark:bg-white/[0.06] text-caption'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-semibold uppercase tracking-wider text-caption">
                        {card.label}
                      </p>
                      <p
                        className={`text-[14.5px] font-semibold truncate mt-0.5 ${
                          card.id === 'location' || card.url
                            ? 'text-ink'
                            : 'text-body italic font-medium'
                        }`}
                      >
                        {card.value}
                      </p>
                    </div>
                  </>
                );

                if (card.url) {
                  return (
                    <a
                      key={card.id}
                      href={card.url}
                      target={card.id === 'email' ? undefined : '_blank'}
                      rel={card.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="surface-card rounded-2xl p-4 flex items-center gap-4 group hover:border-[#E50914]/40 hover:-translate-y-0.5"
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <div
                    key={card.id}
                    className="surface-card rounded-2xl p-4 flex items-center gap-4 group"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side — Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              {/* Transparent notice when no backend endpoint is configured */}
              {!SITE_CONFIG.contactFormEndpoint && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/90 dark:border-amber-500/25 dark:bg-amber-500/10 px-4 py-3 text-[12.8px] leading-relaxed text-amber-900 dark:text-amber-200">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Message delivery is not yet connected to a backend email service. You can still test form validation below — no fake confirmation will be shown.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-[13px] font-semibold text-ink mb-2"
                  >
                    Full Name <span className="text-[#E50914]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange('fullName')}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={`${inputBase} ${
                      errors.fullName ? 'border-[#E50914]' : 'border-line'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 text-[12px] font-medium text-[#E50914]"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-semibold text-ink mb-2"
                  >
                    Email Address <span className="text-[#E50914]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBase} ${
                      errors.email ? 'border-[#E50914]' : 'border-line'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 text-[12px] font-medium text-[#E50914]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[13px] font-semibold text-ink mb-2"
                >
                  Subject <span className="text-[#E50914]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Internship inquiry, collaboration, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`${inputBase} ${
                    errors.subject ? 'border-[#E50914]' : 'border-line'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 text-[12px] font-medium text-[#E50914]"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-semibold text-ink mb-2"
                >
                  Message <span className="text-[#E50914]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`${inputBase} resize-y min-h-[120px] ${
                    errors.message ? 'border-[#E50914]' : 'border-line'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 text-[12px] font-medium text-[#E50914]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Dynamic honest status banner */}
              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 dark:border-[#E50914]/35 dark:bg-[#E50914]/12 px-4 py-3 text-[13px] leading-relaxed text-[#B80012] dark:text-[#FF858C]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/12 px-4 py-3 text-[13px] leading-relaxed text-emerald-800 dark:text-[#00E5A0]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 dark:border-[#E50914]/35 dark:bg-[#E50914]/12 px-4 py-3 text-[13px] leading-relaxed text-[#B80012] dark:text-[#FF858C]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#E50914] hover:bg-[#B80012] disabled:opacity-70 text-white text-[14.5px] font-semibold shadow-[0_14px_28px_-10px_rgba(229,9,20,0.5)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
