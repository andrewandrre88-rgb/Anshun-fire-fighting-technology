/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Shield, Search, Calculator, Sun, Moon, ChevronDown, Award, Globe, HelpCircle, HardHat, Flame, ShieldAlert, Cpu } from 'lucide-react';

interface HeaderProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  openQuoteBuilder: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Header({ activeScreen, setActiveScreen, openQuoteBuilder, theme, toggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products', hasMegaMenu: true },
    { id: 'factory', label: 'Factory Tour' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'quote', label: 'Sizing Calc' }
  ];

  const megaCategories = [
    {
      id: 'extinguishers',
      title: 'Portable Extinguishers',
      desc: 'Certified EN3 & UL high-pressure canisters',
      items: ['Dry Powder Premium ABC', 'Carbon Dioxide CO2-CARBON-X', 'Clean Agent Halocarbon']
    },
    {
      id: 'suppression',
      title: 'Gaseous Suppression',
      desc: 'Total flooding automatic deployment systems',
      items: ['Novec 1230 Gaseous Skids', 'FM-200 Active Flood Halon alternative', 'IG-541 Inergen High-pressure beds']
    },
    {
      id: 'hydrants',
      title: 'Wet-Barrel Hydrants',
      desc: 'Heavy industrial municipal supply & valves',
      items: ['Pillar Hydrant DN100 FM-Approved', 'Landing Valves Brass BS336', 'Fusion Bonded Epoxy Sealing wedges']
    },
    {
      id: 'accessories',
      title: 'Protective Armor Suit',
      desc: 'Professional aramid bunker gear & Nomex shells',
      items: ['Pro Armor Class 2 Suit', 'Nomex Flame retardant layers', 'Toughened steel-toe work gear']
    }
  ];

  return (
    <nav 
      className="fixed top-0 w-full z-45 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#222222] transition-colors"
      onMouseLeave={() => setMegaMenuOpen(false)}
    >
      <div className="flex justify-between items-center w-full px-6 md:px-16 py-4 max-w-7xl mx-auto relative">
        
        {/* Brand Logo & Indicators */}
        <div className="flex items-center gap-8">
          <button 
            onClick={() => { setActiveScreen('home'); setMobileMenuOpen(false); setMegaMenuOpen(false); }}
            className="flex items-center gap-3 font-display text-2xl md:text-3xl font-black tracking-tighter text-on-surface text-left cursor-pointer group"
          >
            <div className="relative">
              <Shield className="w-7 h-7 text-primary-container fill-primary-container/20 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-primary-container/10 blur-md rounded-full -z-10 group-hover:bg-primary-container/30 transition-colors" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-glow-red font-black text-white group-hover:text-[#d33] transition-colors">ANSHUN</span>
              <span className="font-mono text-[8px] tracking-[0.35em] text-[#888] font-bold">FIREFIGHTING</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <div 
                  key={item.id}
                  className="relative py-2"
                  onMouseEnter={() => {
                    if (item.hasMegaMenu) {
                      setMegaMenuOpen(true);
                    } else {
                      setMegaMenuOpen(false);
                    }
                  }}
                >
                  <button
                    onClick={() => {
                      setActiveScreen(item.id);
                      setMegaMenuOpen(false);
                    }}
                    className={`font-mono text-xs uppercase tracking-widest px-4 py-2 transition-all duration-300 flex items-center gap-1 cursor-pointer ${
                      isActive 
                        ? 'text-primary-container font-black text-glow-red' 
                        : 'text-on-surface-variant hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasMegaMenu && (
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 text-primary-container ${megaMenuOpen ? 'rotate-180' : ''}`} />
                    )}
                  </button>
                  {isActive && !megaMenuOpen && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary-container" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2.5 border border-[#222222] hover:border-primary-container text-on-surface hover:text-[#d71920] transition-colors flex items-center justify-center bg-transparent cursor-pointer"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            style={{ borderRadius: '0px' }}
          >
            {theme === 'light' ? <Moon className="w-4 h-4 text-primary-container" /> : <Sun className="w-4 h-4 text-primary-container" />}
          </button>

          <button 
            onClick={() => { setActiveScreen('products'); setMegaMenuOpen(false); }}
            className="flex items-center gap-2 font-mono text-[11px] font-bold text-on-surface-variant hover:text-white px-3 py-2 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 text-primary-container" />
            <span className="tracking-wider uppercase">CATALOG SEARCH</span>
          </button>
          
          <button 
            onClick={openQuoteBuilder}
            className="bg-primary-container text-white hover:bg-[#b01319] active:bg-red-800 font-mono text-xs uppercase tracking-widest px-6 py-3.5 transition-all duration-200 transform active:scale-95 flex items-center gap-2 cursor-pointer font-black text-glow-red shadow-xl shadow-red-900/30"
            style={{ borderRadius: '0px' }}
          >
            <Calculator className="w-4 h-4 text-white" />
            <span>REQUEST QUOTE</span>
          </button>
        </div>

        {/* Mobile Menu Toggle and Theme Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="w-5 h-5 text-primary-container" /> : <Sun className="w-5 h-5 text-primary-container" />}
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* DESKTOP MEGA MENU PANEL */}
      {megaMenuOpen && (
        <div 
          className="absolute left-0 right-0 top-full bg-[#0a0a0a]/98 backdrop-blur-lg border-b border-[#2e2e2e] py-10 shadow-2xl animate-fadeIn hidden lg:block overflow-hidden relative"
          onMouseEnter={() => setMegaMenuOpen(true)}
          onMouseLeave={() => setMegaMenuOpen(false)}
        >
          {/* Subtle indicator grid line */}
          <div className="absolute inset-0 industrial-grid opacity-10" />
          
          <div className="max-w-7xl mx-auto px-16 relative z-10 grid grid-cols-12 gap-8 text-left">
            
            {/* Mega Categories Grid */}
            <div className="col-span-9 grid grid-cols-4 gap-6 pr-8 border-r border-[#222222]">
              {megaCategories.map((cat, i) => (
                <div key={i} className="space-y-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase text-primary-container tracking-widest font-black block">
                      STAGE 0{i + 1}
                    </span>
                    <button
                      onClick={() => {
                        setActiveScreen('products');
                        setMegaMenuOpen(false);
                      }}
                      className="font-display text-xs font-black text-white hover:text-primary-container transition-colors uppercase tracking-tight text-left block cursor-pointer"
                    >
                      {cat.title}
                    </button>
                    <p className="font-sans text-[10px] text-[#777] leading-tight">
                      {cat.desc}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-2">
                    {cat.items.map((it, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => {
                            setActiveScreen('products');
                            setMegaMenuOpen(false);
                          }}
                          className="font-mono text-[11px] text-[#aaa] hover:text-white hover:translate-x-1 transition-all text-left block cursor-pointer"
                        >
                          › {it}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Featured Product Promo Spot */}
            <div className="col-span-3 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 border border-primary-container/20 bg-primary-container/5 px-2.5 py-0.5" style={{ borderRadius: '0px' }}>
                  <Award className="w-3 h-3 text-primary-container" />
                  <span className="font-mono text-[8px] text-primary-container uppercase tracking-widest font-black">
                    RECOMMENDED B2B SPEC
                  </span>
                </div>
                <h4 className="font-display text-sm font-black text-white uppercase leading-snug tracking-tight">
                  CO2-CARBON-X HIGH VOLUME CANISTER
                </h4>
                <p className="font-sans text-[10px] text-[#888] leading-relaxed">
                  Dual-wall frost-free cryogenic discharge horn. Perfect compliance for heavy power plants and data environments.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setActiveScreen('products');
                    setMegaMenuOpen(false);
                  }}
                  className="w-full bg-[#151515] hover:bg-primary-container hover:text-white border border-[#2e2e2e] hover:border-primary-container text-on-surface font-mono text-[10px] uppercase tracking-widest py-2 px-3 transition-colors text-center cursor-pointer font-bold duration-300"
                  style={{ borderRadius: '0px' }}
                >
                  EXPLORE BLUEPRINT SPEC
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-[#2e2e2e] py-6 px-6 flex flex-col gap-4 animate-fadeIn relative z-40">
          {navItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveScreen(item.id);
                  setMobileMenuOpen(false);
                  setMegaMenuOpen(false);
                }}
                className={`font-mono text-xs uppercase tracking-widest text-left py-2 border-b border-[#222222] cursor-pointer ${
                  isActive ? 'text-primary-container font-black' : 'text-[#888] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="flex flex-col gap-3 pt-4">
            <button
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#888] hover:text-white py-2 border-b border-[#222222]/30 text-left cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-primary-container" /> : <Sun className="w-4 h-4 text-primary-container" />}
              <span>{theme === 'light' ? 'DARK MODE' : 'LIGHT MODE'}</span>
            </button>

            <button
              onClick={() => {
                setActiveScreen('products');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#888] hover:text-white py-2 cursor-pointer text-left"
            >
              <Search className="w-4 h-4 text-primary-container" />
              <span>Browse Catalog</span>
            </button>
            
            <button
              onClick={() => {
                openQuoteBuilder();
                setMobileMenuOpen(false);
              }}
              className="bg-primary-container hover:bg-[#b01319] text-white py-3.5 font-mono text-xs uppercase tracking-widest text-center font-black rounded-none shadow-md cursor-pointer"
              style={{ borderRadius: '0px' }}
            >
              Calculate System Spec
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
