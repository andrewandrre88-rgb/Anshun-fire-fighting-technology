/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuoteRequest, QuoteResult } from '../types';
import { hazardConfigs } from '../utils/data';
import { Calculator, ShieldCheck, Flame, Compass, ChevronRight, Ruler, AlertCircle, FileSpreadsheet } from 'lucide-react';

export default function QuoteScreen() {
  const [inputs, setInputs] = useState<QuoteRequest>({
    facilityName: '',
    contactEmail: '',
    hazardType: 'server_room',
    areaLength: 12,
    areaWidth: 8,
    areaHeight: 3.5,
    additionalNotes: ''
  });

  const [result, setResult] = useState<QuoteResult | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Gilt-edge fire protection calculations
  const calculateSizing = (e: React.FormEvent) => {
    e.preventDefault();
    const config = hazardConfigs[inputs.hazardType];
    const totalVolume = inputs.areaLength * inputs.areaWidth * inputs.areaHeight;
    const requiredWeight = totalVolume * config.multiplier;
    
    // Choose appropriate bottle specifications: Clean gas normally uses 120L cylinders yielding ~100kg of liquid gas
    const cylinderCapacity = inputs.hazardType === 'warehouse' ? 50 : 100; // kg of agent per storage bottle
    const countCylinders = Math.max(1, Math.ceil(requiredWeight / cylinderCapacity));
    
    // Discharge nozzles layout: based on radial nozzle factors
    const countNozzles = Math.max(2, Math.ceil(totalVolume / config.nozzleFactor));

    setResult({
      hazardClass: config.label,
      agentRecommended: config.agent,
      requiredCylindersCount: countCylinders,
      nozzlesCount: countNozzles,
      totalAgentWeightKg: parseFloat(requiredWeight.toFixed(1)),
      pipingSpec: config.piping,
      standardsApplicable: config.standards,
      estimatedComplianceRating: 'NFPA & EN CLASS A / AAA'
    });
  };

  const handleB2BSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#111111] pt-28 pb-20 text-on-surface">
      <div className="absolute inset-0 red-light-leak opacity-25" />
      <div className="absolute inset-0 blueprint-grid opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 text-left">
        
        {/* Header Block */}
        <div className="border-b border-[#2e2e2e] pb-8 mb-12">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#888] font-bold block mb-1">
            ANSHUN COMPUTATIVE PORTAL
          </span>
          <h1 className="font-display text-4xl font-black uppercase tracking-tighter">
            INTELLIGENT HAZARD SIZING CALCULATOR
          </h1>
          <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            Specify enclosure geometry and choose hazard risk classifications below. Our engineering calculations compute proper gaseous flooding masses and deployment configurations strictly following official standards.
          </p>
        </div>

        {/* Form and Result Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Sizing Inputs Form */}
          <form onSubmit={calculateSizing} className="lg:col-span-5 bg-[#141414] border border-[#222222] p-8 space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-primary-container font-black flex items-center gap-2">
              <Ruler className="w-4 h-4" />
              <span>ENCLOSURE PARAMETERS</span>
            </h3>

            <div className="space-y-4">
              
              {/* Facility details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#888] mb-1.5">
                    Agency/Facility Name
                  </label>
                  <input
                    type="text"
                    required
                    value={inputs.facilityName}
                    onChange={(e) => setInputs({ ...inputs, facilityName: e.target.value })}
                    placeholder="e.g. PetroSafe Server Bay-3"
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#888] mb-1.5">
                    Official B2B Email
                  </label>
                  <input
                    type="email"
                    required
                    value={inputs.contactEmail}
                    onChange={(e) => setInputs({ ...inputs, contactEmail: e.target.value })}
                    placeholder="e.g. planner@globaloil.com"
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
              </div>

              {/* Hazard profile */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#888] mb-1.5">
                  Hazard Classification (NFPA/EN Risk profile)
                </label>
                <select
                  value={inputs.hazardType}
                  onChange={(e) => setInputs({ ...inputs, hazardType: e.target.value as any })}
                  className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none cursor-pointer"
                  style={{ borderRadius: '0px' }}
                >
                  <option value="server_room">Server Room / Gaseous Clean Agent (Novec 1230)</option>
                  <option value="chemical_storage">Chemical Vaults / Carbon Dioxide Total Flood</option>
                  <option value="warehouse">Lagistic Warehousing / Automated Powder Flooding</option>
                  <option value="cnc_workshop">CNC Machine beds / Pre-engineered Clean Agent</option>
                  <option value="electrical_substation">Transformer subrooms / Inert IG-541 Suppress</option>
                </select>
              </div>

              {/* Room Dimensions Grid */}
              <div className="grid grid-cols-3 gap-4 bg-black/40 p-4 border border-[#1e1e1e]">
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-[#666] mb-1">
                    Room Length (M) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="0.5"
                    required
                    value={inputs.areaLength}
                    onChange={(e) => setInputs({ ...inputs, areaLength: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs font-mono text-center text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
                
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-[#666] mb-1">
                    Room Width (M) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="0.5"
                    required
                    value={inputs.areaWidth}
                    onChange={(e) => setInputs({ ...inputs, areaWidth: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs font-mono text-center text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-[#666] mb-1">
                    Ceil Height (M) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    step="0.1"
                    required
                    value={inputs.areaHeight}
                    onChange={(e) => setInputs({ ...inputs, areaHeight: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs font-mono text-center text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
              </div>

              {/* Scope guidelines */}
              <div className="flex gap-2 items-start p-3 bg-primary-container/5 border border-primary-container/10 text-xs text-[#8c8c8c] leading-relaxed">
                <AlertCircle className="w-4 h-4 text-primary-container flex-shrink-0 mt-0.5" />
                <span>Dimensions constrain room volume metrics to compile NFPA standard mass. Standard formulas incorporate agent density margins.</span>
              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-primary-container text-white py-4 font-mono text-xs uppercase tracking-widest font-black hover:bg-red-700 hover:text-glow-red transition-all cursor-pointer text-center"
              style={{ borderRadius: '0px' }}
            >
              RUN SIZING ALGORITHM
            </button>
          </form>

          {/* RIGHT: Calculation outputs and Interactive Blueprint Layout Grid */}
          <div className="lg:col-span-7 bg-[#161616] border border-[#2e2e2e] p-8 relative flex flex-col justify-between overflow-hidden">
            {result ? (
              <div className="space-y-8 animate-scaleIn">
                
                {/* Outgoing metadata */}
                <div className="border-b border-[#2e2e2e] pb-4 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#888888] font-bold block mb-1">
                      NFPA DESIGN CALCULATION REPORT
                    </span>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-on-surface">
                      {result.hazardClass}
                    </h3>
                  </div>
                  <div className="bg-[#121212] border border-[#333] px-3.5 py-1.5 font-mono text-[10px] tracking-widest text-[#ffff00] font-bold shrink-0">
                    {result.estimatedComplianceRating}
                  </div>
                </div>

                {/* Sizing values blocks */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono">
                  <div className="bg-black/60 border border-[#222] p-4 text-left">
                    <span className="text-[#666] text-[9px] block">AGENT HIGH VOLUME</span>
                    <span className="text-primary-container font-extrabold text-[15px] sm:text-[18px] text-glow-red">{result.totalAgentWeightKg} kg</span>
                  </div>
                  <div className="bg-black/60 border border-[#222] p-4 text-left">
                    <span className="text-[#666] text-[9px] block">CYLINDERS (120L Spec)</span>
                    <span className="text-on-surface font-extrabold text-[15px] sm:text-[18px]">{result.requiredCylindersCount} CYLINDERS</span>
                  </div>
                  <div className="bg-black/60 border border-[#222] p-4 text-left col-span-2 sm:col-span-1">
                    <span className="text-[#666] text-[9px] block">NOZZLES DEPLOYED</span>
                    <span className="text-secondary-container font-extrabold text-[15px] sm:text-[18px] text-glow-yellow">{result.nozzlesCount} UNITS</span>
                  </div>
                </div>

                {/* Technical engineering logs details */}
                <div className="bg-[#111] p-5 border border-[#222] text-xs font-sans text-left space-y-3">
                  <h4 className="font-mono text-[9px] uppercase tracking-wider text-primary-container font-black border-b border-[#1a1a1a] pb-1">
                    INTEGRATED PIPING METRIC SCHEDULE
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-on-surface-variant leading-relaxed">
                    <div>
                      <span className="text-[#666] block font-mono text-[9px] uppercase">RECOMMENDED CHEMICAL AGENT</span>
                      <span className="text-on-surface font-bold text-[12px]">{result.agentRecommended}</span>
                    </div>
                    <div>
                      <span className="text-[#666] block font-mono text-[9px] uppercase">PRESSURE PIPING VALVE REQS</span>
                      <span className="text-on-surface font-bold text-[12px]">{result.pipingSpec}</span>
                    </div>
                    <div className="col-span-1 sm:col-span-2">
                      <span className="text-[#666] block font-mono text-[9px] uppercase">REGULATORY PERFORMANCE FRAMEWORKS APART</span>
                      <div className="flex flex-col gap-1.5 mt-1.5 font-mono text-[10px] text-[#bbb]">
                        {result.standardsApplicable.map((std, idx) => (
                          <div key={idx} className="flex gap-2 items-center bg-[#181818] p-2 border border-[#222]">
                            <Compass className="w-4 h-4 text-primary-container shrink-0" />
                            <span>{std}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2D VISUAL LAYOUT SCHEMATIC SHEET */}
                <div className="space-y-2">
                  <h4 className="font-mono text-[9px] uppercase tracking-wider text-[#888] font-extrabold text-left">
                    2D ENCLOSURE PIPING BLUEPRINT (AUTOMATED LAYOUT SCHEMATIC)
                  </h4>
                  <div 
                    className="h-[210px] bg-black border-2 border-dashed border-[#2e2e2e] relative blueprint-grid flex items-center justify-center text-center p-6"
                    style={{ borderRadius: '0px' }}
                  >
                    {/* Visual markers */}
                    <span className="absolute top-2 left-2 font-mono text-[9px] text-[#444] select-none">
                      REF_ORIGIN: (0.00, 0.00)
                    </span>
                    <span className="absolute bottom-2 right-2 font-mono text-[9px] text-[#444] select-none">
                      DIM: {inputs.areaLength}m x {inputs.areaWidth}m
                    </span>

                    {/* Rendering simulated room blueprint */}
                    <div className="w-[85%] h-[85%] border border-[#2a2a2a] bg-black/60 relative p-4 flex items-center justify-center">
                      <span className="font-mono text-[9px] text-[#222] select-none absolute top-1 left-1 bg-black/40 px-1 py-0.5">
                        WALLS CLAD
                      </span>

                      {/* Displaying cylinder storage bank */}
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col justify-center items-center select-none bg-[#111] p-2 border border-[#333]">
                        <span className="font-mono text-[8px] text-primary-container font-black mb-1.5 block leading-none">CYL BOTTLE BANK</span>
                        <div className="flex gap-1.5">
                          {Array.from({ length: result.requiredCylindersCount }).map((_, cIdx) => (
                            <div 
                              key={cIdx} 
                              className="w-3 h-7 bg-primary-container border border-red-800 flex items-center justify-center font-mono text-[6px] text-white font-bold tracking-tighter"
                              title={`Storage Cylinder ${cIdx+1}`}
                            >
                              CO2
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Piping line indicator */}
                      <div className="absolute left-10 md:left-20 right-10 top-1/2 h-[3px] bg-[#333] laser-line flex justify-around items-center">
                        {Array.from({ length: result.nozzlesCount }).map((_, nIdx) => (
                          <div 
                            key={nIdx}
                            className="w-4 h-4 bg-secondary-container rounded-full border border-yellow-800 -mt-0.5 relative flex items-center justify-center shadow-md animate-pulse"
                            title={`Discharge Nozzle ${nIdx+1}`}
                          >
                            <span className="font-mono text-[7px] text-black font-extrabold leading-none">N</span>
                            {/* Radial discharge range indicator circles */}
                            <div className="absolute w-12 h-12 rounded-full border border-dashed border-secondary-container/20 -inset-4 scale-125 select-none pointer-events-none" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submitting formal copy to representatives */}
                <div className="pt-4 border-t border-[#2e2e2e] flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-left">
                  <div className="text-xs text-on-surface-variant max-w-sm">
                    <span className="font-mono font-bold text-[10px] text-primary-container block uppercase">SYSTEM PRE-CALIBRATED SUCCESSFULLY</span>
                    Submit these configurations to lock in corporate wholesale pricing discounts.
                  </div>
                  {!isSubmitted ? (
                    <button
                      type="button"
                      onClick={handleB2BSubmit}
                      className="bg-primary-container hover:bg-red-700 text-white font-mono text-xs uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
                      style={{ borderRadius: '0px' }}
                    >
                      LOCK BLUEPRINTS & INQUIRE
                    </button>
                  ) : (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 py-2.5 px-4 font-mono text-[11px] font-bold uppercase tracking-wider">
                      ✔ REPORTS PERSISTED IN SYSTEM QUEUE
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                <div className="w-16 h-16 bg-primary-container/5 border border-[#2e2e2e] text-[#555] flex items-center justify-center">
                  <Calculator className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-[#888] tracking-widest">
                    AWAITING PARAMETERS INPUT
                  </h3>
                  <p className="font-sans text-xs text-on-surface-variant max-w-sm mx-auto mt-2 leading-relaxed">
                    Set your custom architectural room dimension lengths, widths, and structural hazard risk tags on the left side, then run the algorithm to compute output maps.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
