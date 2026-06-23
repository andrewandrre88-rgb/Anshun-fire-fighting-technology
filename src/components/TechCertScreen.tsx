/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { certificationsList } from '../utils/data';
import { Certification } from '../types';
import { ShieldCheck, Award, FileText, CheckCircle2, ChevronRight, HelpCircle, HardHat } from 'lucide-react';

export default function TechCertScreen() {
  const [selectedCert, setSelectedCert] = useState<Certification>(certificationsList[0]);
  const [activeBatch, setActiveBatch] = useState('BATCH-DC04-ZHE');
  
  const testPatches = [
    {
      id: 'BATCH-DC04-ZHE',
      material: 'DC04 Carbon Steel Coil (ID: 55823)',
      elongation: '38.5% (Target > 28%)',
      tensile: '335 MPa (Verified PASS)',
      hydroLimit: '27.4 bar (Elastic, No bulge)',
      burstValue: '61.2 bar (Factor of safety: 4.1x)',
      thickness: '2.14 mm average (Nominal 2.00 mm)',
      millSeal: 'Zhejiang Alloy Casting Cert #88941A'
    },
    {
      id: 'BATCH-CRMO-BEL',
      material: '34CrMo4 Chrome-alloy (ID: 99410)',
      elongation: '24.2% (Target > 18%)',
      tensile: '980 MPa (Verified PASS)',
      hydroLimit: '250.0 bar (High pressure seal hold)',
      burstValue: '580.4 bar (Factor of safety: 3.3x)',
      thickness: '4.52 mm average (Nominal 4.40 mm)',
      millSeal: 'Apragaz Testing Authority Stamp mark #0029'
    }
  ];

  const currentBatch = testPatches.find(b => b.id === activeBatch) || testPatches[0];

  return (
    <div className="relative min-h-screen bg-[#111111] pt-28 pb-20 text-on-surface">
      <div className="absolute inset-0 red-light-leak opacity-20" />
      <div className="absolute inset-0 blueprint-grid opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 text-left">
        
        {/* Header Block */}
        <div className="border-b border-[#2e2e2e] pb-8 mb-12">
          <span className="font-mono text-[10px] uppercase tracking-widest text-primary-container font-black block mb-1">
            ANSHUN REGULATORY ASSURANCE
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-black uppercase tracking-tighter">
            CERTIFICATIONS & COMPLIANCE BLUEPRINTS
          </h1>
          <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            Verify independent technical test results, approval letters, and product compliance footprints from premier laboratories. Use our ledger tool to inspect specific raw metallurgy structural checks.
          </p>
        </div>

        {/* Double Column Grid: Left Certifications / Right Metallurgy Batch Auditor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* LEFT: Certifications Inspector */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#888888] font-bold">
              STANDARDS APPROVAL REGISTRY
            </h3>
            
            <div className="grid grid-cols-3 gap-2 border-b border-[#222] pb-6">
              {certificationsList.map((cert) => {
                const isSelected = selectedCert.id === cert.id;
                return (
                  <button
                    key={cert.id}
                    onClick={() => setSelectedCert(cert)}
                    className={`font-mono text-[10px] sm:text-xs uppercase tracking-wider py-4 border text-center transition-all ${
                      isSelected 
                        ? 'border-primary-container bg-primary-container/10 text-primary-container font-black text-glow-red' 
                        : 'border-[#222222] text-[#8c8c8c] hover:text-on-surface hover:border-[#383838]'
                    }`}
                    style={{ borderRadius: '0px' }}
                  >
                    {cert.id.split('-')[0]} STANDARD
                  </button>
                );
              })}
            </div>

            {/* Certificate detail card */}
            <div className="bg-[#141414] border border-[#222222] p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 pb-4 border-b border-[#1c1c1c]">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-primary-container font-black block mb-1">
                    VERIFIED AUTHORITY: {selectedCert.authority}
                  </span>
                  <h4 className="font-display text-xl font-bold uppercase tracking-tight">
                    {selectedCert.title}
                  </h4>
                </div>
                <div className="bg-[#1c1c1c] border border-[#333] px-3.5 py-1.5 font-mono text-[10px] tracking-widest text-secondary-container font-bold shrink-0">
                  {selectedCert.code}
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#666] mb-1.5">REGULATORY MANDATE OVERVIEW</h5>
                  <p className="font-sans text-[#b8b8b8] leading-relaxed">
                    {selectedCert.description}
                  </p>
                </div>

                {/* Sub-standards bullet arrays */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#666]">MANDATED PROTOCOLS</h5>
                    <ul className="space-y-2 font-sans font-medium text-[#b5abab]">
                      {selectedCert.standards.map((st, sI) => (
                        <li key={sI} className="flex gap-2 items-start leading-normal">
                          <CheckCircle2 className="w-4 h-4 text-primary-container flex-shrink-0 mt-0.5" />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#666]">AUDITED TEST CRITERIA</h5>
                    <ul className="space-y-2 font-sans font-medium text-[#b5abab]">
                      {selectedCert.testParameters.map((param, pI) => (
                        <li key={pI} className="flex gap-2 items-start leading-normal">
                          <CheckCircle2 className="w-4 h-4 text-primary-container flex-shrink-0 mt-0.5" />
                          <span>{param}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT: Metallurgy and Structural Auditor */}
          <div className="lg:col-span-5 bg-[#161616] border border-[#2e2e2e] p-8 text-left space-y-6 relative flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-primary-container" />
            
            <div className="space-y-6">
              
              {/* Header */}
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-primary-container font-black block mb-0.5">
                  RAW CHEMICAL LAB RETRIEVAL
                </span>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-on-surface">
                  METALLURGIC QA BATCH TRACEABILITY
                </h3>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                  Trace cylinder shell ductility logs and hydrostatic burst tests results directly from primary material mills. Toggle Batch ID to fetch lab files.
                </p>
              </div>

              {/* Batch Toggles */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setActiveBatch('BATCH-DC04-ZHE')}
                  className={`font-mono text-[10px] tracking-wider uppercase py-2.5 border transition-colors ${
                    activeBatch === 'BATCH-DC04-ZHE'
                      ? 'border-primary-container bg-primary-container/10 text-primary-container font-black'
                      : 'border-[#222] text-[#888] hover:text-on-surface'
                  }`}
                  style={{ borderRadius: '0px' }}
                >
                  BATCH: DC04-STEEL
                </button>
                <button
                  onClick={() => setActiveBatch('BATCH-CRMO-BEL')}
                  className={`font-mono text-[10px] tracking-wider uppercase py-2.5 border transition-colors ${
                    activeBatch === 'BATCH-CRMO-BEL'
                      ? 'border-primary-container bg-primary-container/10 text-primary-container font-black'
                      : 'border-[#222] text-[#888] hover:text-on-surface'
                  }`}
                  style={{ borderRadius: '0px' }}
                >
                  BATCH: CR-MO ALLOY
                </button>
              </div>

              {/* Batch details spreadsheet */}
              <div className="bg-black border border-[#222] p-4 font-mono text-[11px] divide-y divide-[#1e1e1e] space-y-3">
                
                {/* Title */}
                <div className="pb-2 text-[#888] flex justify-between items-center bg-black/60 font-mono text-[9px] uppercase tracking-widest font-black">
                  <span>METALLURGY LOG SHEET</span>
                  <span className="text-primary-container font-extrabold">{currentBatch.id}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">MATERIAL SPECIFICATION</span>
                  <span className="text-[#bbb] font-extrabold font-sans text-[11px]">{currentBatch.material}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">NOMINAL SHELL THICK SUR</span>
                  <span className="text-[#bbb] font-extrabold">{currentBatch.thickness}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">UNIFORM ELONGATION LIMIT</span>
                  <span className="text-[#9fe8bb] font-extrabold">{currentBatch.elongation}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">TENSILE RETOUR THRESHOLD</span>
                  <span className="text-[#9fe8bb] font-extrabold">{currentBatch.tensile}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">QC MANIFOLD PRESSURE bar</span>
                  <span className="text-secondary-container font-extrabold">{currentBatch.hydroLimit}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">ULTIMATE BURST verified</span>
                  <span className="text-primary-container font-extrabold text-glow-red">{currentBatch.burstValue}</span>
                </div>

                <div className="flex justify-between items-center py-2.5">
                  <span className="text-[#666]">MILL STAMP AUTH CODE</span>
                  <span className="text-[#888] text-[9px] font-bold select-all truncate max-w-[170px]" title={currentBatch.millSeal}>{currentBatch.millSeal}</span>
                </div>

              </div>

            </div>

            {/* Bottom note */}
            <div className="border-t border-[#2e2e2e] pt-6 flex items-center gap-3 font-sans text-[11px] text-on-surface-variant leading-normal">
              <HardHat className="w-5 h-5 text-primary-container flex-shrink-0" />
              <span>
                Mill tests verify that zero secondary thermal fractures exist across all active chemical tank configurations. Matches PED 2014/68/EU standards.
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
