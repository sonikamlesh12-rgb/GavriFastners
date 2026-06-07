'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareCode } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '+918879251295';
  const defaultMessage = encodeURIComponent(
    'Hello Gavari Fastners, I am visiting your website and would like to make an inquiry about your premium stainless steel fasteners.'
  );
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex items-center select-none pointer-events-none">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center gap-2 p-3.5 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-body font-semibold text-sm hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] transition-shadow duration-300 group border border-emerald-400/20"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3.5, type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Pulsing indicator */}
        <span className="absolute top-0 right-0 flex h-3.5 w-3.5 -mt-0.5 -mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-400 border-2 border-white dark:border-slate-900"></span>
        </span>

        {/* WhatsApp Icon */}
        <MessageSquareCode className="w-5 h-5 group-hover:rotate-6 transition-transform duration-300" />
        
        {/* Animated Slide-out Text */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-500 ease-out whitespace-nowrap text-xs uppercase tracking-wider font-bold">
          Chat With Us
        </span>
      </motion.a>
    </div>
  );
}
