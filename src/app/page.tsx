'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Factory, ShieldCheck, Truck, Users } from 'lucide-react';
import * as Icons from 'lucide-react';
import Loader3D from '@/components/Loader3D';
import NutBolt3D from '@/components/NutBolt3D';
import { PRODUCT_CATEGORIES } from '@/data/products';

// Helper for dynamic icons
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

const INDUSTRIES = [
  { name: 'Marine & Offshore', desc: 'SS 316 saltwater-resistant fasteners for ship fittings, docks, and drilling rigs.', icon: 'Ship' },
  { name: 'Chemical & Pharma', desc: 'SS 304/316 acid-resistant fasteners for reactors, piping, and sterile chambers.', icon: 'FlaskConical' },
  { name: 'Heavy Machinery', desc: 'High-tensile, vibration-proof socket and lock nuts for manufacturing lines.', icon: 'Cpu' },
  { name: 'Construction', desc: 'Heavy structural anchor bolts, tie rods, and flat washers for steel columns.', icon: 'Building2' },
  { name: 'Automotive & Transit', desc: 'High-torque precision Allen screws and self-tapping fasteners for chassis.', icon: 'Car' },
  { name: 'Power Plants', desc: 'High-temperature SS 310 stud bolts for boiler headers and turbine enclosures.', icon: 'Flame' },
];

