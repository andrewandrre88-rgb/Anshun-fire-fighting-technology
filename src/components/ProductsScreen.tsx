/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { productsList } from '../utils/data';
import { Product } from '../types';
import { 
  ShieldCheck, Filter, ArrowRight, Eye, CheckCircle2, ChevronRight, 
  Calculator, FileText, X, Scale, Sliders, HelpCircle, Sparkles, MessageSquare
} from 'lucide-react';

interface ProductsScreenProps {
  onOpenInquiry: (product: Product) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  onOpenQuote: () => void;
}

export default function ProductsScreen({ onOpenInquiry, selectedProduct, setSelectedProduct, onOpenQuote }: ProductsScreenProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'extinguishers' | 'suppression' | 'hydrants' | 'accessories'>('all');
  const [comparedProductIds, setComparedProductIds] = useState<string[]>([]);
  const [showComparisonGrid, setShowComparisonGrid] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'All Equipment' },
    { id: 'extinguishers', label: 'Canister Extinguishers' },
    { id: 'suppression', label: 'Gaseous Suppression' },
    { id: 'hydrants', label: 'Wet-Barrel Hydrants' },
    { id: 'accessories', label: 'Bunker Armor Suit' }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? productsList 
    : productsList.filter(item => item.category === activeCategory);

  const toggleCompare = (productId: string) => {
    if (comparedProductIds.includes(productId)) {
      setComparedProductIds(prev => prev.filter(id => id !== productId));
    } else {
      if (comparedProductIds.length >= 3) {
        alert("Maximum 3 products can be compared side-by-side at a time.");
        return;
      }
      setComparedProductIds(prev => [...prev, productId]);
    }
  };

  const clearCompare = () => {
    setComparedProductIds([]);
    setShowComparisonGrid(false);
  };

  const getComparedProducts = () => {
    return productsList.filter(p => comparedProductIds.includes(p.id));
  };

  return (
    <div className="relative min-h-screen bg-[#111111] pt-28 pb-20">
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
        
        {/* Header Block */}
        <div className="border-l-4 border-primary-container p-6 bg-black/40 mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="text-left space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary-container font-black block">
              SECURE BLUEPRINTS & DESIGN LOGBOOKS
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              B2B SPECIFICATION DIRECTORY
            </h1>
            <p className="font-sans text-xs text-on-surface-variant max-w-xl leading-relaxed">
              Browse raw material drawings, CE/UL stamp metrics, hydrostatic expansion thresholds, and physical dimension configurations. Filter items to request custom corporate pricing quotes.
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="border-2 border-[#333333] hover:border-primary-container hover:bg-primary-container/10 text-glow-red hover:text-white flex items-center gap-3 font-mono text-xs uppercase tracking-widest px-6 py-3 transition-colors shrink-0 cursor-pointer"
            style={{ borderRadius: '0px' }}
          >
            <Calculator className="w-4 h-4 text-primary-container" />
            <span>HAZARD SIZING CALC</span>
          </button>
        </div>

        {/* COMPARISON QUICK BAR (Top anchor if items chosen) */}
        {comparedProductIds.length > 0 && (
          <div className="bg-[#181515] border-2 border-primary-container/50 p-4 mb-8 flex flex-col sm:flex-row justify-between items-center gap-4 rounded-none transition-all animate-scaleIn text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-container/10 border border-primary-container/20 text-primary-container">
                <Scale className="w-5 h-5 text-glow-red" />
              </div>
              <div>
                <h4 className="font-display text-xs font-black text-white uppercase select-none">
                  Product Spec Comparison Drawer
                </h4>
                <p className="font-sans text-[10px] text-[#888]">
                  Comparing {comparedProductIds.length} of max 3 products side-by-side.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowComparisonGrid(!showComparisonGrid)}
                className="bg-primary-container hover:bg-[#a01217] text-white font-mono text-[10px] py-2 px-4 uppercase tracking-widest font-black transition-colors cursor-pointer"
                style={{ borderRadius: '0px' }}
              >
                {showComparisonGrid ? 'HIDE COMPARISON' : 'COMPARE NOW (SIDE-BY-SIDE)'}
              </button>
              <button
                onClick={clearCompare}
                className="border border-[#333] text-[#aaa] hover:text-white font-mono text-[10px] py-2 px-3 uppercase tracking-widest transition-colors cursor-pointer"
                style={{ borderRadius: '0px' }}
              >
                CLEAR
              </button>
            </div>
          </div>
        )}

        {/* SIDE-BY-SIDE DYNAMIC COMPARISON MATRIX IF ACTIVE */}
        {showComparisonGrid && comparedProductIds.length > 0 && (
          <div className="bg-[#0f0f0f] border border-[#2e2e2e] p-6 mb-12 animate-fadeIn text-left space-y-6">
            <div className="flex justify-between items-center border-b border-[#222] pb-3">
              <div>
                <span className="font-mono text-[8px] uppercase tracking-widest text-[#666] font-black block">SYSTEMS ENGINEERING B2B LOG</span>
                <h3 className="font-display text-sm font-black text-white uppercase">SIDE-BY-SIDE SPECIFICATION SHEET MATRIX</h3>
              </div>
              <button onClick={() => setShowComparisonGrid(false)} className="text-[#666] hover:text-white cursor-pointer p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Row Header Labels column */}
              <div className="hidden md:flex flex-col justify-between p-4 bg-black/40 border border-[#1a1a1a] text-[10px] font-mono text-neutral-500 space-y-4 uppercase">
                <div>[PROPERTIES]</div>
                <div className="border-b border-[#111] pb-2">Model Number</div>
                <div className="border-b border-[#111] pb-2">Canister Capacity</div>
                <div className="border-b border-[#111] pb-2">Extinguisher Agent</div>
                <div className="border-b border-[#111] pb-2">Pressure bar</div>
                <div className="border-b border-[#111] pb-2">Regulatory Certification</div>
                <div className="border-b border-[#111] pb-2">Cylinder Material</div>
                <div>DISCHARGE TYPE</div>
              </div>

              {/* Dynamic products loop columns */}
              {getComparedProducts().map((p, idx) => (
                <div key={p.id} className="bg-[#121212] border-t-2 border-primary-container p-4 relative space-y-4 flex flex-col justify-between">
                  <div className="absolute top-2 right-2">
                    <button onClick={() => toggleCompare(p.id)} className="text-neutral-600 hover:text-primary-container transition-colors cursor-pointer" title="Remove from comparison">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <span className="font-mono text-[8px] text-primary-container uppercase font-black tracking-wider block">[STAGE 0{idx + 1}]</span>
                    <h4 className="font-display text-xs font-black text-white uppercase line-clamp-1">{p.name}</h4>
                  </div>

                  {/* Mobile labels injected with simple fallback styling */}
                  <div className="space-y-3 font-sans text-xs">
                    <div className="border-b border-[#1e1e1e] pb-1.5">
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Model</span>
                      <strong className="text-white font-mono text-[11px] font-bold">{p.model}</strong>
                    </div>
                    <div className="border-b border-[#1e1e1e] pb-1.5">
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Capacity</span>
                      <span className="text-neutral-300 font-semibold">{p.specs.capacity}</span>
                    </div>
                    <div className="border-b border-[#1e1e1e] pb-1.5">
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Agent</span>
                      <span className="text-[#ffc400] font-sans font-medium line-clamp-1">{p.specs.agentType}</span>
                    </div>
                    <div className="border-b border-[#1e1e1e] pb-1.5">
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Pressure</span>
                      <span className="text-neutral-300 font-mono text-[11px] font-bold">{p.specs.workingPressure}</span>
                    </div>
                    <div className="border-b border-[#1e1e1e] pb-1.5">
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Certcodes</span>
                      <span className="text-neutral-400 font-sans leading-tight line-clamp-1">{p.specs.regulatoryApproval}</span>
                    </div>
                    <div className="border-b border-[#1e1e1e] pb-1.5">
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Metallurgy</span>
                      <span className="text-neutral-400 font-sans leading-tight text-[11px] line-clamp-1">{p.specs.cylinderMaterial}</span>
                    </div>
                    <div>
                      <span className="md:hidden block text-[8px] font-mono text-[#555] uppercase">Discharge Time</span>
                      <span className="text-neutral-300 font-mono text-[11px]">{p.specs.dischargeTime}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenInquiry(p)}
                    className="w-full bg-[#1b1b1b] hover:bg-primary-container text-on-surface hover:text-white font-mono text-[9px] py-2 uppercase tracking-wider font-bold transition-colors cursor-pointer text-center"
                    style={{ borderRadius: '0px' }}
                  >
                    SELECT SPEC
                  </button>

                </div>
              ))}

              {/* Dummy Columns for spacing to complete the 4 slots */}
              {Array.from({ length: 3 - comparedProductIds.length }).map((_, emptyIdx) => (
                <div key={emptyIdx} className="hidden md:flex flex-col items-center justify-center bg-[#0d0d0d] border border-dashed border-[#222] p-6 text-center select-none text-neutral-700 font-mono text-[10px]">
                  <span>[EMPTY UNIT SLOT]</span>
                  <span className="text-[9px] mt-1 text-[#444]">Add product beneath to compare specs side-by-side.</span>
                </div>
              ))}

            </div>
          </div>
        )}

        {/* Category Filters Row */}
        <div className="flex flex-wrap gap-2 border-b border-[#222222] pb-6 mb-12 justify-start">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setSelectedProduct(null); // Clear selected spec panel to avoid mismatch
                }}
                className={`font-mono text-xs uppercase tracking-wider px-5 py-2.5 transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-primary-container text-white font-extrabold text-glow-red' 
                    : 'bg-[#151515] border border-[#222222] text-[#888888] hover:text-white hover:border-[#3a3a3a]'
                }`}
                style={{ borderRadius: '0px' }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Double Column Grid: Left Catalog / Right Material Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Product Catalog Cards List */}
          <div className={`${selectedProduct ? 'lg:col-span-7 col-span-1' : 'lg:col-span-12 col-span-1'} space-y-6 transition-all duration-300`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProducts.map((product) => {
                const isSelected = selectedProduct?.id === product.id;
                const isCompared = comparedProductIds.includes(product.id);
                return (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className={`bg-[#151515] border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between ${
                      isSelected 
                        ? 'border-primary-container bg-[#1a1515] shadow-lg shadow-red-950/10' 
                        : 'border-[#222222] hover:border-[#444]'
                    }`}
                    style={{ borderRadius: '0px' }}
                  >
                    {/* Header Spec Tag */}
                    <div className="bg-[#1c1c1c] px-4 py-2 flex justify-between items-center border-b border-[#222222]">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-primary-container font-black">
                        {product.certification}
                      </span>
                      <span className="font-mono text-[9px] text-[#777777]">
                        M: {product.model}
                      </span>
                    </div>

                    <div className="aspect-16/10 w-full overflow-hidden bg-black relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover filter brightness-[0.8] hover:brightness-[1.0] transition-all"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Technical details block */}
                    <div className="p-5 space-y-3 flex-grow text-left bg-gradient-to-t from-black/50 to-transparent">
                      <h3 className="font-display text-base font-bold text-white uppercase tracking-tight">
                        {product.name}
                      </h3>
                      <p className="font-sans text-xs text-neutral-400 lines-2 leading-relaxed">
                        {product.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] sm:text-[11px] font-mono text-neutral-400">
                        <div>
                          <span className="text-[#666] block uppercase tracking-wider">AGENT:</span>
                          <span className="text-white font-semibold max-w-[150px] inline-block truncate" title={product.specs.agentType}>{product.specs.agentType}</span>
                        </div>
                        <div>
                          <span className="text-[#666] block uppercase tracking-wider">CAPACITY:</span>
                          <span className="text-white font-semibold">{product.specs.capacity}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom controls */}
                    <div className="p-5 pt-0 flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className={`flex-1 font-mono text-[10px] uppercase tracking-wider py-2.5 transition-colors flex items-center justify-center gap-1 border cursor-pointer ${
                          isSelected 
                            ? 'bg-primary-container text-white border-primary-container' 
                            : 'border-[#2d2d2d] hover:border-primary-container text-neutral-300 hover:text-white'
                        }`}
                        style={{ borderRadius: '0px' }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>SPEC SHEET</span>
                      </button>

                      {/* Compare Spec button inside block */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompare(product.id);
                        }}
                        className={`font-mono text-[10px] px-3 py-2.5 transition-colors border uppercase tracking-wider font-extrabold cursor-pointer ${
                          isCompared 
                            ? 'bg-[#ffc400] text-black border-[#ffc400]' 
                            : 'bg-[#1e1e1e] border-[#2d2d2d] hover:border-primary-container text-[#aaa] hover:text-white'
                        }`}
                        style={{ borderRadius: '0px' }}
                        title="Add/Remove from B2B Spec Comparison Grid"
                      >
                        {isCompared ? '✔ COMPARING' : '(+) COMPARE'}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenInquiry(product);
                        }}
                        className="bg-[#242424] hover:bg-neutral-800 hover:text-primary-container border border-[#2d2d2d] text-neutral-300 font-mono text-[10px] uppercase tracking-wider px-4 py-2.5 transition-colors cursor-pointer"
                        style={{ borderRadius: '0px' }}
                      >
                        B2B INQUIRY
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Dynamic Side Panel with complete materials specs list */}
          {selectedProduct && (
            <div className="lg:col-span-5 bg-[#161616] border border-primary-container p-6 relative flex flex-col justify-between text-left shadow-xl animate-scaleIn h-fit">
              <div className="absolute top-0 right-0 w-2 h-full bg-primary-container" />
              
              <div className="space-y-6">
                
                {/* Header */}
                <div className="border-b border-[#2e2e2e] pb-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-primary-container font-black block">
                    ANSHUN RAW MATERIAL AUDIT LOG
                  </span>
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-display text-lg font-black text-white uppercase tracking-tight mt-1 text-glow-red">
                      {selectedProduct.name}
                    </h3>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="font-mono text-[10px] border border-[#2e2e2e] hover:border-primary-container hover:text-primary-container px-2 py-1 text-[#888] cursor-pointer"
                      style={{ borderRadius: '0px' }}
                    >
                      ESC CLOSE
                    </button>
                  </div>
                  <p className="font-mono text-[11px] text-[#ffc400] font-bold mt-1 uppercase">
                    MODEL ASSEMBLY NO: {selectedProduct.model}
                  </p>
                </div>

                {/* Specific engineering details */}
                <div className="space-y-4">
                  
                  {/* Summary paragraph */}
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-primary-container font-black mb-1">
                      DESIGN OBJECTIVE
                    </h4>
                    <p className="font-sans text-xs text-[#b8b8b8] leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* Core specifications grid */}
                  <div className="bg-[#121212] p-4 border border-[#222222] space-y-3">
                    <h4 className="font-mono text-[9px] uppercase tracking-wider text-white font-black border-b border-[#1c1c1c] pb-1.5 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-primary-container" />
                      <span>REGULATORY LIMIT DETAILS</span>
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[11px] font-sans">
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">AGENT COMPOSITION</span>
                        <span className="text-white font-medium truncate inline-block max-w-[150px]" title={selectedProduct.specs.agentType}>{selectedProduct.specs.agentType}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">MASS VOLUME</span>
                        <span className="text-white font-medium">{selectedProduct.specs.capacity}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">HYDRO-DISCHARGE RANGE</span>
                        <span className="text-white font-medium">{selectedProduct.specs.dischargeRange}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">DISCHARGE TIME</span>
                        <span className="text-white font-medium">{selectedProduct.specs.dischargeTime}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">WORKING LIMIT bar</span>
                        <span className="text-white font-medium">{selectedProduct.specs.workingPressure}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">THERMAL THRESHOLDS</span>
                        <span className="text-white font-medium">{selectedProduct.specs.temperatureRange}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">REGULATORY CODE</span>
                        <span className="text-white font-medium">{selectedProduct.specs.regulatoryApproval}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono text-[#666] uppercase">CANISTER METALLURGY</span>
                        <span className="text-white font-medium">{selectedProduct.specs.cylinderMaterial}</span>
                      </div>
                    </div>
                  </div>

                  {/* List of micro detailed parameters */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[9px] uppercase tracking-wider text-primary-container font-black">
                      MICROMETER DETAILED METRICS
                    </h4>
                    <div className="max-h-[160px] overflow-y-auto border border-[#222222] divide-y divide-[#1e1e1e]">
                      {selectedProduct.detailedSpecsList.map((spec, sIdx) => (
                        <div key={sIdx} className="flex justify-between items-center p-2.5 text-[11px] font-sans bg-[#111]/40">
                          <span className="font-mono text-[10px] text-[#888] uppercase">{spec.label}</span>
                          <span className="text-[#ddd] font-semibold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* B2B call to action */}
              <div className="mt-8 pt-4 border-t border-[#2e2e2e] flex flex-col gap-3">
                <button
                  onClick={() => onOpenInquiry(selectedProduct)}
                  className="w-full bg-primary-container hover:bg-[#a11116] text-white font-mono text-xs uppercase tracking-widest py-3 font-black transition-colors text-center cursor-pointer text-glow-red shadow-lg"
                  style={{ borderRadius: '0px' }}
                >
                  REQUEST DRAWINGS & PRICE DATA
                </button>
                <p className="font-sans text-[10px] text-[#888] text-center leading-normal">
                  All requests generate verified B2B price schedules according to standard compliance codes.
                </p>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
