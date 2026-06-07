'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, MessageSquare, Download, X, HelpCircle, Table, Check, Layers3 } from 'lucide-react';
import * as Icons from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, Product } from '@/data/products';

// Helper for dynamic icons
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected product for detailed modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Modal states for inquiry
  const [inquiryGrade, setInquiryGrade] = useState('');
  const [inquirySize, setInquirySize] = useState('');

  // Sync category query parameter on mount/change
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Set default grade/size variables when a product is opened in modal
  useEffect(() => {
    if (selectedProduct) {
      setInquiryGrade(selectedProduct.materialGrades[0] || 'SS 304');
      setInquirySize(selectedProduct.sizes[2] || selectedProduct.sizes[0] || 'M6');
    }
  }, [selectedProduct]);

  // Filter products dynamically
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesGrade = selectedGrade === 'all' || product.materialGrades.includes(selectedGrade);
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.standards.some((std) => std.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesGrade && matchesSearch;
  });

  const handleWhatsAppInquiry = (product: Product) => {
    const phoneNumber = '+918879251295';
    const messageText = `Hello Gavari Fastners, I am interested in a bulk business inquiry for:
*Product:* ${product.name}
*Selected Grade:* ${inquiryGrade}
*Selected Size:* ${inquirySize}
Please share stock pricing, catalog brochures, and minimum order quantities.`;

    const encodedText = encodeURIComponent(messageText);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
  };

  const handleDownloadCatalog = (product: Product) => {
    alert(`Thank you for your interest! The comprehensive material test certificate (MTC) and dimensional PDF catalog for "${product.name}" is prepared for download. Triggering mock secure download...`);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* --- PAGE HEADER --- */}
      <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16">
        <span className="font-heading font-black text-xs tracking-[0.3em] uppercase text-sky-600 dark:text-sky-400">
          Industrial Stockist
        </span>
        <h1 className="font-heading font-black text-4xl sm:text-5xl text-chrome uppercase leading-none">
          Stainless Steel Fastener Catalog
        </h1>
        <div className="h-[2px] w-24 bg-sky-500 shadow-[0_0_8px_#00d2ff]" />
        <p className="font-body font-light text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed mt-2">
          Explore our massive sized portfolio. Select any product category or grade below to filter. Tap on a product card to inspect technical dimensions tables and send immediate bulk WhatsApp quotes.
        </p>
      </div>

      {/* --- SEARCH & QUICK FILTERS BLOCK --- */}
      <div className="glass-card p-6 rounded-2xl border border-white/5 mb-12 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
        
        {/* Search Bar */}
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search by product name, DIN standard, spec..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-sm bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200 dark:text-slate-200 light:text-slate-850 transition-colors"
          />
        </div>

        {/* Grade Selector */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <Filter className="w-4 h-4 text-slate-500 hidden sm:block" />
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500 hidden sm:block">Material Grade:</span>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="w-full sm:w-auto px-4 py-3 text-sm bg-white dark:bg-slate-950/40 border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <option value="all">All Grades</option>
            <option value="SS 304">SS 304 (A2)</option>
            <option value="SS 316">SS 316 (A4)</option>
            <option value="SS 202">SS 202</option>
            <option value="SS 410">SS 410</option>
          </select>
        </div>

      </div>

      {/* --- CATEGORIES SLIDER HEADER --- */}
      <div className="flex overflow-x-auto pb-4 gap-3 mb-10 no-scrollbar max-w-full">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-heading font-bold transition-all border ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white border-transparent shadow-lg shadow-sky-500/25'
              : 'border-slate-800 dark:border-slate-800 light:border-slate-350 bg-slate-900/20 hover:bg-slate-900/50 hover:border-slate-700 text-slate-400 dark:text-slate-400 light:text-slate-650'
          }`}
        >
          All Categories
        </button>
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-heading font-bold transition-all border flex items-center gap-2 ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white border-transparent shadow-lg shadow-sky-500/25'
                : 'border-slate-800 dark:border-slate-800 light:border-slate-350 bg-slate-900/20 hover:bg-slate-900/50 hover:border-slate-700 text-slate-400 dark:text-slate-400 light:text-slate-650'
            }`}
          >
            <DynamicIcon name={cat.icon} className="w-3.5 h-3.5" />
            {cat.name}
          </button>
        ))}
      </div>

      {/* --- PRODUCTS GRID --- */}
      <AnimatePresence mode="popLayout">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between text-left group hover:scale-[1.03]"
              >
                <div className="flex flex-col flex-grow">
                  <div className="w-full h-48 bg-white dark:bg-slate-200 rounded-xl overflow-hidden relative flex items-center justify-center mb-4">
                    {product.image && (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply" />
                    )}
                    {/* Category and Standards */}
                    <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
                      <span className="text-[9px] uppercase font-bold tracking-widest bg-sky-500/90 backdrop-blur border border-sky-400/20 px-2.5 py-1 rounded-full text-white shadow-[0_0_12px_rgba(0,112,243,0.3)]">
                        {product.category}
                      </span>
                      <span className="text-[9px] font-mono bg-slate-900/80 backdrop-blur text-slate-200 px-2 py-1 rounded font-bold uppercase shadow-sm">
                        {product.standards[0]}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-heading font-black text-xl text-slate-900 dark:text-slate-100 group-hover:text-sky-400 transition-colors">
                    {product.name}
                  </h3>

                  <p className="font-body font-light text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  {/* Sizing & Grades Badges */}
                  <div className="flex flex-col gap-3 mt-6 border-t border-slate-800/40 dark:border-slate-800/40 light:border-slate-200/80 pt-4 text-xs font-body font-medium">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-500 light:text-slate-450 uppercase text-[9px] tracking-wider font-bold">Grades:</span>
                      <div className="flex gap-1.5 overflow-hidden">
                        {product.materialGrades.map((g) => (
                          <span key={g} className="px-1.5 py-0.5 rounded bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-200/60 text-[9px] text-slate-400 dark:text-slate-350 light:text-slate-700">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-500 light:text-slate-450 uppercase text-[9px] tracking-wider font-bold">Sizes:</span>
                      <span className="text-slate-700 dark:text-slate-300 font-mono text-[10px] truncate max-w-[160px]">
                        {product.sizes.slice(0, 5).join(', ')} {product.sizes.length > 5 && '...'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="w-full py-3 text-center text-xs uppercase tracking-widest font-heading font-black rounded-xl bg-gradient-to-r from-sky-500/10 to-blue-600/10 border border-sky-500/30 hover:border-sky-500 text-sky-600 dark:text-sky-400 hover:text-white hover:from-sky-500 hover:to-blue-600 transition-all shadow-[0_0_15px_rgba(0,112,243,0.05)] cursor-pointer"
                  >
                    Product Detail
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-16 rounded-2xl border border-white/5 text-center flex flex-col items-center gap-4 py-20 max-w-lg mx-auto">
            <Layers3 className="w-12 h-12 text-slate-600 animate-pulse" />
            <h3 className="font-heading font-black text-lg text-slate-300 uppercase tracking-widest">No Products Found</h3>
            <p className="font-body text-xs text-slate-500 leading-relaxed">
              We did not find any stock matching your active filters. Try adjusting your search query, selecting another category, or consulting our procurement office.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedGrade('all');
                setSearchQuery('');
              }}
              className="mt-2 px-5 py-2.5 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-heading font-bold text-slate-400 uppercase tracking-wider transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </AnimatePresence>
      </div>

      {/* --- DETAILED SPECIFICATIONS MODAL --- */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 w-full h-full z-[9995] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 dark:bg-slate-900 dark:border-slate-800 light:bg-slate-50 light:border-slate-200 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col"
            >
              
              {/* Close Trigger */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-200 text-slate-500 hover:text-slate-200 dark:hover:text-slate-100 light:hover:text-slate-800 focus:outline-none transition-colors border border-slate-800 dark:border-slate-800 light:border-slate-300"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Core Contents */}
              <div className="p-8 flex flex-col gap-8">
                
                {/* Header */}
                <div className="flex flex-col gap-2 max-w-[90%]">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sky-400">
                    Product Category: {selectedProduct.category}
                  </span>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-chrome uppercase leading-none">
                    {selectedProduct.name}
                  </h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProduct.standards.map((std) => (
                      <span key={std} className="px-2.5 py-1 bg-slate-950/50 dark:bg-slate-950/50 light:bg-slate-200/60 rounded text-[10px] font-mono text-slate-400 dark:text-slate-350 light:text-slate-700">
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  
                  {/* Left Column: Description & Parameters */}
                  <div className="flex flex-col gap-6">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-450 block mb-2">Technical Description</span>
                      <p className="font-body font-light text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {selectedProduct.description}
                      </p>
                    </div>

                    {/* Specifications List */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-450 block mb-3">Mechanical Specs</span>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(selectedProduct.specs).map(([key, val]) => (
                          <div key={key} className="p-3 bg-white dark:bg-slate-950/40 rounded-xl border border-slate-800/40 dark:border-slate-800/40 light:border-slate-200/80">
                            <span className="text-[9px] uppercase font-semibold text-slate-500 block">{key}</span>
                            <span className="text-[11px] font-mono text-slate-300 dark:text-slate-200 light:text-slate-750 block mt-0.5">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features list */}
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-450 block mb-2.5">Key Product Features</span>
                      <ul className="flex flex-col gap-2 text-xs text-slate-300 dark:text-slate-350 light:text-slate-650 font-body leading-relaxed">
                        {selectedProduct.features.map((feat, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <Check className="w-3.5 h-3.5 text-sky-400 mt-0.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Dimensions Table & Sizing */}
                  <div className="flex flex-col gap-6 w-full overflow-hidden">
                    
                    {/* Size and Thread options */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-450 block mb-1">Available Sizes</span>
                        <p className="text-xs font-mono text-slate-400 dark:text-slate-300 light:text-slate-700">{selectedProduct.sizes.join(', ')}</p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-450 block mb-1">Thread Profile</span>
                        <p className="text-xs text-slate-400 dark:text-slate-300 light:text-slate-700">{selectedProduct.threadType}</p>
                      </div>
                    </div>

                    {/* Dimensions table */}
                    <div className="w-full">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-450 block mb-2 flex items-center gap-1">
                        <Table className="w-3.5 h-3.5 text-sky-400" />
                        Dimensional Chart
                      </span>
                      <div className="w-full overflow-x-auto border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 rounded-xl">
                        <table className="w-full text-[10px] text-left font-mono">
                          <thead>
                            <tr className="bg-slate-950/80 dark:bg-slate-950/80 light:bg-slate-200/80 text-slate-400 dark:text-slate-400 light:text-slate-700 border-b border-slate-800 dark:border-slate-800 light:border-slate-300">
                              {selectedProduct.dimensionsTable.headers.map((h) => (
                                <th key={h} className="p-3 font-bold uppercase">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/50 dark:divide-slate-800/50 light:divide-slate-200">
                            {selectedProduct.dimensionsTable.rows.map((row, idx) => (
                              <tr key={idx} className="hover:bg-slate-950/30 dark:hover:bg-slate-950/30 light:hover:bg-white text-slate-300 dark:text-slate-300 light:text-slate-650">
                                {row.map((cell, cidx) => (
                                  <td key={cidx} className="p-3">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>

                </div>

                {/* WhatsApp & Sizing Inquiry Section */}
                <div className="border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200/80 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  {/* Selectors */}
                  <div className="flex flex-wrap gap-4 items-center w-full md:w-auto">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase font-bold text-slate-500">Inquiry Grade</label>
                      <select
                        value={inquiryGrade}
                        onChange={(e) => setInquiryGrade(e.target.value)}
                        className="px-3 py-1.5 text-xs bg-slate-950/60 dark:bg-slate-950/60 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-250 rounded-lg text-slate-300 focus:outline-none"
                      >
                        {selectedProduct.materialGrades.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1 font-mono">
                      <label className="text-[9px] uppercase font-bold text-slate-500">Inquiry Size</label>
                      <select
                        value={inquirySize}
                        onChange={(e) => setInquirySize(e.target.value)}
                        className="px-3 py-1.5 text-xs bg-slate-950/60 dark:bg-slate-950/60 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-250 rounded-lg text-slate-300 focus:outline-none"
                      >
                        {selectedProduct.sizes.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                    <button
                      onClick={() => handleDownloadCatalog(selectedProduct)}
                      className="px-4 py-3 text-xs uppercase tracking-widest font-heading font-bold rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-slate-400 bg-slate-900/10 hover:bg-slate-950/30 text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      MTC Catalog
                    </button>
                    <button
                      onClick={() => handleWhatsAppInquiry(selectedProduct)}
                      className="px-6 py-3 text-xs uppercase tracking-widest font-heading font-black rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:brightness-110 text-white shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      WhatsApp Inquiry
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function ProductsCatalog() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#080a0c] transition-colors pt-28 pb-20 select-none">
      {/* Background visual indicators */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none z-0" />
      <div className="absolute top-60 right-1/4 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Renders Content with Suspense to satisfy searchParams client router rules in Next.js */}
      <Suspense fallback={
        <div className="max-w-7xl mx-auto px-4 text-center py-20 flex flex-col items-center justify-center gap-4">
          <div className="w-10 h-10 border-t-2 border-r-2 border-sky-400 rounded-full animate-spin" />
          <p className="font-heading text-xs uppercase tracking-widest text-slate-500">Loading Product System...</p>
        </div>
      }>
        <ProductsCatalogContent />
      </Suspense>
    </div>
  );
}
