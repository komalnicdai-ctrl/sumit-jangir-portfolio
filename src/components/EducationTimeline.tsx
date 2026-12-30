import React from 'react';
import { GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { EDUCATION_TIMELINE } from '../data/portfolio';

export const EducationTimeline: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="surface-secondary py-20 sm:py-28 border-b border-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-[640px] mx-auto mb-14"
        >
          <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3 block">
            My Learning Journey
          </span>
          <h2
            id="education-heading"
            className="font-heading font-extrabold text-ink leading-[1.12] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)' }}
          >
            Education &amp; Professional Training
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-body">
            Combining foundational computer applications coursework with dedicated practical training in cybersecurity and networking.
          </p>
        </motion.div>

        {/* Timeline Wrapper */}
        <div className="relative max-w-[920px] mx-auto">
          {/* Crimson connecting vertical line */}
          <div
            className="absolute left-[23px] sm:left-1/2 sm:-translate-x-[1px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#E50914] via-[#E50914]/60 to-[#E50914]/20"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const isEducation = item.kind === 'education';
              const Icon = isEducation ? GraduationCap : ShieldCheck;
              const alignRight = idx % 2 === 1;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-start"
                >
                  {/* Node icon pinned on timeline line */}
                  <div
                    className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 top-0 z-10 w-12 h-12 rounded-2xl bg-[#E50914] text-white shadow-[0_10px_24px_-6px_rgba(229,9,20,0.55)] border-4 border-[var(--bg-secondary)] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Card */}
                  <article
                    className={`pl-16 sm:pl-0 ${
                      alignRight
                        ? 'sm:col-start-2 sm:pl-8'
                        : 'sm:col-start-1 sm:pr-8'
                    }`}
                  >
                    <div className="surface-card rounded-2xl p-6 hover:-translate-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E50914]">
                          {isEducation ? 'Education' : 'Professional Training'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E50914]/10 text-[#B80012] dark:text-[#FF6B73] text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                          {item.status}
                        </span>
                      </div>

                      <h3 className="font-heading font-extrabold text-[19px] sm:text-[21px] text-ink leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-[14.5px] font-semibold text-body">
                        {item.institution}
                      </p>

                      {item.location && (
                        <p className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-caption">
                          <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                          {item.location}
                        </p>
                      )}

                      <p className="mt-3.5 text-[14px] leading-[1.68] text-body">
                        {item.summary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-line">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-caption mb-2.5">
                          {isEducation ? 'Areas of Interest' : 'Learning Areas'}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/[0.06] text-[12px] font-medium text-ink/85"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
