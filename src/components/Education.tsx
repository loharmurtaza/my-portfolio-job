'use client';

import { motion } from 'framer-motion';
import education from '@/data/education.json';
import { FaAward, FaMapMarkerAlt, FaCalendarAlt, FaBook } from 'react-icons/fa';
import type { EducationItem } from '@/types';

const Education = () => {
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

  return (
    <section id="education" className="py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Education & Credentials</h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {(education as EducationItem[]).map((edu) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              whileHover="hover"
              className="card p-8 relative overflow-hidden group hover:border-primary-500 cursor-pointer"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                {/* Degree */}
                <h3 className="text-xl font-bold text-primary-500 mb-3 group-hover:text-primary-600 transition-colors">
                  {edu.degree}
                </h3>

                {/* Institution */}
                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {edu.institution}
                </p>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="w-4 h-4 text-secondary-500" />
                    {edu.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="w-4 h-4 text-secondary-500" />
                    {edu.period}
                  </div>
                </div>

                {/* Highlight badge */}
                <div className="inline-flex items-center gap-2 bg-primary-500 text-white text-xs font-bold px-3 py-2 rounded-lg mb-6">
                  <FaAward className="w-3 h-3" />
                  {edu.highlight}
                </div>

                {/* Coursework */}
                <p className="mt-1">
                  <span className="font-bold text-primary-500 dark:text-white">
                    Coursework:
                  </span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {edu.coursework}
                  </span>
                </p>

                {/* Thesis */}
                <p className="mt-3">
                  <span className="font-bold text-primary-500 dark:text-white">
                    Thesis:
                  </span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {edu.thesis}
                  </span>
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Education;