const TESTIMONIALS = [
  {
    quote: "Gavari Fastners is our go-to partner for all critical offshore pipeline projects. Their SS 316 double-ended studs conform to ASTM standards and their MTC documentation is flawless.",
    name: "Rajesh Singhania",
    title: "Procurement Director, Apex Offshore Engineering",
    rating: 5,
  },
  {
    quote: "Excellent stock availability. We had a sudden requirement for 5,000 units of SS 410 self-tapping screws for solar framing, and Gavari delivered them to our site in Pune within 24 hours.",
    name: "Amit Deshmukh",
    title: "Project Lead, Inox Green Energy",
    rating: 5,
  },
  {
    quote: "Custom drawings are matched with extreme precision. The CNC turned trapezoidal rods they manufactured for our custom pharmaceutical mixers fit perfectly. Highly recommended.",
    name: "Dr. Shruti Nair",
    title: "Operations Head, Lifeline Pharma Systems",
    rating: 5,
  },
];

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* 3D Entry Loader */}
      {loading && <Loader3D onComplete={() => setLoading(false)} />}

      <div className={`w-full min-h-screen transition-opacity duration-1000 ${loading ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        
        {/* --- HERO SECTION --- */}
        <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-[#080a0c] dark:to-[#0f1319] overflow-hidden">
          {/* 3D Interactive Background */}
          <div className="absolute inset-0 w-full h-full z-0 opacity-80 dark:opacity-85 light:opacity-90">
            <NutBolt3D />
          </div>

          {/* Grids and Overlays */}
          <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-transparent dark:from-[#0f1319] dark:to-[#080a0c]/20 pointer-events-none z-10" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12 mt-10">
            <div className="max-w-2xl flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/20 dark:border-sky-500/20 light:border-sky-600/30 bg-sky-950/20 dark:bg-sky-950/20 light:bg-sky-50 text-sky-600 dark:text-sky-400 font-heading font-black text-[10px] tracking-[0.25em] uppercase w-fit mx-auto md:mx-0 shadow-[0_0_15px_rgba(0,112,243,0.1)]"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                ISO 9001:2015 Standards Trading
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-wider text-chrome uppercase leading-none"
              >
                Precision Stainless <br />
                Steel Fastening <br />
                <span className="text-sky-600 dark:text-sky-400">Solutions</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="font-body font-light text-slate-600 dark:text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl"
              >
                Trusted supplier, importer, and trader of premium industrial SS fasteners. Over 25 years of engineering excellence matching global specifications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mt-4"
              >
                <Link
                  href="/products"
                  className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-heading font-bold rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-110 text-white shadow-lg shadow-sky-500/25 transition-all text-center flex items-center justify-center gap-2 group"
                >
                  View Products
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-heading font-bold rounded-xl border border-slate-700 hover:border-slate-400 bg-slate-900/30 hover:bg-slate-900/50 text-slate-700 dark:text-slate-300 transition-all text-center"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </div>
          
          {/* Scroll Down Hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block">
            <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-sky-400"
              />
            </div>
          </div>
        </section>

        {/* --- ABOUT PREVIEW --- */}
        <section className="py-24 relative bg-slate-100 dark:bg-[#0f1319] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Image side - abstract industrial layout */}
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-[200px] h-[200px] bg-blue-500/10 rounded-full blur-[80px]" />
              <div className="glass-card p-8 rounded-2xl border border-white/5 relative z-10 flex flex-col gap-6">
                <div className="flex gap-4 items-center">
                  <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Factory className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-black text-xl text-slate-900 dark:text-slate-100">
                    Mumbai Core Operations
                  </h3>
                </div>
                <p className="font-body text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Strategically based in Kumbharwada, Mumbai, the hardware trading heart of India. We support direct supply chains across key steel manufacturing corridors, providing certified high-integrity fasteners.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-200/80 dark:border-white/5">
                    <span className="font-heading font-black text-2xl text-sky-400">25+</span>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">Years Experience</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-200/80 dark:border-white/5">
                    <span className="font-heading font-black text-2xl text-sky-400">10k+</span>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">Sizewise Stock</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="flex flex-col gap-6">
              <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
                About Our Company
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-chrome uppercase leading-tight">
                High-Performance Fastener Sourcing
              </h2>
              <div className="h-[2px] w-20 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
              <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                At **Gavari Fastners**, we believe in absolute precision. We supply marine-grade SS 316, industrial SS 304, high-tensile SS 202, and high-hardness SS 410 fasteners. 
              </p>
              <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                We strictly trade in certified products, serving heavy sectors like petrochemicals, offshore engineering, pharmaceuticals, and manufacturing. All products go through visual, dimensional, and thread checking before delivery.
              </p>
              <div className="mt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-heading font-bold text-xs uppercase tracking-widest text-sky-400 hover:text-sky-300 dark:text-sky-400 dark:hover:text-sky-300 light:text-sky-600 light:hover:text-sky-700 transition-colors group"
                >
                  Read More About Us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* --- PRODUCT CATEGORIES PREVIEW --- */}
        <section className="py-24 relative bg-slate-50 dark:bg-[#080a0c] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
            
            {/* Section Header */}
            <div className="flex flex-col items-center text-center gap-4">
              <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
                Core Portfolio
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-chrome uppercase">
                Product Categories
              </h2>
              <div className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
              <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm max-w-xl">
                Browse our heavy-duty product selection. Standard sizing is fully stocked, and custom dimensional blueprints are available on order.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRODUCT_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.id}`}
                  className="glass-card p-6 rounded-2xl flex flex-col gap-4 text-left group hover:scale-[1.03]"
                >
                  <div className="w-full h-40 bg-white dark:bg-slate-200 rounded-xl overflow-hidden relative flex items-center justify-center">
                    {category.image ? (
                      <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(0,112,243,0.05)]">
                        <DynamicIcon name={category.icon} className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="px-2 pb-2">
                    <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 mt-2 transition-colors">
                      {category.name}
                    </h3>
                    <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs leading-relaxed mt-2 line-clamp-2">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-sky-600 dark:text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore Catalog
                      <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-6">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-xs uppercase tracking-widest font-heading font-bold rounded-xl border border-sky-500/30 hover:border-sky-500/80 bg-sky-950/20 hover:bg-sky-500/10 text-sky-400 transition-all duration-300 shadow-[0_0_15px_rgba(0,112,243,0.05)]"
              >
                Explore Full Catalog
              </Link>
            </div>
          </div>
        </section>

        {/* --- WHY CHOOSE US --- */}
        <section className="py-24 relative bg-slate-100 dark:bg-[#0f1319] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
            
            <div className="flex flex-col items-center text-center gap-4">
              <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
                Quality Assurance
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-chrome uppercase">
                Why Choose Gavari
              </h2>
              <div className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="glass-card p-8 rounded-2xl flex flex-col gap-5 text-left border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,112,243,0.05)]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 uppercase">
                  Chemical Verification
                </h3>
                <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  We supply full chemical and physical test reports (MTC) ensuring nickel, chromium, and molybdenum percentages exactly match standard SS 304, 316, or 410 constraints.
                </p>
              </div>

              <div className="glass-card p-8 rounded-2xl flex flex-col gap-5 text-left border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,112,243,0.05)]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 uppercase">
                  Bulk Supply Leverage
                </h3>
                <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  With ready stocks in Mumbai, we leverage wholesale trading buffers to supply high volumes instantly at highly competitive business trading prices.
                </p>
              </div>

              <div className="glass-card p-8 rounded-2xl flex flex-col gap-5 text-left border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,112,243,0.05)]">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 uppercase">
                  Logistic Support
                </h3>
                <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  We coordinate freight networks across regional hubs, ensuring secure wooden box container packaging and rapid dispatch matching your timeline.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* --- INDUSTRIES SERVED --- */}
        <section className="py-24 relative bg-slate-50 dark:bg-[#080a0c] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
            
            <div className="flex flex-col items-center text-center gap-4">
              <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
                Markets
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-chrome uppercase">
                Industries Served
              </h2>
              <div className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INDUSTRIES.map((ind, idx) => (
                <div
                  key={idx}
                  className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col gap-4 text-left group hover:bg-slate-200 dark:hover:bg-[#0b0f14]"
                >
                  <div className="w-10 h-10 rounded-lg bg-sky-500/5 text-sky-400 border border-sky-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <DynamicIcon name={ind.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-black text-base text-slate-900 dark:text-slate-100 mt-1 uppercase">
                    {ind.name}
                  </h3>
                  <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* --- TESTIMONIALS --- */}
        <section className="py-24 relative bg-slate-100 dark:bg-[#0f1319] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
            
            <div className="flex flex-col items-center text-center gap-4">
              <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
                Endorsements
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-chrome uppercase">
                Client Testimonials
              </h2>
              <div className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((test, idx) => (
                <div
                  key={idx}
                  className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between gap-6 text-left relative"
                >
                  {/* Quotes Icon Background */}
                  <span className="absolute top-6 right-8 text-7xl font-heading font-black text-sky-500/5 select-none pointer-events-none">
                    “
                  </span>
                  
                  <p className="font-body font-light text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic relative z-10">
                    "{test.quote}"
                  </p>

                  <div className="flex flex-col gap-2 relative z-10">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Icons.Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-xs uppercase text-slate-900 dark:text-slate-100">
                        {test.name}
                      </h4>
                      <p className="font-body text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
                        {test.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* --- CONTACT CTA --- */}
        <section className="py-24 relative bg-slate-50 dark:bg-[#080a0c] transition-colors overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 dark:bg-blue-600/5 light:bg-blue-500/5 rounded-full blur-[160px] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="glass-card p-12 md:p-16 rounded-3xl border border-slate-200/80 dark:border-white/5 text-center flex flex-col items-center gap-6 shadow-[0_15px_40px_rgba(0,0,0,0.4)]">
              <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
                Bulk Trading Supply
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-chrome uppercase leading-tight max-w-xl">
                Ready to dispatch premium SS fasteners?
              </h2>
              <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm max-w-lg leading-relaxed">
                Connect directly with our sales team in Mumbai. We provide size charts, stock validation reports, competitive wholesale quotes, and rapid delivery.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full justify-center">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-heading font-bold rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-110 text-white shadow-lg shadow-sky-500/25 transition-all text-center"
                >
                  Send Inquiry Form
                </Link>
                <a
                  href="https://wa.me/+918879251295"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-heading font-bold rounded-xl border border-emerald-500/30 hover:border-emerald-500/80 bg-emerald-950/20 hover:bg-emerald-500/10 text-emerald-400 transition-all text-center flex items-center justify-center gap-2"
                >
                  <Icons.MessageCircleCode className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
