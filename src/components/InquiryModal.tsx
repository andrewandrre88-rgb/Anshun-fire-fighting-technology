/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Send, CheckCircle2, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface InquiryModalProps {
  product: Product | null;
  onClose: () => void;
  onSubmitInquiry: (inquiryData: {
    senderName: string;
    senderCompany: string;
    senderEmail: string;
    senderPhone: string;
    projectDetail: string;
    priority: 'High' | 'Standard';
  }) => void;
}

export default function InquiryModal({ product, onClose, onSubmitInquiry }: InquiryModalProps) {
  const [formData, setFormData] = useState({
    senderName: '',
    senderCompany: '',
    senderEmail: '',
    senderPhone: '',
    projectDetail: '',
    priority: 'Standard' as 'High' | 'Standard'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loggedId, setLoggedId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitInquiry(formData);
    
    // Generate an authoritative looking tracking code
    const generatedId = `ASHN-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setLoggedId(generatedId);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div 
        className="relative w-full max-w-lg bg-[#161616] border border-[#2e2e2e] p-8 overflow-hidden blueprint-grid"
        style={{ borderRadius: '0px' }}
      >
        {/* Glow corner accent */}
        <div className="absolute top-0 left-0 w-24 h-1 bg-primary-container" />
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface transition-colors p-1 border border-[#2e2e2e] hover:border-primary-container"
          style={{ borderRadius: '0px' }}
        >
          <X className="w-4 h-4" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#aaaaaa] block mb-1">
                {product ? 'B2B SPECIFIC INQUIRY' : 'GENERAL TECHNICAL CORPORATE INQUIRY'}
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight text-on-surface uppercase">
                {product ? `INQUIRE: ${product.name}` : 'REQUEST AN ANSHUN REPRESENTATIVE'}
              </h3>
              {product && (
                <p className="font-mono text-[11px] text-primary-container font-black mt-1">
                  SERIAL REFERENCE NO: {product.model}
                </p>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-on-surface font-bold mb-1.5">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.senderName}
                    onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                    placeholder="e.g. Jean Dupont"
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-on-surface font-bold mb-1.5">
                    Company Agency *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.senderCompany}
                    onChange={(e) => setFormData({ ...formData, senderCompany: e.target.value })}
                    placeholder="e.g. PetroSafe Global"
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-on-surface font-bold mb-1.5">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.senderEmail}
                    onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                    placeholder="e.g. j.dupont@petrosafe.com"
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-on-surface font-bold mb-1.5">
                    Direct Telephone
                  </label>
                  <input
                    type="text"
                    value={formData.senderPhone}
                    onChange={(e) => setFormData({ ...formData, senderPhone: e.target.value })}
                    placeholder="e.g. +33 1 47 20 00 01"
                    className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-on-surface font-bold mb-1.5">
                  Deployment Sizing & Hazard Parameters *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.projectDetail}
                  onChange={(e) => setFormData({ ...formData, projectDetail: e.target.value })}
                  placeholder="Specify system environment: gas-agent volume requirements, hazard location class details, and compliance directives needed (EN3, NFPA, CE, UL)."
                  className="w-full bg-[#1c1c1c] border border-[#2e2e2e] focus:border-primary-container text-xs text-on-surface p-3 outline-none resize-none"
                  style={{ borderRadius: '0px' }}
                />
              </div>

              <div className="flex justify-between items-center bg-[#1e1e1e] border border-[#222222] p-3 text-xs">
                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">
                  Inquiry Priority Speed:
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, priority: 'Standard' })}
                    className={`font-mono text-[10px] tracking-wider uppercase px-3 py-1.5 border transition-colors ${
                      formData.priority === 'Standard' 
                        ? 'border-primary-container bg-primary-container/10 text-primary-container font-black' 
                        : 'border-[#2e2e2e] text-on-surface-variant hover:text-on-surface'
                    }`}
                    style={{ borderRadius: '0px' }}
                  >
                    STANDARD B2B
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, priority: 'High' })}
                    className={`font-mono text-[10px] tracking-wider uppercase px-3 py-1.5 border transition-colors ${
                      formData.priority === 'High' 
                        ? 'border-primary-container bg-primary-container/20 text-primary-container font-black' 
                        : 'border-[#2e2e2e] text-on-surface-variant hover:text-red-500'
                    }`}
                    style={{ borderRadius: '0px' }}
                  >
                    HIGH (CRITICAL)
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-container text-white py-4 font-mono text-xs uppercase tracking-widest font-black hover:brightness-110 active:brightness-95 transition-all text-center flex items-center justify-center gap-2"
                style={{ borderRadius: '0px' }}
              >
                <Send className="w-4 h-4" />
                <span>SUBMIT OFFICIAL TECHNICAL INQUIRY</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-primary-container/10 border-2 border-primary-container flex items-center justify-center mx-auto mb-6 text-primary-container">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#aaaaaa] block mb-1">
              COMMUNICATION INSTRUCTIONS ESTABLISHED
            </span>
            <h3 className="font-display text-2xl font-black text-on-surface mb-2">
              INQUIRY DISPATCHED SECURELY
            </h3>
            
            <p className="font-sans text-xs text-on-surface-variant max-w-sm mx-auto mb-6 leading-relaxed">
              ANSHUN global response division has locked this inquiry in queue. Our engineers will verify system blueprints within 2 hours.
            </p>

            <div className="bg-[#1c1c1c] border border-[#2e2e2e] p-4 text-left max-w-sm mx-auto font-mono text-[11px] text-on-surface-variant space-y-2 mb-8">
              <div>
                <span className="text-[#888888]">TRACKING REF:</span> <span className="text-[#eeeeee] font-black">{loggedId}</span>
              </div>
              <div>
                <span className="text-[#888888]">SENDER:</span> <span className="text-[#eeeeee]">{formData.senderName} ({formData.senderCompany})</span>
              </div>
              <div>
                <span className="text-[#888888]">PRIORITY:</span> <span className="text-primary-container font-black">{formData.priority}</span>
              </div>
              {product && (
                <div>
                  <span className="text-[#888888]">CATALOG ITEM:</span> <span className="text-primary-container">{product.name} ({product.model})</span>
                </div>
              )}
            </div>

            <button
              onClick={onClose}
              className="border border-[#2e2e2e] hover:border-primary-container font-mono text-[11px] uppercase tracking-wider px-6 py-3 transition-colors text-on-surface"
              style={{ borderRadius: '0px' }}
            >
              CLOSE AND RETURN TO BLUEPRINT PANEL
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
