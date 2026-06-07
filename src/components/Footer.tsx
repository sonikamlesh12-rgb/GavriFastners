'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full relative bg-slate-100 dark:bg-[#06080a] border-t border-slate-200 dark:border-white/5 text-slate-400 py-16 px-4 select-none transition-colors">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10 px-4 sm:px-6 lg:px-8">
        
        {/* Company Bio */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="inline-block focus:outline-none">
            <Logo height={42} />
          </Link>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-body">
            Gavari Fastners is a premier trader and supplier of high-quality stainless steel fastening solutions. We deliver precision and durability to chemical, marine, and construction industries.
          </p>
          <div className="flex gap-4">
            <a
              href="https://wa.me/+918879251295"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/20 text-emerald-400 transition-all"
              aria-label="Contact us on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href="tel:+918879251295"
              className="p-2.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/25 border border-sky-500/20 text-sky-400 transition-all"
              aria-label="Call Gavari Fastners Mobile"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="mailto:gavarifastner@gmail.com"
              className="p-2.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/25 border border-indigo-500/20 text-indigo-400 transition-all"
              aria-label="Email Gavari Fastners"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-5">
          <h4 className="font-heading font-black tracking-widest text-sm uppercase text-slate-900 dark:text-slate-100 transition-colors">
            Quick Links
          </h4>
          <div className="h-[2px] w-12 bg-sky-500 shadow-[0_0_6px_rgba(0,210,255,0.4)]" />
          <nav className="flex flex-col gap-3 font-body text-sm font-medium">
            <Link href="/" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors flex items-center gap-1 group">
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              Home
            </Link>
            <Link href="/about" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors flex items-center gap-1 group">
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              About Us
            </Link>
            <Link href="/services" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors flex items-center gap-1 group">
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              Services
            </Link>
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors flex items-center gap-1 group">
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              Product Catalog
            </Link>
            <Link href="/contact" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors flex items-center gap-1 group">
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              Contact Us
            </Link>
          </nav>
        </div>

        {/* Product Categories */}
        <div className="flex flex-col gap-5">
          <h4 className="font-heading font-black tracking-widest text-sm uppercase text-slate-900 dark:text-slate-100 transition-colors">
            Our Products
          </h4>
          <div className="h-[2px] w-12 bg-sky-500 shadow-[0_0_6px_rgba(0,210,255,0.4)]" />
          <nav className="flex flex-col gap-3 font-body text-sm font-medium">
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Bolts & Allen Screws</Link>
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Hex & Nyloc Nuts</Link>
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Industrial Washers</Link>
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Threaded Rods & Studs</Link>
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Masonry Expansion Anchors</Link>
            <Link href="/products" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Custom Blueprints Fasteners</Link>
          </nav>
        </div>

        {/* Contact details */}
        <div className="flex flex-col gap-5">
          <h4 className="font-heading font-black tracking-widest text-sm uppercase text-slate-900 dark:text-slate-100 transition-colors">
            Contact Details
          </h4>
          <div className="h-[2px] w-12 bg-sky-500 shadow-[0_0_6px_rgba(0,210,255,0.4)]" />
          <ul className="flex flex-col gap-4 font-body text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <span>
                1/3, Bhavan Jivraj, Shop No.1A Ground Floor, Durgadevi, Kumbharwada, Mumbai - 400004
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <div className="flex flex-col">
                <a href="tel:+918879251295" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">+91 88792 51295</a>
                <a href="tel:02223810839" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">022 2381 0839</a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <a href="mailto:gavarifastner@gmail.com" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">
                gavarifastner@gmail.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800/60 dark:border-slate-900 light:border-slate-200 text-center relative z-10 px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-body font-light text-slate-500 dark:text-slate-500 light:text-slate-400">
          &copy; {currentYear} Gavari Fastners. All Rights Reserved. Built with Premium Industrial Engineering Design.
        </p>
      </div>
    </footer>
  );
}
