'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import projects from '@/data/projects.json';
import { getIcon } from '@/lib/icons';
import { FaChevronDown } from 'react-icons/fa';
import type { ProjectCategory } from '@/types';

const parseHighlight = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const boldText = part.slice(2, -2);
      return (
        <span key={idx} className="font-bold text-primary-500">
          {boldText}
        </span>
      );
    }
    return part;
  });
};

const Projects = () => {
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());

  const toggleExpanded = (projectId: string) => {
    const newExpanded = new Set(expandedProjects);
    if (newExpanded.has(projectId)) {
      newExpanded.delete(projectId);
    } else {
      newExpanded.add(projectId);
    }
    setExpandedProjects(newExpanded);
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  const chipVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="projects" className="py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Featured Projects</h2>

        <div className="space-y-16 md:space-y-20">
          {(projects as ProjectCategory[]).map((category, categoryIdx) => (
            <motion.div
              key={categoryIdx}
              variants={categoryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              {/* Category label */}
              <div className="mb-8 pb-4 border-b-2 border-gray-200 dark:border-gray-800">
                <h3 className="text-sm md:text-base font-bold uppercase tracking-widest text-secondary-500">
                  {category.category}
                </h3>
              </div>

              {/* Projects grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {category.projects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={projectVariants}
                    initial="hidden"
                    whileInView="visible"
                    whileHover="hover"
                    viewport={{ once: true, margin: '-100px' }}
                    className="card p-6 md:p-8 relative overflow-hidden cursor-pointer group"
                  >
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon + Title Row */}
                      <div className="flex gap-3">
                        {/* Icon */}
                        <div className="text-3xl text-primary-500 flex-shrink-0 group-hover:text-secondary-500 transition-colors">
                          {getIcon(project.icon)}
                        </div>

                        {/* Title */}
                        <h3 className="text-lg md:text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">
                          {project.title}
                        </h3>
                      </div>                    
                      
                      {/* Description */}
                      <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Show More Button */}
                      {project.highlights && project.highlights.length > 0 && (
                        <button
                          onClick={() => toggleExpanded(project.id)}
                          className="mb-4 inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 transition-colors text-sm font-semibold"
                        >
                          {expandedProjects.has(project.id) ? 'Show Less' : 'Show More'}
                          <FaChevronDown
                            className={`w-3 h-3 transition-transform duration-300 ${
                              expandedProjects.has(project.id) ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}

                      {/* Highlights */}
                      {project.highlights &&
                        project.highlights.length > 0 &&
                        expandedProjects.has(project.id) && (
                          <ul className="mb-6 space-y-2">
                            {project.highlights.map((highlight, idx) => (
                              <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex gap-3">
                                <span className="text-primary-500 font-bold mt-0.5">▸</span>
                                <span>{parseHighlight(highlight)}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                      {/* GitHub Repo Link */}
                      {project.githubRepo && (
                        <div className="mb-6">
                          <a
                            href={project.githubRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 transition-colors text-sm font-semibold"
                          >
                            {getIcon('FaGithub')}
                            View Repository
                          </a>
                        </div>
                      )}

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <motion.span
                            key={idx}
                            variants={chipVariants}
                            className="inline-block bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full hover:bg-primary-600 transition-colors"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
