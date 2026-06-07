'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Factory, Cpu, Layers, HardHat, Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SERVICES = [
  {
    title: 'Stainless Steel Fastener Trading',
    desc: 'Ready stocking of certified high-nickel stainless steel fasteners. Direct traders of hex bolts, socket screws, lock nuts, washers, anchors, and rods.',
    icon: Factory,
    highlight: 'SS 304 & SS 316 Specialty',
  },
  {
    title: 'Industrial Fastening Solutions',
    desc: 'Engineering consultation to select fasteners based on shear forces, thermal expansion properties, and atmospheric chemical corrosive risks.',
    icon: Cpu,
    highlight: 'Engineering Consultation',
  },
  {
    title: 'Bulk & Project Supply',
    desc: 'Supply capacity for massive mechanical projects, pipelines, refinery maintenance, and infrastructure foundations. Tiered pricing structures.',
    icon: Layers,
    highlight: 'Tonne-Scale Capacity',
  },
  {
    title: 'Custom Fastener Sourcing',
    desc: 'Precise fabrication support based on custom CAD drawings or customer samples. CNC turning, hot forging, and custom thread tapping options.',
    icon: HardHat,
    highlight: 'Bespoke Blueprints Sourced',
  },
  {
    title: 'Commercial Supply Lines',
    desc: 'Consistent monthly volume supply contracts with solar framing fabricators, cleanroom equipment builders, and marine dock yards.',
    icon: ShieldCheck,
    highlight: 'Contractual Retainer Supply',
  },
  {
    title: 'Secure Logistical Distribution',
    desc: 'Packaging in secure plastic bags within heavy-duty wooden box containers. Coordination with express national cargo networks for prompt shipping.',
    icon: Truck,
    highlight: 'Secure Box Packaging',
  },
];

const GRADES = [
  {
    name: 'SS 304 (A2 Grade)',
    composition: '18% Chromium, 8% Nickel',
    properties: 'Excellent general corrosion resistance, easy cold forming, non-magnetic in annealed state.',
    bestFor: 'Food processing, kitchen equipment, architectural brackets, general manufacturing.',
  },
  {
    name: 'SS 316 (A4 Grade)',
    composition: '16% Chromium, 10% Nickel, 2% Molybdenum',
    properties: 'Superior chloride/pitting corrosion resistance. High mechanical creep strength.',
    bestFor: 'Marine fittings, chemical processing reactors, coastal infrastructures, pharmaceutical vessels.',
  },
  {
    name: 'SS 202 Grade',
    composition: '18% Cr, 5% Ni, 8% Mn (Nitrogen blend)',
    properties: 'Cost-effective alternative, high tensile strength, moderate atmospheric resistance.',
    bestFor: 'Indoor structural framing, commercial handrails, retail storage shelves, dry areas.',
  },
  {
    name: 'SS 410 Grade',
    composition: '11.5% - 13.5% Chromium (Martensitic)',
    properties: 'Magnetic, high heat-treatable hardness, high wear resistance, moderate rust tolerance.',
    bestFor: 'Self-tapping sheet metal screws, wood screws, high-wear industrial valves and components.',
  },
];

const QUALITY_PILLARS = [
  'Positive Material Identification (PMI) chemical checks',
  'Dimensional tolerance inspection using calibrated calipers and thread ring gauges',
  'Hardness checking (Rockwell/Vickers standards)',
  'Visual surface inspection checking for burrs, thread slippage, and surface scores',
  'Traceability tracking via Mill Test Certificates (MTC)',
];

export default function Services() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#080a0c] transition-colors pt-28 pb-20 select-none">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none z-0" />
      <div className="absolute top-40 left-1/4 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- PAGE HEADER --- */}
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400"
          >
            Our Capabilities
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-5xl text-chrome uppercase leading-none"
          >
            Trading & Engineering Services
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
            We optimize your hardware supply. From ready stock distribution to precision CNC engineering, Gavari ensures high product integrity and certified structural safety.
          </motion.p>
        </div>

        {/* --- SERVICES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {SERVICES.map((serv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between gap-6 hover:scale-[1.02]"
            >
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,112,243,0.05)]">
                  <serv.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 uppercase mt-2">
                  {serv.title}
                </h3>
                <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {serv.desc}
                </p>
              </div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-sky-400 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200/80 pt-4">
                {serv.highlight}
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- MATERIAL GRADES SECTION --- */}
        <div className="mb-24">
          <div className="text-center flex flex-col items-center gap-4 mb-14">
            <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
              Technical Specifications
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-chrome uppercase">
              Material Grade Parameters
            </h2>
            <div className="h-[2px] w-20 bg-sky-500 shadow-[0_0_6px_rgba(0,210,255,0.4)]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {GRADES.map((grade, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col gap-4 text-left hover:border-sky-500/25"
              >
                <div className="flex justify-between items-center border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200/80 pb-3">
                  <h3 className="font-heading font-black text-lg text-sky-600 dark:text-sky-400">
                    {grade.name}
                  </h3>
                  <span className="text-[10px] font-mono bg-slate-950/50 dark:bg-slate-950/50 light:bg-slate-200/60 px-2.5 py-1 rounded text-slate-500 dark:text-slate-400 light:text-slate-700">
                    {grade.composition}
                  </span>
                </div>
                <div className="flex flex-col gap-3 font-body text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest text-[10px] block mb-1">Metallurgical Properties</span>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">{grade.properties}</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest text-[10px] block mb-1">Recommended Applications</span>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">{grade.bestFor}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- QUALITY INSPECTION SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-10">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
              100% Quality Inspection
            </span>
            <h2 className="font-heading font-black text-3xl text-chrome uppercase">
              Material Quality Assurance
            </h2>
            <div className="h-[2px] w-16 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
            <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              We understand that fastener failures cause severe machine downtimes and structural hazards. Thus, we maintain a **zero-tolerance** dimensional checking cycle.
            </p>
            
            <ul className="flex flex-col gap-3 font-body text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {QUALITY_PILLARS.map((pillar, idx) => (
                <li key={idx} className="flex gap-3 items-center">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 border border-emerald-500/20">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border border-white/5 text-center flex flex-col items-center gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.3)] bg-gradient-to-br from-slate-900/40 to-slate-950/40"
          >
            <span className="font-heading font-black text-[10px] tracking-[0.3em] uppercase text-sky-400">
              Supply Chain
            </span>
            <h3 className="font-heading font-black text-xl text-slate-900 dark:text-slate-100 uppercase">
              Logistics & Delivery Hub
            </h3>
            <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Our central warehouse situated in Kumbharwada, Mumbai, acts as a dynamic consolidation hub. We inspect, securely box, label size grades, and dispatch heavy commercial freight daily.
            </p>
            <Link
              href="/contact"
              className="px-8 py-3.5 text-xs uppercase tracking-widest font-heading font-bold rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-110 text-white shadow-lg shadow-sky-500/25 transition-all w-full text-center flex items-center justify-center gap-2 group"
            >
              Consult Our Team
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
