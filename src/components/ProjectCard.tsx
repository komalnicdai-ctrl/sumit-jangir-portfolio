import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { type ProjectItem } from '../data/portfolio';
import { ProjectThumbnail } from './ProjectThumbnails';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onSelect,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1.5"
    >
      {/* Thumbnail with subtle zoom on hover */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-line block cursor-pointer focus-visible:outline-offset-[-3px]"
      >
        <ProjectThumbnail
          type={project.thumbnail}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#090F17]/80 text-white font-mono text-[10.5px] font-semibold backdrop-blur-sm border border-white/15">
          {project.number}
        </span>
      </button>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E50914]">
            {project.projectType}
          </span>
        </div>

        <h3 className="font-heading font-bold text-[17px] text-ink leading-snug group-hover:text-[#E50914] transition-colors">
          {project.title}
        </h3>

        <p className="mt-2 text-[13.5px] leading-[1.6] text-body flex-1">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/[0.06] text-[11px] font-medium text-body"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-white/[0.06] text-[11px] font-medium text-caption">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Footer action */}
        <div className="mt-5 pt-3.5 border-t border-line flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="w-full inline-flex items-center justify-between text-[13.5px] font-semibold text-ink hover:text-[#E50914] transition-colors cursor-pointer group/btn"
          >
            <span>View Project</span>
            <span className="w-8 h-8 rounded-full bg-red-50 dark:bg-[#E50914]/15 text-[#E50914] flex items-center justify-center transition-all duration-200 group-hover/btn:bg-[#E50914] group-hover/btn:text-white group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};
