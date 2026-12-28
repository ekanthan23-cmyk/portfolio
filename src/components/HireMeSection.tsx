import { FREELANCE_SERVICES, PROFILE } from '../data/portfolio';

interface HireMeSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function HireMeSection({ onSelectService }: HireMeSectionProps) {
  return (
    <section id="hire-me" className="bg-surface border-y border-rule">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Work With Me
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-ink-secondary">
              Available for freelance website development, student/personal projects, and{' '}
              <strong className="text-ink">{PROFILE.preferredRole}</strong> opportunities.
            </p>
          </div>

          <div className="rounded-lg border border-navy/25 bg-navy-tint px-5 py-3.5 shrink-0">
            <p className="font-mono text-[11px] text-navy">Starting Project Price</p>
            <p className="font-display text-2xl font-bold text-navy tabular-nums">
              ₹1,000 onwards
            </p>
            <p className="text-xs text-ink-secondary">
              Final quote depends on requirements &amp; scope
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FREELANCE_SERVICES.map((service) => (
            <div
              key={service.id}
              className="rounded-lg border border-rule bg-paper p-6 flex flex-col justify-between hover:border-navy/40 transition-colors"
            >
              <div>
                <span className="w-10 h-10 rounded-md bg-navy text-gold flex items-center justify-center mb-4">
                  <i className={`bi ${service.icon} text-lg`} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {service.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-display font-semibold text-navy hover:underline self-start cursor-pointer"
              >
                <span>Inquire about this</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Clear Hire Me Banner */}
        <div className="mt-10 rounded-lg bg-navy text-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold">
              Looking for an intern or need a clean website built?
            </h3>
            <p className="mt-1.5 text-sm text-surface/80 max-w-2xl">
              Preferred role: {PROFILE.preferredRole}. Comfortable with HTML, CSS, JavaScript, React, Bootstrap, Tailwind CSS, Node.js, MongoDB, and Python.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-navy-dark font-display font-semibold text-sm hover:bg-[#e1b864] transition-colors whitespace-nowrap"
            >
              <i className="bi bi-send-fill text-xs" aria-hidden="true" />
              <span>Contact for Project</span>
            </a>
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-white/25 text-surface font-display font-semibold text-sm hover:bg-white/10 transition-colors whitespace-nowrap tabular-nums"
            >
              <i className="bi bi-telephone" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
