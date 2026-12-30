import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DETAILED_SKILLS,
  SKILL_CATEGORIES,
  type SkillCategoryId,
} from '../data/portfolio';
import { SkillCard } from './SkillCard';

export const SkillsDashboard: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [expandedId, setExpandedId] = useState<string | null>('sk-nmap');

  const tabs: { id: SkillCategoryId; label: string; count: number }[] = [
    { id: 'all', label: 'All Topics', count: DETAILED_SKILLS.length },
    ...SKILL_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.title,
      count: DETAILED_SKILLS.filter((s) => s.category === cat.id).length,
    })),
  ];

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-toolkit-heading"
      className="surface-primary py-20 sm:py-28 border-b border-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-[620px]">
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3 block">
              My Cybersecurity Toolkit
            </span>
            <h2
              id="skills-toolkit-heading"
              className="font-heading font-extrabold text-ink leading-[1.12] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)' }}
            >
              Tools, Technologies &amp; Technical Knowledge
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-body">
              Exploring the technologies and concepts that form the foundation of modern cybersecurity. Click any card to view what I am currently learning.
            </p>
          </div>

          {/* Learning-status legend */}
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-medium text-caption">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-[var(--bg-secondary)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Practical Lab Exposure
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-[var(--bg-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[#E50914]" />
              Currently Learning
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-[var(--bg-secondary)]">
              <span className="w-2 h-2 rounded-full bg-slate-500 dark:bg-[#22D3EE]" />
              Foundational Knowledge
            </span>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter cybersecurity skills by category"
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          {tabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative px-4 py-2.5 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-body hover:text-ink border border-line bg-[var(--bg-secondary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillCategory"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#E50914] shadow-[0_8px_20px_-8px_rgba(229,9,20,0.55)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-200/80 dark:bg-white/10 text-caption'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <div className="space-y-12">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const items = DETAILED_SKILLS.filter(
                (s) => s.category === category.id
              );
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-line">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[13px] font-semibold text-[#E50914]">
                        {category.number}
                      </span>
                      <h3 className="font-heading font-bold text-[20px] sm:text-[22px] text-ink">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] text-body max-w-[46ch]">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                    {items.map((skill) => (
                      <SkillCard
                        key={skill.id}
                        skill={skill}
                        expanded={expandedId === skill.id}
                        onToggle={() =>
                          setExpandedId((prev) =>
                            prev === skill.id ? null : skill.id
                          )
                        }
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
