import React from 'react';
import { ArrowRight, Network, Radar, Shield, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { OVERVIEW_SKILLS, type OverviewSkill } from '../data/portfolio';

const ICON_MAP: Record<OverviewSkill['iconKey'], React.ComponentType<{ className?: string }>> = {
  radar: Radar,
  terminal: Terminal,
  shield: Shield,
  network: Network,
};

const ICON_STYLE: Record<OverviewSkill['iconKey'], string> = {
  radar: 'bg-red-50 dark:bg-[#E50914]/15 text-[#E50914]',
  terminal: 'bg-slate-900 dark:bg-slate-800 text-[#00E5A0]',
  shield: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300',
  network: 'bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300',
};

export const SkillsOverview: React.FC = () => {
  return (
    <section
      id="skills-overview"
      aria-labelledby="skills-overview-heading"
      className="surface-primary py-20 sm:py-24 border-b border-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-start"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3">
              My Technical Skills
            </span>
            <h2
              id="skills-overview-heading"
              className="font-heading font-extrabold text-ink leading-[1.15] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(1.75rem, 2.7vw, 2.3rem)' }}
            >
              Cybersecurity Skills That Build a Safer Digital World
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-body">
              Developing practical knowledge in cybersecurity, networking, ethical hacking and modern security technologies.
            </p>
            <a
              href="#skills"
              className="group mt-7 inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#E50914] text-[#E50914] hover:bg-[#E50914] hover:text-white text-[14px] font-semibold transition-all duration-200"
            >
              <span>Explore My Skills</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Right Side — 4 Technology Cards (no fake percentages) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {OVERVIEW_SKILLS.map((skill, idx) => {
              const Icon = ICON_MAP[skill.iconKey];
              return (
                <motion.article
                  key={skill.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="surface-card rounded-2xl p-5 flex flex-col justify-between group hover:-translate-y-1.5"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105 ${ICON_STYLE[skill.iconKey]}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-[16px] text-ink leading-snug">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-body">
                      {skill.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-line">
                    {/* Decorative crimson accent line (explicitly not a proficiency meter) */}
                    <div className="w-full h-[3.5px] rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden mb-2.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#B80012] to-[#E50914] transition-all duration-500 group-hover:w-full"
                        style={{ width: '42%' }}
                      />
                    </div>
                    <span className="inline-block text-[11px] font-semibold text-caption tracking-wide">
                      {skill.status}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
