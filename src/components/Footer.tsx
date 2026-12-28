import { PROFILE, WHATSAPP_URL } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-surface/85 border-t border-navy-light/30 mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="w-9 h-9 rounded-md bg-navy border border-gold/80 text-gold font-display font-bold text-sm tracking-wider flex items-center justify-center">
                {PROFILE.initials}
              </span>
              <span className="font-display font-bold text-lg text-surface">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-surface/70 max-w-sm">
              {PROFILE.education} student at {PROFILE.university} ({PROFILE.duration}). Building responsive websites and full-stack web applications.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs text-gold mb-3">Quick Links</p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a href="#about" className="hover:text-surface transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-surface transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-surface transition-colors">
                  Skills &amp; GitHub
                </a>
              </li>
              <li>
                <a href="#resume" className="hover:text-surface transition-colors">
                  Resume
                </a>
              </li>
              <li>
                <a href="#hire-me" className="hover:text-surface transition-colors">
                  Hire Me
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs text-gold mb-3">Connect</p>
            <div className="space-y-2 text-[14px]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2 hover:text-surface transition-colors"
              >
                <i className="bi bi-envelope" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="flex items-center gap-2 hover:text-surface transition-colors tabular-nums"
              >
                <i className="bi bi-telephone" aria-hidden="true" />
                <span>{PROFILE.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={WHATSAPP_URL()}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                >
                  <i className="bi bi-whatsapp" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                >
                  <i className="bi bi-github" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                >
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-surface/60">
          <span>© 2026 {PROFILE.name} · {PROFILE.location}</span>
          <span>Built with React, Tailwind CSS &amp; Bootstrap Icons</span>
        </div>
      </div>
    </footer>
  );
}
