import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
} from 'lucide-react';
import { profile } from '../../data';
import { submitContactForm } from '../../services/api';
import { Reveal } from '../ui/Reveal';

interface ContactProps {
  onResumeClick: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact({ onResumeClick }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name' && trimmed.length < 2) return 'Please enter your name (at least 2 characters).';
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    if (field === 'subject' && trimmed.length < 3) return 'Please add a short subject (at least 3 characters).';
    if (field === 'message' && trimmed.length < 10) return 'Please write a message of at least 10 characters.';
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const clearError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const nextErrors: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      subject: validateField('subject', subject),
      message: validateField('message', message),
    };
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as (keyof FieldErrors)[]).find(
      (key) => Boolean(nextErrors[key])
    );
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        website,
      });

      if (res.status === 'sent') {
        setFeedback({ type: 'success', text: res.message });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setFeedback({ type: 'info', text: res.message });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to reach the contact backend. Please verify the FastAPI server is running.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Contact Stack + Hairline Key-Value Rows */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B45309]">
              Let&apos;s Connect
            </p>
            <h2
              id="contact-heading"
              className="mt-4 text-4xl font-bold uppercase tracking-tight text-[#00171F] sm:text-5xl leading-[1.04]"
            >
              Let&apos;s Build{' '}
              <span className="text-[#B45309]">Something</span> Impactful.
            </h2>
            <p className="mt-5 text-sm text-[#5E6472] leading-relaxed sm:text-base">
              Have an idea, software role, AI collaboration, or hackathon project in mind? Reach
              out directly or send a validated message through the form.
            </p>

            {/* Hairline-separated key-value rows (stacks cleanly on narrow phones) */}
            <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex min-h-[56px] flex-col items-start justify-center gap-1 py-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#5E6472]">
                  <Linkedin className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[#00171F] group-hover:text-[#B45309]">
                  <span>in/mali-gaurav1606</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <div className="flex min-h-[56px] flex-col items-start justify-center gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#5E6472]">
                  <Github className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#00171F] hover:text-[#B45309]"
                  >
                    <span>@{profile.githubUsername}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#5E6472]">
                    VITE_GITHUB_USERNAME
                  </span>
                )}
              </div>

              <div className="flex min-h-[56px] flex-col items-start justify-center gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#5E6472]">
                  <Mail className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span>Email</span>
                </span>
                {profile.emailConfigured ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-sm font-medium text-[#00171F] hover:text-[#B45309] sm:truncate"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#5E6472]">
                    VITE_CONTACT_EMAIL
                  </span>
                )}
              </div>

              {profile.phone ? (
                <div className="flex min-h-[56px] flex-col items-start justify-center gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#5E6472]">
                    <Phone className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                    <span>Contact No.</span>
                  </span>
                  <a
                    href={`tel:+91${profile.phone}`}
                    className="text-sm font-medium text-[#00171F] hover:text-[#B45309]"
                  >
                    {profile.phone}
                  </a>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onResumeClick}
              className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFBF0] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#00171F] transition-colors hover:border-[#B45309]"
            >
              <Download className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-title"
              className="card-surface rounded-3xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-8 shadow-2xl shadow-slate-900/5"
            >
              <h3 id="contact-form-title" className="sr-only-safe">
                Contact Form
              </h3>

              {/* Honeypot */}
              <div className="sr-only-safe" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]"
                  >
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError('name');
                    }}
                    onBlur={() => handleBlur('name', name)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="form-control min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-base text-[#00171F] placeholder-[#5E6472]/50 focus:border-[#B45309] focus:outline-none sm:text-sm"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-[#92400E]">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    onBlur={() => handleBlur('email', email)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="form-control min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-base text-[#00171F] placeholder-[#5E6472]/50 focus:border-[#B45309] focus:outline-none sm:text-sm"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-[#92400E]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]"
                >
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    clearError('subject');
                  }}
                  onBlur={() => handleBlur('subject', subject)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Opportunity, collaboration, or project idea"
                  className="form-control min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-base text-[#00171F] placeholder-[#5E6472]/50 focus:border-[#B45309] focus:outline-none sm:text-sm"
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-[#92400E]">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError('message');
                  }}
                  onBlur={() => handleBlur('message', message)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your role, project, or inquiry..."
                  className="form-control w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-base text-[#00171F] placeholder-[#5E6472]/50 focus:border-[#B45309] focus:outline-none sm:text-sm"
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#92400E]">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {feedback ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    feedback.type === 'success'
                      ? 'border-[#FFC107]/60 bg-[#FFC107]/15 text-[#B45309]'
                      : feedback.type === 'info'
                      ? 'border-[#F59E0B]/60 bg-[#FEF3C7]/30 text-[#92400E]'
                      : 'border-[#FCA5A5]/70 bg-[#FEF2F2]/40 text-[#B91C1C]'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
                <p className="text-[11px] text-[#5E6472]">
                  Server-validated · Rate limited · Honeypot protected
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFC107] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#00171F] shadow-sm transition-colors hover:bg-[#E5AD06] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
