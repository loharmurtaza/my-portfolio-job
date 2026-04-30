'use client';

import { motion } from 'framer-motion';
import experience from '@/data/experience.json';
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import type { ExperienceItem } from '@/types';

const parseHighlight = (text: string) => {
  // Parse **text** markdown syntax for bold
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

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="experience" className="py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Professional Experience</h2>

        <motion.div
          className="relative pl-8 md:pl-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Timeline line */}
          <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-transparent md:transform md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-16">
            {(experience as ExperienceItem[]).map((item, idx) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover="hover"
                className={`relative ${idx % 2 === 0 ? 'md:pr-1/2' : 'md:ml-1/2'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-1 md:top-2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-950 md:transform md:-translate-x-1/2 -translate-x-1/2" />

                {/* Content card */}
                <div className="card p-6 md:p-8 relative overflow-hidden group hover:border-primary-500 md:max-w-xl cursor-pointer">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Position & Company */}
                    <div className="mb-2">
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">
                        {item.position}
                      </h3>
                      <p className="text-sm md:text-base font-semibold text-secondary-500">
                        {item.company}
                      </p>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-xs md:text-sm text-secondary-500">
                      <div className="flex items-center gap-1">
                        <FaMapMarkerAlt className="w-3 h-3" />
                        {item.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <FaCalendarAlt className="w-3 h-3" />
                        {item.period}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {item.highlights?.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex gap-3">
                          <span className="text-primary-500 font-bold mt-0.5">▸</span>
                          <span>{parseHighlight(highlight)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
