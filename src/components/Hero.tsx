import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/portfolio';
import { HeroCyberIllustration } from './CyberIllustration';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: Mail,
};

export const Hero: React.FC = () => {
  const [socialTip, setSocialTip] = useState<string | null>(null);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden bg-[var(--bg-hero)] border-b border-line transition-colors duration-350"
    >
      {/* Subtle architectural editorial background accents */}
      <div
        className="absolute inset-0 subtle-editorial-grid opacity-60 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 75% 40%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 75% 40%, black 20%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      {/* Diagonal soft tonal accent inspired by reference layout */}
      <div
        className="absolute -bottom-24 left-1/3 w-[520px] h-[220px] bg-white/55 dark:bg-white/[0.02] -rotate-[18deg] rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:min-h-[calc(86vh-76px)] lg:flex lg:items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Left Side — Personal Introduction */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-body mb-4"
            >
              Hello, I&rsquo;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading font-extrabold text-ink leading-[1.06] tracking-[-0.035em]"
              style={{ fontSize: 'clamp(2.55rem, 5vw, 4.15rem)' }}
            >
              {SITE_CONFIG.firstName}{' '}
              <span className="text-[#E50914] inline-block">{SITE_CONFIG.lastName}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 space-y-1"
            >
              <p
                className="font-heading font-medium text-ink/90 tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.85rem)' }}
              >
                {SITE_CONFIG.profession}
              </p>
              <p className="text-[14.5px] sm:text-[15.5px] font-medium text-[#E50914]">
                {SITE_CONFIG.secondaryTitle}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-body max-w-[52ch]"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-[14.5px] font-semibold shadow-[0_14px_28px_-10px_rgba(229,9,20,0.55)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white dark:bg-[#151D28] border border-gray-300 dark:border-white/15 hover:border-[#E50914] text-ink text-[14.5px] font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
                <Mail className="w-4 h-4 text-body" />
              </a>
            </motion.div>

            {/* Minimal Social Icons (unconfigured honestly until details provided) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2.5">
                {(['linkedin', 'github', 'email'] as const).map((id) => {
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
                        className="w-10 h-10 rounded-full border border-line bg-white/80 dark:bg-[#151D28] text-ink hover:bg-[#E50914] hover:text-white hover:border-[#E50914] flex items-center justify-center transition-all"
                      >
                        <Icon className="w-[17px] h-[17px]" />
                      </a>
                    );
                  }

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        setSocialTip((prev) =>
                          prev === social.label ? null : social.label
                        )
                      }
                      aria-label={`${social.label} — not yet configured`}
                      title={`${social.label} (not yet provided)`}
                      className="w-10 h-10 rounded-full border border-line bg-white/80 dark:bg-[#151D28] text-body hover:text-[#E50914] hover:border-[#E50914]/50 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <Icon className="w-[17px] h-[17px]" />
                    </button>
                  );
                })}
                <span className="ml-2 text-[12px] text-caption">
                  {socialTip
                    ? `${socialTip} link not yet added.`
                    : 'Social links will be added soon.'}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Side — Custom Cybersecurity Workstation Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 relative"
          >
            <HeroCyberIllustration />
          </motion.div>
        </div>

        {/* Minimal Animated Scroll Down Indicator (bottom-right) */}
        <a
          href="#skills-overview"
          aria-label="Scroll down to technical skills overview"
          className="hidden lg:flex flex-col items-center gap-2 absolute bottom-7 right-8 text-caption hover:text-[#E50914] transition-colors group"
        >
          <span className="w-[1px] h-8 bg-current opacity-40 group-hover:opacity-100 transition-opacity" />
          <span className="text-[11px] font-medium tracking-wider uppercase [writing-mode:horizontal-tb]">
            Scroll
          </span>
          <span className="text-[11px] font-medium -mt-2 text-center leading-none">
            Down
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};
