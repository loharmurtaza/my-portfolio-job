'use client';

import { useTheme } from '@/hooks/useTheme';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const Navigation = () => {
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Projects', id: 'projects' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ];

  if (!mounted) return null;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur'
          : 'bg-white dark:bg-gray-950 border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('')}
            className="flex flex-col gap-0.5 hover:opacity-75 transition-opacity"
          >
            <div className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
              Ghulam Murtaza - Python/Django Developer
            </div>
            {/* <div className="text-xs text-primary-500 font-semibold">
              Developer
            </div> */}
          </button>

          {/* Right Side: Nav + Theme */}
          <div className="flex items-center gap-8">
            {/* Desktop Nav Links */}
            <ul className="hidden md:flex gap-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Theme Toggle */}
            <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <FaSun className="w-4 h-4" />
            ) : (
              <FaMoon className="w-4 h-4" />
            )}
          </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
