import React from 'react';
import {
  Activity,
  ChevronDown,
  ClipboardCheck,
  Code,
  EyeOff,
  FileSearch,
  FileWarning,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Network,
  Plug,
  Radar,
  Router,
  Search,
  Server,
  Share2,
  ShieldAlert,
  Sliders,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { type DetailedSkill, type LearningStatus } from '../data/portfolio';

const ICON_COMPONENTS: Record<
  DetailedSkill['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  radar: Radar,
  activity: Activity,
  globe: Globe,
  server: Server,
  plug: Plug,
  layers: Layers,
  network: Network,
  search: Search,
  terminal: Terminal,
  'shield-alert': ShieldAlert,
  code: Code,
  wrench: Wrench,
  'file-warning': FileWarning,
  'file-search': FileSearch,
  'eye-off': EyeOff,
  'clipboard-check': ClipboardCheck,
  lock: Lock,
  router: Router,
  'git-branch': GitBranch,
  workflow: Workflow,
  'share-2': Share2,
  sliders: Sliders,
};

const STATUS_BADGE: Record<LearningStatus, string> = {
  'Practical Lab Exposure':
    'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-[#00E5A0] dark:border-emerald-500/25',
  'Currently Learning':
    'bg-red-50 text-[#B80012] border-red-200/80 dark:bg-[#E50914]/14 dark:text-[#FF6B73] dark:border-[#E50914]/30',
  'Foundational Knowledge':
    'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-sky-500/12 dark:text-[#22D3EE] dark:border-sky-500/25',
};

interface SkillCardProps {
  skill: DetailedSkill;
  expanded: boolean;
  onToggle: () => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({
  skill,
  expanded,
  onToggle,
}) => {
  const Icon = ICON_COMPONENTS[skill.iconKey];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`surface-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-0.5 ${
        expanded ? 'border-[#E50914]/45 dark:border-[#E50914]/45' : 'hover:border-[#E50914]/30'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="w-full text-left p-5 flex flex-col flex-1 cursor-pointer focus-visible:outline-offset-[-3px]"
      >
        <div className="flex items-start justify-between gap-3 w-full">
          <span className="w-10 h-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </span>

          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${STATUS_BADGE[skill.status]}`}
          >
            {skill.status}
          </span>
        </div>

        <h4 className="mt-4 font-heading font-bold text-[15.5px] text-ink leading-snug">
          {skill.name}
        </h4>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-body flex-1">
          {skill.summary}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 w-full pt-3 border-t border-line">
          <div className="flex flex-wrap gap-1.5">
            {skill.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-white/[0.06] text-[11px] font-medium text-body"
              >
                {tag}
              </span>
            ))}
          </div>
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-caption shrink-0 transition-transform duration-200 ${
              expanded ? 'rotate-180 text-[#E50914] bg-[#E50914]/10' : ''
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 text-[13.2px] leading-[1.65] text-body bg-gray-50/70 dark:bg-white/[0.025] border-t border-line">
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#E50914] font-semibold mb-1.5 pt-2.5">
                Learning Focus
              </p>
              <p>{skill.details}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};
