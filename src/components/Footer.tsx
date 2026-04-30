'use client';

import { motion } from 'framer-motion';
import config from '@/data/constants.json';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16 text-center"
      >
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
          {config.footer}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-6">
          Built with Next.js, Tailwind CSS, and Framer Motion • Deployed on Vercel
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
