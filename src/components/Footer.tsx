import React, { useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/portfolio';
import { Logo } from './Logo';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

export const Footer: React.FC = () => {
  const [notice, setNotice] = useState<string | null>(null);
  const year = CURRENT_YEAR;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="surface-primary border-t border-line pt-12 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-line">
          {/* Left: SJ Monogram */}
          <a href="#home" aria-label="Back to top">
            <Logo size="sm" showSubtitle />
          </a>

          {/* Center: Quick Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-[14px] font-medium text-body hover:text-[#E50914] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social icons + Back to Top */}
          <div className="flex flex-col items-start lg:items-end gap-2">
            <div className="flex items-center gap-2.5">
              {(['github', 'linkedin', 'email'] as const).map((id) => {
                const social = SITE_CONFIG.socials.find((s) => s.id === id);
                const Icon = SOCIAL_ICONS[id];
                if (!social) return null;

                if (social.url) {
                  return (
                    <a
                      key={id}
                      href={social.url}
                      target={id === 'email' ? undefined : '_blank'}
                      rel={id === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={social.label}
                      className="w-9 h-9 rounded-full border border-line text-ink hover:bg-[#E50914] hover:text-white hover:border-[#E50914] flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                }

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() =>
                      setNotice((prev) =>
                        prev === social.label ? null : social.label
                      )
                    }
                    aria-label={`${social.label} — not yet configured`}
                    title={`${social.label} (not yet provided)`}
                    className="w-9 h-9 rounded-full border border-line text-body hover:text-[#E50914] hover:border-[#E50914]/50 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={scrollToTop}
                className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-secondary)] border border-line hover:border-[#E50914] text-[12.5px] font-semibold text-ink hover:text-[#E50914] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Top</span>
              </button>
            </div>
            {notice && (
              <span className="text-[11.5px] text-caption">
                {notice} link is not yet configured.
              </span>
            )}
          </div>
        </div>

        {/* Bottom Legal & Tagline */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-caption">
          <p>&copy; {year} {SITE_CONFIG.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{SITE_CONFIG.footerCredit}</span>
            <span className="hidden sm:inline opacity-40">&bull;</span>
            <span className="text-body font-medium">{SITE_CONFIG.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
