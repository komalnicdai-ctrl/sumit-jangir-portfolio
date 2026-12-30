import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const CTABanner: React.FC = () => {
  return (
    <section aria-labelledby="cta-heading" className="surface-primary py-10 sm:py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-[#090F17] border border-white/10 px-7 py-12 sm:px-14 sm:py-16 shadow-[0_28px_60px_-24px_rgba(9,15,23,0.6)]"
        >
          {/* Abstract crimson geometric shapes at both ends (echoing reference dark banner) */}
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bannerCrimsonL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF2638" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#B80012" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="bannerCrimsonR" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF2638" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#E50914" stopOpacity="0.35" />
              </linearGradient>
            </defs>

            {/* Left sweeping crimson layers */}
            <path
              d="M-40 -20C90 -10 150 55 180 130C210 205 140 275 40 290H-40V-20Z"
              fill="url(#bannerCrimsonL)"
            />
            <circle cx="30" cy="40" r="88" fill="#E50914" fillOpacity="0.32" />
            <path
              d="M-10 280C80 210 135 190 210 260L-10 290Z"
              fill="#B80012"
              fillOpacity="0.55"
            />

            {/* Right sweeping crimson layers */}
            <path
              d="M1240 280C1110 275 1040 220 1020 140C1000 60 1080 -10 1240 -20V280Z"
              fill="url(#bannerCrimsonR)"
            />
            <circle cx="1160" cy="220" r="92" fill="#E50914" fillOpacity="0.34" />

            {/* Subtle network constellation lines */}
            <g stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="1.2">
              <path d="M260 65L390 120L520 48L680 98L840 55L960 140" fill="none" />
              <path d="M390 120L460 210L680 190L840 55" fill="none" />
              <circle cx="260" cy="65" r="3" fill="#FFFFFF" fillOpacity="0.25" />
              <circle cx="390" cy="120" r="3" fill="#FF2638" fillOpacity="0.55" />
              <circle cx="520" cy="48" r="3" fill="#FFFFFF" fillOpacity="0.2" />
              <circle cx="680" cy="98" r="3" fill="#FFFFFF" fillOpacity="0.22" />
              <circle cx="840" cy="55" r="3" fill="#FF2638" fillOpacity="0.55" />
              <circle cx="960" cy="140" r="3" fill="#FFFFFF" fillOpacity="0.25" />
            </g>
          </svg>

          {/* Soft red ambient glow */}
          <div
            className="absolute -left-24 -top-24 w-72 h-72 rounded-full bg-[#E50914]/25 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[600px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#FF6B73] mb-3">
                Let&rsquo;s Build Something Secure
              </p>
              <h2
                id="cta-heading"
                className="font-heading font-extrabold text-white leading-[1.12] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Got an Opportunity in Mind?
              </h2>
              <p className="mt-3 text-[15.2px] leading-[1.7] text-slate-300 max-w-[54ch]">
                I&rsquo;m open to cybersecurity internships, learning opportunities, technical collaborations and meaningful professional connections.
              </p>
            </div>

            <a
              href="#contact"
              className="group self-start lg:self-center inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#E50914] hover:bg-[#FF2638] text-white text-[15px] font-semibold shadow-[0_14px_30px_-10px_rgba(229,9,20,0.65)] transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
