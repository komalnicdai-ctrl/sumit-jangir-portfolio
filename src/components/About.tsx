import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/portfolio';
import { AboutCyberIllustration } from './CyberIllustration';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative surface-secondary py-20 sm:py-28 overflow-x-clip border-b border-line"
    >
      {/* Subtle decorative dot matrix on top-right echoing reference layout */}
      <div
        className="hidden md:block absolute top-14 right-10 w-24 h-24 dot-accent-matrix opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Side — Custom Cybersecurity Workstation Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative pb-6 lg:pb-0"
          >
            <AboutCyberIllustration />
          </motion.div>

          {/* Right Side — Personal Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3">
              About Me
            </span>

            <h2
              id="about-heading"
              className="font-heading font-extrabold text-ink leading-[1.12] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)' }}
            >
              I&rsquo;m {SITE_CONFIG.firstName}{' '}
              <span className="text-[#E50914]">{SITE_CONFIG.lastName}</span>
            </h2>

            <p className="mt-2 font-heading font-medium text-[18px] sm:text-[21px] text-body">
              {SITE_CONFIG.aboutSubtitle}
            </p>

            <div className="mt-6 space-y-4 text-[15.2px] sm:text-[15.8px] leading-[1.74] text-body max-w-[62ch]">
              {SITE_CONFIG.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Three Authentic Information Blocks */}
            <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-line">
              {SITE_CONFIG.aboutHighlights.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="font-heading font-extrabold text-[22px] sm:text-[24px] text-ink tracking-tight">
                    {item.label}
                  </span>
                  <span className="text-[13px] font-medium text-caption mt-0.5">
                    {item.subtitle}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-[14.5px] font-semibold shadow-[0_14px_28px_-10px_rgba(229,9,20,0.5)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Let&rsquo;s Connect</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
