'use client';

import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import config from '@/data/constants.json';

const Hero = () => {
  const { hero, site } = config;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-20">
      <motion.div
        className="max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Title */}
        <motion.h1 variants={itemVariants} className="mb-6">
          <span className="text-5xl md:text-6xl font-bold block mb-2">
            Ghulam Murtaza
          </span>
          <span className="gradient-text text-4xl md:text-5xl font-bold block">
            Python/Django Developer
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl leading-relaxed"
        >
          {hero.subtitle}
        </motion.p>

        {/* Meta Info */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-8 mb-10 text-sm md:text-base"
        >
          <div className="flex items-center gap-2">
            <span className="text-primary-500 font-bold">Location:</span>
            <span className="text-gray-700 dark:text-gray-300">{site.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary-500 font-bold">Experience:</span>
            <span className="text-gray-700 dark:text-gray-300">{hero.experience}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary-500 font-bold">Open to:</span>
            <span className="text-gray-700 dark:text-gray-300">{hero.openTo}</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="btn-primary group"
          >
            View My Work
            <FaArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-secondary"
          >
            Get In Touch
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
