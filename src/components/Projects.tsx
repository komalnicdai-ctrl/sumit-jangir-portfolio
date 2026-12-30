import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="surface-secondary py-20 sm:py-28 border-b border-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header matching reference aesthetic */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-[600px]">
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3 block">
              My Portfolio
            </span>
            <h2
              id="projects-heading"
              className="font-heading font-extrabold text-ink leading-[1.12] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)' }}
            >
              Featured Cybersecurity Projects
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-body">
              A collection of practical networking exercises, cybersecurity labs and technical learning projects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(FEATURED_PROJECTS[0])}
            className="group self-start md:self-auto inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#E50914] hover:text-[#B80012] transition-colors cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* 4-column Desktop Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Authentic note below cards */}
        <p className="mt-8 text-center text-[12.5px] text-caption">
          All entries above are student learning projects and lab exercises. Thumbnails are custom illustrative SVG graphics, not live system screenshots.
        </p>
      </div>
    </section>
  );
};
