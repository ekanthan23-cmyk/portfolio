import { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills & GitHub' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-navy text-surface transition-shadow duration-200 ${
        scrolled ? 'shadow-md border-b border-navy-light/50' : 'border-b border-white/10'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Personal KE monogram logo + name */}
        <a
          href="#about"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
          aria-label="Kanthan E — Home"
        >
          <span className="w-9 h-9 rounded-md bg-navy-dark border border-gold/80 text-gold font-display font-bold text-sm tracking-wider flex items-center justify-center transition-colors group-hover:bg-gold group-hover:text-navy-dark">
            {PROFILE.initials}
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-surface">
            {PROFILE.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-surface/85 hover:text-surface relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gold after:transition-all after:duration-200 hover:after:w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Hire Me CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#hire-me"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gold text-navy-dark font-display font-semibold text-[13px] hover:bg-[#e1b864] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-surface"
          >
            <i className="bi bi-briefcase-fill text-xs" aria-hidden="true" />
            <span>Hire Me</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-md border border-white/25 text-surface hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <i className={`bi ${mobileOpen ? 'bi-x-lg' : 'bi-list'} text-lg`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-navy-dark border-t border-white/10 px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between py-2.5 px-2 text-[15px] font-medium text-surface/90 hover:text-gold border-b border-white/10 last:border-b-0 transition-colors"
            >
              <span>{link.label}</span>
              <i className="bi bi-arrow-right text-sm text-surface/50" aria-hidden="true" />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
