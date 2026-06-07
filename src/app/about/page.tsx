'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Heart, Users2, ShieldCheck, Target, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const STATS = [
  { value: '25+', label: 'Years of Trust' },
  { value: '1.5k+', label: 'Tonnes Supplied' },
  { value: '2k+', label: 'Active B2B Clients' },
  { value: '10k+', label: 'Standard Sizes Stocked' },
];

const MILESTONES = [
  {
    year: '2001',
    title: 'Company Foundation',
    desc: 'Established a small hardware trading office in Mumbai, focused on supplying standard stainless steel fasteners to local plumbing fabricators.',
  },
  {
    year: '2008',
    title: 'ISO & Standard Calibration',
    desc: 'Upgraded quality checking lines. Gained ISO 9001:2015 credentials, entering bulk supply chains for regional pharmaceutical equipment builders.',
  },
  {
    year: '2015',
    title: 'Kumbharwada Consolidation',
    desc: 'Expanded warehouse buffers, moving our central operations to Shop 1A, Bhavan Jivraj in Kumbharwada, the core steel distribution heart of Mumbai.',
  },
  {
    year: '2022',
    title: 'Global Sourcing & Duplex Alloys',
    desc: 'Integrated importing lines with specialized global mills, introducing specialized high-nickel alloys like SS 310, Monel, and Duplex Steel products.',
  },
  {
    year: '2026',
    title: 'Precision Digital Dispatch',
    desc: 'Launched digitized material test reporting systems, allowing our clients to trace chemical heat codes and dispatch products securely via national cargo.',
  },
];

export default function About() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#080a0c] transition-colors pt-28 pb-20 select-none">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none z-0" />
      <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- PAGE HEADER --- */}
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400"
          >
            Our Profile
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-5xl text-chrome uppercase leading-none"
          >
            Engineering trust since 2001
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]"
          />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body font-light text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed mt-2"
          >
            Discover the legacy of Gavari Fastners. Strategically based in Mumbai, we supply certified stainless steel fasteners ensuring safety in marine, chemical, and heavy engineering projects.
          </motion.p>
        </div>

        {/* --- STATS COUNTERS GRID --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-card p-6 rounded-2xl text-center border border-white/5 bg-gradient-to-b from-slate-900/20 to-slate-950/20 shadow-[0_8px_20px_rgba(0,0,0,0.1)]"
            >
              <span className="font-heading font-black text-4xl sm:text-5xl text-sky-600 dark:text-sky-400 block leading-none">
                {stat.value}
              </span>
              <p className="font-body uppercase font-bold text-[10px] text-slate-500 tracking-widest block mt-3">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* --- MISSION & VISION PANELS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border border-white/5 flex flex-col gap-5 text-left bg-slate-900/30"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-black text-xl text-slate-900 dark:text-slate-100 uppercase">
              Our Vision
            </h3>
            <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              To be recognized as India's most reliable high-nickel stainless steel fastener trading hub, bridging global metallurgy standardizations with local engineering projects seamlessly, minimizing downtime hazards.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border border-white/5 flex flex-col gap-5 text-left bg-slate-900/30"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-black text-xl text-slate-900 dark:text-slate-100 uppercase">
              Our Mission
            </h3>
            <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              To consistently source certified material grades, maintain expansive size-wise buffers in Kumbharwada, perform rigorous calipers testing, and supply secure commercial boxes with total transparency of Mill Test Certificates.
            </p>
          </motion.div>

        </div>

        {/* --- GROWTH MILESTONES TIMELINE --- */}
        <div className="mb-24">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
              Corporate History
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-chrome uppercase">
              Our Milestones Timeline
            </h2>
            <div className="h-[2px] w-20 bg-sky-500 shadow-[0_0_6px_rgba(0,210,255,0.4)]" />
          </div>

          <div className="relative max-w-4xl mx-auto pl-8 sm:pl-0">
            {/* Center connector line */}
            <div className="absolute left-[9px] sm:left-1/2 top-0 bottom-0 w-[2px] timeline-line" />

            <div className="flex flex-col gap-12 relative">
              {MILESTONES.map((mil, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={mil.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`flex flex-col sm:flex-row items-start sm:items-center relative w-full ${
                      isEven ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Circle Node Indicator */}
                    <div className="absolute left-[-29px] sm:left-1/2 sm:-translate-x-1/2 w-[18px] h-[18px] rounded-full bg-slate-950 border-[3px] border-sky-400 shadow-[0_0_8px_#00d2ff]" />

                    {/* Timeline Content Block */}
                    <div className={`w-full sm:w-[46%] ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                      <div className="glass-card p-6 rounded-2xl border border-white/5 shadow-md flex flex-col gap-2">
                        <span className="font-heading font-black text-xl text-sky-400">{mil.year}</span>
                        <h4 className="font-heading font-black text-sm uppercase text-slate-900 dark:text-slate-100">
                          {mil.title}
                        </h4>
                        <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          {mil.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* --- CUSTOMER COMMITMENT SECTION --- */}
        <div className="glass-card p-10 md:p-16 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/30 to-slate-950/40 text-center flex flex-col items-center gap-6 max-w-4xl mx-auto shadow-[0_15px_40px_rgba(0,0,0,0.3)]">
          <span className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-chrome uppercase max-w-xl">
            Committed to Certified Business Ethics
          </h2>
          <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-lg leading-relaxed">
            All our fasteners come with our promise of tracebility. We verify grades, package safely in secure timber boxes, coordinate cargo routes, and respect bulk delivery timelines.
          </p>
          <div className="mt-2 w-full flex justify-center">
            <Link
              href="/contact"
              className="px-8 py-3.5 text-xs uppercase tracking-widest font-heading font-bold rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-110 text-white shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center gap-2 group"
            >
              Consult Our Trading Office
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
