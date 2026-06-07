'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scrolling to compress the navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[9980] transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-slate-100/75 dark:bg-[#080a0c]/70 border-b border-slate-200/50 dark:border-white/5 backdrop-blur-md shadow-lg shadow-black/5'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center focus:outline-none">
              <Logo height={scrolled ? 34 : 38} />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-sm uppercase tracking-widest font-heading font-medium transition-colors py-1 py-1 text-slate-400 hover:text-slate-100 dark:text-slate-400 dark:hover:text-slate-100 light:text-slate-600 light:hover:text-slate-900"
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavLine"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#00d2ff] to-[#0070f3]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Controls (Theme + CTA) */}
            <div className="hidden md:flex items-center gap-5">
              <ThemeToggle />
              
              <Link
                href="/contact"
                className="flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-widest font-heading font-bold rounded-lg border border-sky-500/30 hover:border-sky-500/80 bg-sky-950/20 hover:bg-sky-500/10 text-sky-400 transition-all duration-300"
              >
                Inquiry
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Actions (Theme + Hamburger) */}
            <div className="flex md:hidden items-center gap-4">
              <ThemeToggle />
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-100 dark:text-slate-400 dark:hover:text-slate-100 light:text-slate-600 light:hover:text-slate-900 transition-colors focus:outline-none border border-slate-700/20 dark:border-slate-800 light:border-slate-300"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 w-full h-screen z-[9970] bg-slate-50/95 dark:bg-slate-50 dark:bg-[#080a0c]/98 flex flex-col justify-center px-6 pt-24"
          >
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

            <nav className="flex flex-col gap-6 items-center text-center my-auto">
              {NAV_LINKS.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`text-xl uppercase tracking-widest font-heading font-black transition-colors ${
                        isActive
                          ? 'text-sky-400 bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500'
                          : 'text-slate-400 hover:text-slate-100 dark:text-slate-400 dark:hover:text-slate-100 light:text-slate-600 light:hover:text-slate-900'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center gap-6 pb-20 w-full"
            >
              <div className="h-[1px] w-full max-w-[200px] bg-slate-800 dark:bg-slate-800 light:bg-slate-200" />
              <Link
                href="/contact"
                className="w-full max-w-[240px] text-center py-3.5 text-sm uppercase tracking-widest font-heading font-bold rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 hover:brightness-110 active:scale-95 transition-all duration-300"
              >
                Send Inquiry
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
