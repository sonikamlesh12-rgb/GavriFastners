'use client';

import { useTheme } from './ThemeProvider';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-between w-16 h-8 p-1 rounded-full cursor-pointer bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-950 dark:to-slate-850 border border-slate-700/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      aria-label="Toggle Light/Dark Theme"
      id="theme-toggle-btn"
    >
      <span className="sr-only">Toggle theme</span>
      
      {/* Light Mode Icon */}
      <Sun className={`w-4 h-4 text-amber-400 z-10 pl-0.5 transition-opacity duration-300 ${theme === 'dark' ? 'opacity-30' : 'opacity-100'}`} />
      
      {/* Dark Mode Icon */}
      <Moon className={`w-4 h-4 text-blue-400 z-10 pr-0.5 transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100' : 'opacity-30'}`} />

      {/* Sliding Metallic Handle */}
      <motion.div
        className="absolute top-[3px] left-[3px] w-[24px] h-[24px] rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.4)] bg-gradient-to-b from-slate-200 to-slate-400 border border-white/20 flex items-center justify-center cursor-pointer"
        layout
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 30,
        }}
        animate={{
          x: theme === 'dark' ? 32 : 0,
        }}
      >
        {/* Core Detail */}
        <div className="w-1.5 h-1.5 rounded-full bg-slate-600/50 shadow-[inset_0_1px_1px_rgba(0,0,0,0.4)]" />
      </motion.div>
    </button>
  );
}
