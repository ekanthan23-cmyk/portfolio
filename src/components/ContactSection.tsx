import { useState, useEffect, FormEvent } from 'react';
import { FREELANCE_SERVICES, PROFILE, WHATSAPP_URL } from '../data/portfolio';

interface ContactSectionProps {
  selectedService?: string;
}

const ROLE_OPTIONS = [
  'College Student',
  'Working Professional',
  'Other Professional',
] as const;

const SERVICE_OPTIONS = [
  'Internship / Hiring Opportunity',
  ...FREELANCE_SERVICES.map((s) => s.title),
  'General Inquiry',
];

export default function ContactSection({ selectedService = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [subject, setSubject] = useState('');
  const [service, setService] = useState(selectedService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubject(`Project Inquiry: ${selectedService}`);
    }
  }, [selectedService]);

  const buildMailtoHref = () => {
    const mailSubject = subject.trim() || `${service} — ${name.trim() || 'Portfolio Inquiry'}`;
    const mailBody = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Role: ${role}`,
      `Service: ${service}`,
      '',
      message.trim(),
    ].join('\n');
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const buildWhatsAppHref = () => {
    if (!name.trim() && !message.trim()) return WHATSAPP_URL();
    const text = [
      `Hi Kanthan, my name is ${name.trim() || 'a visitor'}.`,
      role ? `Role: ${role}` : '',
      service ? `Service: ${service}` : '',
      subject.trim() ? `Subject: ${subject.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      '',
      message.trim() || 'I would like to connect regarding an opportunity.',
    ]
      .filter(Boolean)
      .join('\n');
    return WHATSAPP_URL(text);
  };

  const validate = () => {
    if (!name.trim()) {
      setError('Please enter your name.');
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!role) {
      setError('Please select your role.');
      return false;
    }
    if (!subject.trim()) {
      setError('Please enter a subject.');
      return false;
    }
    if (!message.trim()) {
      setError('Please write your message.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setFallbackMode(false);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role,
          subject: subject.trim(),
          service,
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.delivered) {
        setSuccessMsg(
          data.message || `Your message was sent directly to ${PROFILE.email}.`
        );
        setName('');
        setEmail('');
        setRole('');
        setSubject('');
        setMessage('');
      } else {
        setFallbackMode(data.configured === false || response.status === 503);
        setError(
          data.error ||
            'Unable to send directly right now. Please use the Email App or WhatsApp option below.'
        );
      }
    } catch {
      setFallbackMode(true);
      setError(
        'Could not reach the email server right now. Please send directly using your Email App or WhatsApp below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Direct Working Contact Details */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Contact Me
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-secondary">
            I am open to Frontend Developer / Web Developer internships and website development projects. Feel free to contact me using any option below.
          </p>

          <div className="mt-7 space-y-3">
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="flex items-center gap-4 p-4 rounded-lg border border-rule bg-surface hover:border-navy transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-navy-tint text-navy flex items-center justify-center shrink-0">
                <i className="bi bi-telephone-fill" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono text-ink-muted">Phone</p>
                <p className="font-display font-semibold text-ink tabular-nums">
                  {PROFILE.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={WHATSAPP_URL()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg border border-rule bg-surface hover:border-[#1f7a4c] transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-[#e8f5ee] text-[#1f7a4c] flex items-center justify-center shrink-0">
                <i className="bi bi-whatsapp text-lg" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono text-ink-muted">WhatsApp Direct Chat</p>
                <p className="font-display font-semibold text-ink tabular-nums">
                  Chat on WhatsApp ({PROFILE.phoneDisplay})
                </p>
              </div>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-4 p-4 rounded-lg border border-rule bg-surface hover:border-navy transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-navy-tint text-navy flex items-center justify-center shrink-0">
                <i className="bi bi-envelope-fill" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-mono text-ink-muted">Email</p>
                <p className="font-display font-semibold text-ink truncate">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-lg border border-rule bg-surface hover:border-navy transition-colors"
              >
                <i className="bi bi-github text-xl text-ink" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-ink-muted">GitHub</p>
                  <p className="text-xs font-semibold text-ink truncate">
                    {PROFILE.githubUsername}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-lg border border-rule bg-surface hover:border-navy transition-colors"
              >
                <i className="bi bi-linkedin text-xl text-navy" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-ink-muted">LinkedIn</p>
                  <p className="text-xs font-semibold text-ink truncate">Kanthan E</p>
                </div>
              </a>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border border-rule bg-paper">
              <i className="bi bi-geo-alt-fill text-navy mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-mono text-ink-muted">Location</p>
                <p className="text-sm font-medium text-ink">{PROFILE.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Send a Message Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-rule bg-surface p-6 sm:p-8 space-y-5"
            noValidate
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">Send a Message</h3>
              <p className="text-sm text-ink-muted mt-1">
                Messages are delivered to {PROFILE.email}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  maxLength={150}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-role"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Your Role
                </label>
                <select
                  id="contact-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
                >
                  <option value="">Select your role</option>
                  {ROLE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  Service
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-ink mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                maxLength={160}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Write a short subject"
                className="w-full px-3.5 py-2.5 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-ink mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                maxLength={3000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the internship role, website project, or inquiry"
                className="w-full px-3.5 py-2.5 rounded-md border border-rule bg-paper text-sm text-ink leading-relaxed focus:outline-none focus:border-navy resize-y"
              />
            </div>

            {error && (
              <div className="text-xs font-mono text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-3 space-y-2.5">
                <p className="flex items-start gap-2">
                  <i className="bi bi-exclamation-circle mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
                {fallbackMode && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-navy text-surface font-display font-semibold text-xs hover:bg-navy-dark transition-colors"
                    >
                      <i className="bi bi-envelope-arrow-up" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#1f7a4c] text-[#1f7a4c] bg-surface font-display font-semibold text-xs hover:bg-[#e8f5ee] transition-colors"
                    >
                      <i className="bi bi-whatsapp" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            {successMsg && (
              <p className="text-xs font-mono text-navy bg-navy-tint border border-navy/20 rounded-md px-3.5 py-2.5 flex items-center gap-2">
                <i className="bi bi-check2-circle shrink-0" aria-hidden="true" />
                <span>{successMsg}</span>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-navy text-surface font-display font-semibold text-sm hover:bg-navy-dark disabled:opacity-60 transition-colors cursor-pointer"
              >
                <i className="bi bi-send" aria-hidden="true" />
                <span>{submitting ? 'Sending…' : 'Send Message'}</span>
              </button>
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#1f7a4c] text-[#1f7a4c] bg-surface font-display font-semibold text-sm hover:bg-[#e8f5ee] transition-colors"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
