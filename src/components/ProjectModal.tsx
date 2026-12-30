import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Info, X } from 'lucide-react';
import { type ProjectItem } from '../data/portfolio';
import { ProjectThumbnail } from './ProjectThumbnails';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#090F17]/70 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl surface-float"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#090F17]/80 text-white hover:bg-[#E50914] transition-colors flex items-center justify-center cursor-pointer backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Large Illustrative Thumbnail */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-line bg-[#090F17]">
              <ProjectThumbnail type={project.thumbnail} />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Honest disclaimer banner */}
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/90 dark:border-amber-500/25 dark:bg-amber-500/10 px-4 py-3 text-[12.5px] leading-relaxed text-amber-900 dark:text-amber-200">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{project.disclaimer}</span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="font-mono text-[12px] font-bold text-[#E50914]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-caption">&bull;</span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-body">
                    {project.projectType}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-heading font-extrabold text-2xl sm:text-3xl text-ink tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-body">
                  {project.objective}
                </p>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-gray-100 dark:bg-white/[0.07] text-[12px] font-semibold text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Key Concepts & Outcomes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="rounded-2xl p-5 bg-[var(--bg-secondary)] border border-line">
                  <h4 className="font-heading font-bold text-[15px] text-ink mb-3">
                    Key Concepts Explored
                  </h4>
                  <ul className="space-y-2.5">
                    {project.keyConcepts.map((concept) => (
                      <li
                        key={concept}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-body"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] mt-2 shrink-0" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl p-5 bg-[var(--bg-secondary)] border border-line">
                  <h4 className="font-heading font-bold text-[15px] text-ink mb-3">
                    Learning Outcomes
                  </h4>
                  <ul className="space-y-2.5">
                    {project.learningOutcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-body"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-[#00E5A0] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* External Links (honestly unconfigured until provided) */}
              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#090F17] text-white text-sm font-semibold hover:bg-[#E50914] transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      Source Repository
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dashed border-line text-[12.5px] font-medium text-caption">
                      <GitHubIcon className="w-4 h-4" />
                      Repository link not yet added
                    </span>
                  )}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E50914] text-white text-sm font-semibold hover:bg-[#B80012] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dashed border-line text-[12.5px] font-medium text-caption">
                      <ExternalLink className="w-4 h-4" />
                      External link not configured
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Close Details
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
