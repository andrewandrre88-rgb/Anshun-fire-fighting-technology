/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Share2, Globe, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  setActiveScreen: (screen: string) => void;
  openQuoteBuilder: () => void;
  triggerToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
}

export default function Footer({ setActiveScreen, openQuoteBuilder, triggerToast }: FooterProps) {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2e2e2e] relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        
        {/* Main Footer Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Corporate Profile Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-6 h-6 text-primary-container fill-primary-container/10" />
              <h2 className="font-display text-2xl font-black tracking-tighter text-on-surface">ANSHUN</h2>
            </div>
            <p className="font-sans text-xs text-on-surface-variant leading-relaxed max-w-sm mb-8">
              Engineering absolute security through technical superiority. We are global leaders in certified, high-stress fire protection manufacturing and gas-suppression systems. Trusted in extreme industrial workspaces.
            </p>
            <div className="flex gap-4">
              <button 
                title="Share B2B Portal"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                  }
                  triggerToast?.("Corporate share link copied to clipboard successfully.", "success");
                }}
                className="w-10 h-10 border border-[#222222] hover:border-primary-container hover:text-primary-container transition-colors flex items-center justify-center text-on-surface-variant cursor-pointer"
                style={{ borderRadius: '0px' }}
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button 
                title="Global Footprint"
                onClick={() => setActiveScreen('certifications')}
                className="w-10 h-10 border border-[#222222] hover:border-primary-container hover:text-primary-container transition-colors flex items-center justify-center text-on-surface-variant"
                style={{ borderRadius: '0px' }}
              >
                <Globe className="w-4 h-4" />
              </button>
              <a 
                href="mailto:sales@anshunfire.com"
                className="w-10 h-10 border border-[#222222] hover:border-primary-container hover:text-primary-container transition-colors flex items-center justify-center text-on-surface-variant"
                style={{ borderRadius: '0px' }}
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product Navigation Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-on-surface font-bold mb-8">PRODUCTS</h4>
            <ul className="space-y-4 font-sans text-xs">
              <li>
                <button 
                  onClick={() => setActiveScreen('products')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  Extinguishers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveScreen('products')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  Suppression Systems
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveScreen('products')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  Fire Hydrants
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveScreen('products')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  Thermal Safety Gear
                </button>
              </li>
            </ul>
          </div>

          {/* Company Navigation Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-on-surface font-bold mb-8">ENGINEERING</h4>
            <ul className="space-y-4 font-sans text-xs">
              <li>
                <button 
                  onClick={() => setActiveScreen('factory')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  Facility Overview
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveScreen('certifications')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  EN3 / CE Certifications
                </button>
              </li>
              <li>
                <button 
                  onClick={openQuoteBuilder} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  NFPA Sizing tool
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveScreen('factory')} 
                  className="text-on-surface-variant hover:text-primary-container transition-colors text-left"
                >
                  Welding Process logs
                </button>
              </li>
            </ul>
          </div>

          {/* Global HQ Info Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-on-surface font-bold mb-8">GLOBAL HEADQUARTERS</h4>
            <div className="space-y-4 font-sans text-xs text-on-surface-variant">
              <div className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-primary-container flex-shrink-0 mt-0.5" />
                <span>No. 128 Fire Safety Road, Industrial Production Zone, Zhejiang Province, China</span>
              </div>
              <div className="flex gap-3 items-start">
                <Mail className="w-4 h-4 text-primary-container flex-shrink-0 mt-0.5" />
                <a href="mailto:sales@anshunfire.com" className="hover:text-on-surface text-primary-container font-mono font-bold">
                  sales@anshunfire.com
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-primary-container flex-shrink-0 mt-0.5" />
                <span className="font-mono">Phone: +86-571-55823190</span>
              </div>
              <div className="pt-2">
                <span className="font-mono uppercase tracking-wider text-[10px] bg-primary-container/10 text-primary-container px-2 py-1">
                  SYS STATUS: G3-COMPLIANT
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Legal Disclaimer / Sitemap Block */}
        <div className="pt-8 border-t border-[#1a1a1a] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] text-on-surface-variant tracking-wider text-center md:text-left">
            © 2026 ANSHUN Firefighting Technology. All Rights Reserved. Engineered for Absolute Security.
          </p>
          <div className="flex gap-6 font-mono text-[10px]">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); triggerToast?.("B2B Corporate Privacy directive loaded & validated.", "info"); }} className="text-on-surface-variant hover:text-on-surface">
              Privacy Policy
            </a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); triggerToast?.("Corporate Standard Terms of Service authorized.", "info"); }} className="text-on-surface-variant hover:text-on-surface">
              Terms of Service
            </a>
            <a href="#regulatory" onClick={(e) => { e.preventDefault(); setActiveScreen('certifications'); }} className="text-on-surface-variant hover:text-on-surface">
              Regulatory Audits
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
