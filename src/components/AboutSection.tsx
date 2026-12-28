import { PROFILE, WHATSAPP_URL } from '../data/portfolio';

export default function AboutSection() {
  return (
    <section id="about" className="bg-surface border-b border-rule">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        {/* Clean Two-Column Introduction & Compact Profile Photo */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Introduction, Personal Info & CTAs */}
          <div className="md:col-span-8 space-y-5">
            <div>
              <p className="font-mono text-xs font-medium text-navy">
                {PROFILE.availability}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-ink leading-[1.12] mt-2">
                Hi, I’m {PROFILE.name}
              </h1>
              <p className="font-display text-lg sm:text-xl font-medium text-navy mt-1">
                {PROFILE.role} · B.Tech CSE Student
              </p>
              <p className="mt-3.5 text-[15.5px] leading-[1.7] text-ink-secondary max-w-[62ch]">
                {PROFILE.intro} {PROFILE.careerObjective}
              </p>
            </div>

            {/* Compact Personal Info Grid right alongside introduction */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t border-rule text-sm">
              <div>
                <dt className="font-mono text-[11px] text-ink-muted">Education</dt>
                <dd className="text-ink font-medium mt-0.5">
                  {PROFILE.education} ({PROFILE.duration})
                </dd>
                <dd className="text-xs text-ink-secondary">{PROFILE.university}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-ink-muted">Location</dt>
                <dd className="text-ink font-medium mt-0.5">{PROFILE.location}</dd>
                <dd className="text-xs text-ink-secondary">
                  Class of {PROFILE.graduationYear}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-ink-muted">Preferred Role</dt>
                <dd className="text-ink font-medium mt-0.5">{PROFILE.preferredRole}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-ink-muted">Languages</dt>
                <dd className="text-ink font-medium mt-0.5">
                  {PROFILE.languagesSpoken.join(' · ')}
                </dd>
              </div>
            </dl>

            {/* Primary CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#hire-me"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-navy text-surface font-display font-semibold text-sm hover:bg-navy-dark transition-colors whitespace-nowrap"
              >
                <i className="bi bi-briefcase" aria-hidden="true" />
                <span>Hire Me</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-rule-strong bg-surface text-ink font-display font-semibold text-sm hover:border-navy hover:text-navy transition-colors whitespace-nowrap"
              >
                <i className="bi bi-code-square" aria-hidden="true" />
                <span>View Projects</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-navy font-display font-semibold text-sm hover:bg-navy-tint transition-colors whitespace-nowrap"
              >
                <i className="bi bi-envelope" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact, Proportional Profile Photo */}
          <div className="md:col-span-4 flex flex-col items-start md:items-end">
            <div className="w-full max-w-[230px] rounded-lg overflow-hidden border border-rule bg-subtle shadow-sm">
              <img
                src={PROFILE.portraitUrl}
                alt={`Portrait of ${PROFILE.name}`}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </div>

            <div className="mt-4 w-full max-w-[230px] flex items-center justify-between gap-2 text-sm text-ink-secondary">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-md border border-rule bg-paper flex items-center justify-center hover:border-navy hover:text-navy transition-colors"
                aria-label="GitHub profile"
              >
                <i className="bi bi-github" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-md border border-rule bg-paper flex items-center justify-center hover:border-navy hover:text-navy transition-colors"
                aria-label="LinkedIn profile"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
              </a>
              <a
                href={WHATSAPP_URL()}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-md border border-rule bg-paper flex items-center justify-center hover:border-[#1f7a4c] hover:text-[#1f7a4c] transition-colors"
                aria-label="WhatsApp chat"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="w-9 h-9 rounded-md border border-rule bg-paper flex items-center justify-center hover:border-navy hover:text-navy transition-colors"
                aria-label="Email Kanthan E"
              >
                <i className="bi bi-envelope" aria-hidden="true" />
              </a>
              <a
                href="#resume"
                className="w-9 h-9 rounded-md border border-rule bg-paper flex items-center justify-center hover:border-navy hover:text-navy transition-colors"
                aria-label="View Resume"
              >
                <i className="bi bi-file-earmark-pdf" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Concise Background Details Row */}
        <div className="mt-10 pt-8 border-t border-rule grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-rule bg-paper p-5">
            <div className="flex items-center gap-2 text-navy font-display font-semibold text-sm">
              <i className="bi bi-mortarboard-fill" aria-hidden="true" />
              <span>Academic Background</span>
            </div>
            <p className="mt-2.5 font-semibold text-ink text-sm">
              {PROFILE.university} — {PROFILE.education} ({PROFILE.duration})
            </p>
            <p className="text-xs text-ink-muted mt-0.5">{PROFILE.universityLocation}</p>
            <p className="mt-3 pt-3 border-t border-rule font-medium text-ink text-sm">
              {PROFILE.highSchool}
            </p>
            <p className="text-xs text-ink-muted mt-0.5">{PROFILE.highSchoolDetails}</p>
          </div>

          <div className="rounded-lg border border-rule bg-paper p-5">
            <div className="flex items-center gap-2 text-navy font-display font-semibold text-sm">
              <i className="bi bi-compass-fill" aria-hidden="true" />
              <span>Development Focus &amp; Availability</span>
            </div>
            <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-sm text-ink-secondary">
              {PROFILE.interests.map((interest) => (
                <li key={interest} className="flex items-start gap-2">
                  <i className="bi bi-check2 text-navy mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 pt-3 border-t border-rule text-xs text-ink-muted">
              Available for internship roles and freelance website development. {PROFILE.compensationNote}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
