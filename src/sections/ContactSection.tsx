import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { PROFILE } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters in your message.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedNotice(false);
      return;
    }
    setSubmittedNotice(true);
  };

  const mailtoDraftUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hello Mobeen,\n\n${form.message}\n\n— ${form.name}\n${form.email}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">08 · Contact</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="contact-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Let&apos;s connect &amp; build something meaningful.
          </h2>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Reach out directly via email, phone, WhatsApp, or LinkedIn for collaborations,
            internships, or entry-level opportunities.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Direct channels */}
        <Reveal className="lg:col-span-5">
          <div className="surface-glass flex h-full flex-col gap-4 rounded-3xl p-6 sm:p-7">
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Direct Channels
            </h3>

            {/* Email */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-[var(--accent-cyan)]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--text-muted)]">Email Me</p>
                  <p className="truncate text-sm font-medium">{PROFILE.email}</p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                {copiedKey === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Phones */}
            {PROFILE.phones.map((phone, idx) => (
              <div
                key={phone.raw}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
              >
                <a
                  href={`tel:${phone.raw}`}
                  className="flex min-w-0 items-center gap-3 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-[var(--accent-cyan)]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] text-[var(--text-muted)]">{phone.label}</p>
                    <p className="truncate font-mono text-sm font-medium">{phone.display}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(`phone-${idx}`, phone.raw)}
                  aria-label={`Copy ${phone.label}`}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                >
                  {copiedKey === `phone-${idx}` ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            ))}

            {/* Location (city/district only for privacy) */}
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-400">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Location</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">{PROFILE.location}</p>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="mt-auto grid grid-cols-3 gap-2 pt-2">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-2.5 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-sky-500/20"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </Reveal>

        {/* Contact form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-glass flex h-full flex-col rounded-3xl p-6 sm:p-7"
          >
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
              Client-side validated form. Because this site is statically hosted without a backend
              email service yet, submitting validates your draft and provides a ready-to-send{' '}
              <code className="font-mono">mailto:</code> link instead of claiming delivery.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Ali Khan"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-cyan)] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-cyan)] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="Data Science / Software Engineering Opportunity"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-cyan)] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div className="mt-4 flex-1">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Share a brief note about the role, project, or question…"
                className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-cyan)] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {submittedNotice && (
              <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-500/8 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      No email backend is connected yet
                    </p>
                    <p className="mt-1">
                      Your message passed validation, though it has <strong>not</strong> been sent
                      automatically. To deliver this site with a live form backend, connect a
                      service such as Formspree, EmailJS, or Resend. In the meantime, click below
                      to open this exact draft in your email client.
                    </p>
                    <a
                      href={mailtoDraftUrl}
                      className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[var(--accent-cyan)] hover:underline"
                    >
                      Open Pre-filled Email Draft
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-primary">
                <Send className="h-4 w-4" />
                Validate &amp; Prepare Message
              </button>
              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                <Mail className="h-4 w-4 text-[var(--accent-cyan)]" />
                Email Directly
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
