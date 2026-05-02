'use client';

import { motion } from 'framer-motion';
import certifications from '@/data/certifications.json';
import { FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import type { CertificationItem } from '@/types';

const Certifications = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      y: -4,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="certifications" className="py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Certifications & Specializations</h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {(certifications as CertificationItem[]).map((cert) => (
            <motion.a
              key={cert.id}
              href={cert.certificateLink}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover="hover"
              className="card p-6 md:p-7 relative overflow-hidden group hover:border-secondary-500 cursor-pointer transition-all"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/10 to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon & Title */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white group-hover:text-secondary-500 transition-colors">
                      {cert.title}
                    </h3>
                  </div>
                  <FaAward className="w-5 h-5 text-secondary-500 group-hover:scale-110 transition-transform ml-3 flex-shrink-0" />
                </div>

                {/* Issuer & Date */}
                <div className="space-y-2 mb-4">
                  <p className="text-sm font-semibold text-secondary-500">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {cert.date}
                  </p>
                </div>

                {/* Link */}
                <div className="flex items-center gap-2 text-sm text-primary-500 group-hover:text-primary-600 transition-colors">
                  <span className="font-medium">View Certificate</span>
                  <FaExternalLinkAlt className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Certifications;
