'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheck } from 'react-icons/fa';
import config from '@/data/constants.json';
import { getIcon } from '@/lib/icons';

interface FormState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const Contact = () => {
  const { contact } = config;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formState, setFormState] = useState<FormState>({
    loading: false,
    success: false,
    error: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ loading: true, success: false, error: null });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setFormState({ loading: false, success: true, error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => {
          setFormState({ loading: false, success: false, error: null });
        }, 5000);
      } else {
        setFormState({
          loading: false,
          success: false,
          error: data.error || 'Failed to send message',
        });
      }
    } catch (error) {
      setFormState({
        loading: false,
        success: false,
        error: 'An error occurred. Please try again.',
      });
    }
  };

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
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  const contactCardVariants = {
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
    <section id="contact" className="py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Get In Touch</h2>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Let&apos;s Build Something Great
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                I&apos;m always interested in hearing about new projects and opportunities.
              </p>
            </div>

            {/* Contact methods */}
            <motion.div className="space-y-4" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {/* Email */}
              <motion.a
                href={`mailto:${contact.email}`}
                variants={contactCardVariants}
                whileHover="hover"
                className="card p-4 md:p-6 flex items-start gap-4 relative overflow-hidden group hover:border-primary-500 cursor-pointer"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-2xl text-primary-500 group-hover:text-primary-600 mt-1 transition-colors">
                    <FaEnvelope className="w-6 h-6" />
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="font-bold text-xs uppercase tracking-wide text-secondary-500 mb-1">
                    Email
                  </div>
                  <div className="text-gray-900 dark:text-white break-all">
                    {contact.email}
                  </div>
                </div>
              </motion.a>

              {/* Phone */}
              <motion.a
                href={`tel:${contact.email}`}
                variants={contactCardVariants}
                whileHover="hover"
                className="card p-4 md:p-6 flex items-start gap-4 relative overflow-hidden group hover:border-primary-500 cursor-pointer"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-2xl text-primary-500 group-hover:text-primary-600 mt-1 transition-colors">
                    <FaPhone className="w-6 h-6" />
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="font-bold text-xs uppercase tracking-wide text-secondary-500 mb-1">
                    Phone
                  </div>
                  <div className="text-gray-900 dark:text-white">
                    +92 317 3447972
                  </div>
                </div>
              </motion.a>

              {/* Location */}
              <motion.div
                variants={contactCardVariants}
                whileHover="hover"
                className="card p-4 md:p-6 flex items-start gap-4 relative overflow-hidden group cursor-pointer"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-2xl text-primary-500 group-hover:text-primary-600 mt-1 transition-colors">
                    <FaMapMarkerAlt className="w-6 h-6" />
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="font-bold text-xs uppercase tracking-wide text-secondary-500 mb-1">
                    Location
                  </div>
                  <div className="text-gray-900 dark:text-white">{contact.location}</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Social links */}
            <div className="pt-4">
              <p className="text-sm font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400 mb-4">
                Follow Me
              </p>
              <div className="flex gap-4 flex-wrap">
                {contact.social.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border-2 border-primary-500 text-primary-500 rounded-full hover:bg-primary-500 hover:text-white transition-all duration-300 group"
                    title={link.label}
                  >
                    {getIcon(link.icon)}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants} whileHover="hover">
            <form onSubmit={handleSubmit} className="card p-8 relative overflow-hidden">
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10">
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="Message subject"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                      placeholder="Your message here..."
                    />
                  </div>

                  {/* Error message */}
                  {formState.error && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                      {formState.error}
                    </div>
                  )}

                  {/* Success message */}
                  {formState.success && (
                    <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                      <FaCheck className="w-4 h-4" />
                      Message sent successfully! I&apos;ll get back to you soon.
                    </div>
                  )}

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={formState.loading}
                    className="w-full btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {formState.loading ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <FaPaperPlane className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
