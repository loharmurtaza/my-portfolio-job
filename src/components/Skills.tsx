'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import skills from '@/data/skills.json';
import { getIcon } from '@/lib/icons';
import type { SkillCategory } from '@/types';

const Skills = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const categoryVariants = {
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

  const SkillProgress = ({ percentage }: { percentage: number }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
      if (!mounted) return;

      const timer = setTimeout(() => {
        setDisplayValue(percentage);
      }, 300);

      return () => clearTimeout(timer);
    }, [mounted, percentage]);

    return (
      <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${displayValue}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Technical Skills & Expertise</h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {(skills as SkillCategory[]).map((category) => (
            <motion.div
              key={category.id}
              variants={categoryVariants}
              whileHover="hover"
              className="card p-8 relative overflow-hidden group hover:border-secondary-500 cursor-pointer"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                {/* Category Icon & Title */}
                <div className="mb-6">
                  <div className="text-4xl text-secondary-500 mb-3 group-hover:text-secondary-600 transition-colors">
                    {getIcon(category.icon)}
                  </div>
                  <h3 className="text-base font-bold uppercase tracking-wide text-secondary-500 group-hover:text-secondary-600 transition-colors">
                    {category.category}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-5">
                  {category.skills.map((skill, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-xs font-bold text-primary-500">
                          {skill.percentage}%
                        </span>
                      </div>
                      <SkillProgress percentage={skill.percentage} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
