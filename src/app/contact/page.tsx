'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageSquareCode, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  // Form state variables
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('bolts');
  const [message, setMessage] = useState('');
  
  // Submit feedback state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) {
      alert('Please fill out all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset form variables
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 1500);
  };

  const handleWhatsAppRedirect = () => {
    const phoneNumber = '+918879251295';
    const messageText = `Hello Gavari Fastners, I am submitting a contact inquiry:
*Name:* ${name || 'B2B Client'}
*Company:* ${company || 'N/A'}
*Phone:* ${phone || 'N/A'}
*Category interest:* ${category}
*Inquiry details:* ${message || 'Please send catalog.'}`;

    const encodedText = encodeURIComponent(messageText);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#080a0c] transition-colors pt-28 pb-20 select-none">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none z-0" />
      <div className="absolute top-40 left-1/3 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- PAGE HEADER --- */}
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16">
          <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
            Get In Touch
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-chrome uppercase leading-none">
            Contact Gavari Fastners
          </h1>
          <div className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
          <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed mt-2">
            Submit a bulk sizing sheet below, call our landlines, or open a live WhatsApp chat directly with our sales executives in Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* --- CONTACT INFO PANEL (5 cols) --- */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            
            {/* Info Cards */}
            <div className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col gap-6 text-left shadow-lg">
              
              <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 uppercase">
                Trading Office
              </h3>
              <div className="h-[2px] w-12 bg-sky-500 shadow-[0_0_6px_rgba(0,210,255,0.4)]" />

              <ul className="flex flex-col gap-5 font-body text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                
                {/* Address */}
                <li className="flex gap-4 items-start">
                  <MapPin className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Corporate Address</span>
                    <p className="leading-relaxed font-light">
                      1/3, Bhavan Jivraj, Shop No.1A Ground Floor, <br />
                      Durgadevi, Kumbharwada, <br />
                      Mumbai - 400004, Maharashtra, India
                    </p>
                  </div>
                </li>

                {/* Telephone */}
                <li className="flex gap-4 items-start">
                  <Phone className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Connections</span>
                    <div className="flex flex-col gap-1 font-mono leading-relaxed font-light">
                      <a href="tel:+918879251295" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Mobile: +91 88792 51295</a>
                      <a href="tel:02223810839" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors">Landline: 022 2381 0839</a>
                    </div>
                  </div>
                </li>

                {/* Email */}
                <li className="flex gap-4 items-start">
                  <Mail className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Email Inquiry</span>
                    <a href="mailto:gavarifastner@gmail.com" className="hover:text-sky-400 dark:hover:text-sky-400 light:hover:text-sky-600 transition-colors font-light">
                      gavarifastner@gmail.com
                    </a>
                  </div>
                </li>

                {/* Working hours */}
                <li className="flex gap-4 items-start">
                  <Clock className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Office Hours</span>
                    <p className="leading-relaxed font-light text-slate-500 dark:text-slate-500 light:text-slate-500">
                      Monday - Saturday: 10:30 AM - 7:00 PM <br />
                      Sunday: Closed (Holiday)
                    </p>
                  </div>
                </li>

              </ul>
            </div>

            {/* Quick WhatsApp Badge */}
            <a
              href="https://wa.me/+918879251295"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-emerald-500/50"
            >
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                  <MessageSquareCode className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] uppercase font-bold text-emerald-400 tracking-wider">Fast Response</span>
                  <h4 className="font-heading font-black text-sm text-slate-900 dark:text-slate-100 uppercase">Chat With Us</h4>
                </div>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 group-hover:translate-x-1.5 transition-transform duration-300">
                Connect &rarr;
              </span>
            </a>

          </div>

          {/* --- INQUIRY FORM (7 cols) --- */}
          <div className="lg:col-span-7 w-full relative">
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-8 rounded-3xl border border-white/5 shadow-lg flex flex-col gap-6"
                >
                  <div className="text-left">
                    <h3 className="font-heading font-black text-lg text-slate-900 dark:text-slate-100 uppercase">Submit Bulk Inquiry</h3>
                    <p className="font-body text-xs text-slate-500 dark:text-slate-500 light:text-slate-650 leading-relaxed mt-1">
                      Our procurement team in Mumbai reviews all submissions within 2 hours.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left font-body text-xs sm:text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-500" htmlFor="name-input">Full Name *</label>
                        <input
                          id="name-input"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rajesh Kumar"
                          className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-sky-500 text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors"
                        />
                      </div>
                      
                      {/* Company name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-500" htmlFor="company-input">Company Name</label>
                        <input
                          id="company-input"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Apex Marine Ltd"
                          className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-sky-500 text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-500" htmlFor="email-input">Email Address *</label>
                        <input
                          id="email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. procurement@apex.com"
                          className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-sky-500 text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors"
                        />
                      </div>
                      
                      {/* Phone */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-500" htmlFor="phone-input">Mobile/WhatsApp *</label>
                        <input
                          id="phone-input"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-sky-500 text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Category Selection */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-500" htmlFor="category-select">Product Interest Category</label>
                      <select
                        id="category-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-sky-500 text-slate-300 dark:text-slate-350 light:text-slate-700 transition-colors"
                      >
                        <option value="bolts">Bolts & Allen Screws</option>
                        <option value="screws">Self-Tapping / Industrial Screws</option>
                        <option value="nuts">Hex / Nyloc Lock Nuts</option>
                        <option value="washers">Plain Flat / Sealing Washers</option>
                        <option value="studs">Double-Ended Flange Studs</option>
                        <option value="anchors">Heavy Concrete Wedge Anchors</option>
                        <option value="rods">Continuous Threaded Rods</option>
                        <option value="custom">Custom drawing special items</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-500" htmlFor="message-input">Message / Sizing Specifications *</label>
                      <textarea
                        id="message-input"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. Please send pricing for 2,000 pcs Hex Bolt M12 x 80mm in SS 316 grade. Include material test report details."
                        className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-sky-500 text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-110 disabled:brightness-75 text-white font-heading font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                          Processing Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          Send secure inquiry
                        </>
                      )}
                    </button>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="submit-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-12 rounded-3xl border border-white/5 text-center flex flex-col items-center gap-6 py-20 bg-gradient-to-br from-slate-900/40 to-slate-950/40 shadow-2xl"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="flex flex-col gap-2 max-w-sm">
                    <h3 className="font-heading font-black text-2xl text-slate-900 dark:text-slate-100 uppercase">Inquiry Received</h3>
                    <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                      Thank you! Your pricing inquiry has been securely cataloged. A sales executive is compiling stock schedules for your request.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-sm mt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3.5 text-xs font-heading font-bold uppercase tracking-widest text-slate-400 hover:text-slate-200 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-slate-600 rounded-xl transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                    <button
                      onClick={handleWhatsAppRedirect}
                      className="px-6 py-3.5 text-xs font-heading font-black uppercase tracking-widest text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:brightness-110 rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                    >
                      <MessageSquareCode className="w-4 h-4" />
                      Verify via WhatsApp
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* --- MAP SECTION --- */}
        <div className="mt-20 w-full rounded-3xl overflow-hidden border border-slate-800/80 dark:border-slate-800/80 light:border-slate-250 shadow-lg relative h-[450px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.7439050961817!2d72.82283937582236!3d18.964893882721868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf1615fbf0a9%3A0xc3cf9c98bc0153!2sDurgadevi%20St%2C%20Kumbharwada%2C%20Mumbai%2C%20Maharashtra%20400004!5e0!3m2!1sen!2sin!4v1716824925439!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(85%) contrast(95%)' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Gavari Fastners Google Maps Location"
          ></iframe>
        </div>

      </div>
    </div>
  );
}
