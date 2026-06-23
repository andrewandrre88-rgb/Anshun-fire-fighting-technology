/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, Sparkles, Award, Globe2, PenTool, CheckSquare, ArrowRight, 
  Server, Flame, ShieldAlert, Cpu, Heart, CheckCircle2, MessageSquare, 
  ChevronRight, Activity, FileText, Calendar, Compass, MapPin, Milestone, 
  Box, Sparkle, RefreshCw, Send, Check
} from 'lucide-react';
import { productsList, factoryStations } from '../utils/data';
import { Product } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
  onOpenQuote: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function HomeScreen({ onNavigate, onOpenQuote, onSelectProduct }: HomeScreenProps) {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [simulationRunning, setSimulationRunning] = useState<boolean>(false);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([]);
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);
  const [whatsappOpen, setWhatsappOpen] = useState<boolean>(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    volume: '100-500 Units',
    message: ''
  });

  const strengths = [
    {
      icon: <Cpu className="w-6 h-6 text-primary-container" />,
      title: "Advanced Manufacturing",
      desc: "CNC automated laser milling, robotic welding arms, and hydraulic bending tables ensure micrometer fidelity."
    },
    {
      icon: <Award className="w-6 h-6 text-primary-container" />,
      title: "ISO Approved Production",
      desc: "Full adherence to ISO 9001:2015 strict industrial processes, tracked material batches, and continuous machine calibration logs."
    },
    {
      icon: <Shield className="w-6 h-6 text-primary-container" />,
      title: "CE Approved Products",
      desc: "Compliance with European pressure equipment directives (PED 2014/68/EU), CE-marked valves, and standard pressure safety release thresholds."
    },
    {
      icon: <Globe2 className="w-6 h-6 text-primary-container" />,
      title: "Global Export Network",
      desc: "Approved supply chains delivering high-stakes protection platforms systematically to over 100 countries across 5 continents."
    },
    {
      icon: <PenTool className="w-6 h-6 text-primary-container" />,
      title: "OEM & ODM Services",
      desc: "Bespoke engineering consultation and custom color painting options tailored to defense, logistics, offshore oil, or tech center regulations."
    },
    {
      icon: <CheckSquare className="w-6 h-6 text-primary-container" />,
      title: "Strict Quality Control",
      desc: "Mandatory hydro-testing of every cylinder up to 30 bar, ensuring flawless steel welds before deployment."
    }
  ];

  const statistics = [
    { value: "25+", label: "YEARS OF B2B SECTOR SERVICE" },
    { value: "100+", label: "COUNTRIES SERVED GLOBALLY" },
    { value: "50,000+", label: "SQUARE METERS PRODUCTION SPACE" },
    { value: "10M+", label: "CYLINDERS DEPLOYED WORLDWIDE" }
  ];

  const corporateClients = [
    { name: "SINOPEC GROUP", desc: "Chemical Refining Plant safety supply since 2014", logo: "Sinopec" },
    { name: "HYUNDAI HEAVY", desc: "Seaworthy CO2 Suppression on LNG Tankers", logo: "Hyundai" },
    { name: "BASF CHEMICALS", desc: "Total Flooding Gaseous Skids in high-risk zones", logo: "BASF" },
    { name: "COSCO SHIPPING", desc: "Freight vessel portable extinguishers supplier", logo: "COSCO" },
    { name: "CHEVRON ENERGY", desc: "Offshore platform gas extraction safety rigs", logo: "Chevron" }
  ];

  const timelineEvents = [
    { year: "1998", title: "ANSHUN FOUNDING", desc: "Inception of heavy casting foundries and cylinder metallurgy presses in Zhejiang." },
    { year: "2006", title: "ISO ACCREDITATION", desc: "Adopted strict ISO 9001 quality management across steel casting and assembly." },
    { year: "2013", title: "ROBOTIC AUTOMATION WING", desc: "Deployed high-precision six-axis robotic arm MIG/MAG welding lines, dropping defects to 0.08%." },
    { year: "2019", title: "EUROPEAN CE EN3 MARKING", desc: "Secured TÜV SÜD regulatory EN3 certified design schemas, establishing broad export clearance." },
    { year: "2026", title: "SMART LOGISTICS HUB", desc: "Integrated smart IoT transducers and cloud calibration lines to track batch codes in real-time." }
  ];

  const exportHubs = [
    { region: "EUROPEAN UNION", shipments: "3.2M Canisters", cert: "CE 0036 compliant", color: "bg-red-500" },
    { region: "ASEAN CORRIDOR", shipments: "2.8M Canisters", cert: "Strict localized standards", color: "bg-[#ffc400]" },
    { region: "MIDDLE EAST GRID", shipments: "1.9M Canisters", cert: "High-humidity customized coatings", color: "bg-white" },
    { region: "SOUTH AMERICA MAP", shipments: "1.4M Canisters", cert: "UL Listed configurations", color: "bg-red-600" },
    { region: "AFRIQUE LOGISTICS", shipments: "950K Canisters", cert: "Double-valve extreme thermal builds", color: "bg-neutral-400" }
  ];

  const testimonials = [
    {
      quote: "ANSHUN's total flooding carbon-dioxide systems resolved critical insurance safety requirements for our Ulsan logistic terminal operations. The steel weld geometry exceeds typical industrial tolerances.",
      author: "Dr. Min-woo Chang",
      role: "Chief Safety Director",
      company: "Hyundai Heavy Industries"
    },
    {
      quote: "We require absolute traceability records for all fire suppression assets deployed in our Ludwigshafen research labs. ANSHUN provided batch-specific CNC pressure log logs within 24 hours.",
      author: "Dieter Heins",
      role: "Lead Materials Specialist",
      company: "BASF SE Solutions"
    },
    {
      quote: "The EN3-certified ABC powder canisters delivered by ANSHUN survive heavy marine humidity environments with zero paint chipping or valve seizure. Their B2B engineering consultation is exceptional.",
      author: "Capt. Rodrigo Silva",
      role: "Maritime Fleet Auditor",
      company: "COSCO Shipping Corp."
    }
  ];

  // Simulated live telemetry runner for Homepage Virtual Showcase
  useEffect(() => {
    if (!simulationRunning) return;
    setTelemetryLogs([]);
    const logs = [
      `[SYS_INIT]: Booting plant sensor matrix at Stage 0${activeStage + 1}...`,
      `[CALIBRATE]: Re-calibrating CNC laser focal points & robot actuators.`,
      `[METRICS]: Fetching live temperature: ${factoryStations[activeStage].temperature}.`,
      `[VERIFY]: ISO 9001 standard calibration holds with 99.9% compliance.`,
      `[STENCIL]: Drawing batch code: ASHN-${99410 + activeStage * 125} stamp passed.`,
      `[TELEMETRY_DONE]: Zone efficiency verified at ${factoryStations[activeStage].efficiency}.`
    ];

    let currentLog = 0;
    const timer = setInterval(() => {
      if (currentLog < logs.length) {
        setTelemetryLogs(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(timer);
        setSimulationRunning(false);
      }
    }, 500);

    return () => clearInterval(timer);
  }, [simulationRunning, activeStage]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        volume: '100-500 Units',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="w-full relative bg-[#111111]">
      
      {/* 1. HERO SECTION WITH SPLIT CARD PANELS */}
      <div className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black/95">
        {/* Decorative elements conforming to modern brand vibe */}
        <div className="absolute inset-0 red-light-leak opacity-80 pointer-events-none" />
        <div className="absolute inset-0 industrial-grid opacity-30 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#2e2e2e] bg-primary-container/10 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-container"></span>
              </span>
              <Flame className="w-4 h-4 text-primary-container" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-primary-container font-black">
                FORTUNE 500 COMPLIANT INDUSTRIAL MANUFACTURING
              </span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-none text-white uppercase">
              HEAVY-GEAR<br />
              <span className="text-primary-container text-glow-red">FIRE PROTECTION.</span>
            </h1>
            
            <p className="font-sans text-sm sm:text-base text-on-surface-variant max-w-xl leading-relaxed font-light">
              We design, cast, and automate certified firefighting infrastructure for heavy industries, marine complexes, and high-stakes chemical logistics. Built to withstand extreme pressures and audited under rigid TÜV SÜD European requirements.
            </p>

            {/* B2B Trust Badge Right in Hero */}
            <div className="flex items-center gap-2 py-1 border-y border-[#222] max-w-lg">
              <span className="font-mono text-[10px] text-primary-container font-black tracking-widest">[B2B TRUST GATE]</span>
              <span className="font-sans text-[11px] text-[#aaa]">Trusted by over <strong className="text-white font-heavy">450+ global hazardous complexes</strong> across 5 continents.</span>
            </div>
            
            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={onOpenQuote}
                className="bg-primary-container hover:bg-[#b01319] active:bg-red-800 text-white font-mono text-xs uppercase tracking-widest px-8 py-4.5 flex items-center justify-center gap-2 transition-all transform active:scale-95 text-center font-black rounded-none cursor-pointer hover:shadow-lg hover:shadow-red-950/20 text-glow-red duration-200"
                style={{ borderRadius: '0px' }}
              >
                <span>CALCULATE HAZARD QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => onNavigate('products')}
                className="border border-[#2e2e2e] hover:border-primary-container hover:bg-primary-container/10 text-on-surface hover:text-white font-mono text-xs uppercase tracking-widest px-8 py-4.5 transition-all text-center rounded-none cursor-pointer duration-200 bg-black/40"
                style={{ borderRadius: '0px' }}
              >
                EXPLORE RAW BLUEPRINTS
              </button>
            </div>

            {/* Certifications visible above the fold as requested in checklist */}
            <div className="pt-4 space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#666] block font-bold">
                RECOGNIZED INDEPENDENT COMPLIANCE SCHEMAS Above the Fold:
              </span>
              <div className="flex flex-wrap gap-3">
                <span className="font-mono text-[10px] bg-[#1a1515] border border-primary-container/30 text-primary-container px-3 py-1 font-bold">
                  ✓ TÜV SÜD EN3-7
                </span>
                <span className="font-mono text-[10px] bg-[#1a1c15] border border-emerald-500/30 text-emerald-400 px-3 py-1 font-bold">
                  ✓ CE PED 2014/68/EU
                </span>
                <span className="font-mono text-[10px] bg-[#1c1a15] border border-yellow-500/30 text-secondary-container px-3 py-1 font-bold">
                  ✓ ISO 9001:2015 REGISTERED
                </span>
                <span className="font-mono text-[10px] bg-[#141414] border border-[#333] text-[#888] px-3 py-1 font-bold">
                  ✓ UL 154 COMPLIANT
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right Media Panel */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Visual Accent Backing Box */}
            <div className="absolute inset-0 bg-primary-container/5 outline outline-[#1d1d1d] scale-95 select-none rounded-none" />
            
            {/* Real asset hotlinked from prompt */}
            <div 
              className="relative border-4 border-[#252525] bg-[#151515] p-2 overflow-hidden hover:border-primary-container transition-all duration-500 shadow-2xl skew-y-1 hover:skew-y-0 w-full"
              style={{ borderRadius: '0px' }}
            >
              <div className="absolute top-4 left-4 bg-primary-container text-white font-mono text-[9px] px-2 py-1 uppercase tracking-widest font-black z-20">
                ACTIVE UNIT TEST SHOT
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA460sbeZ8aIRDxwlYg2rE9YtLud-vTfJrlHivGkPqzhOv4TB77ZrmnrLGfPGvXKJFjftp1yoQv-8KhxlrcXh4L75E9gMBeLziPwzsyd13nWM1aHNTNbmSCQyQWXphebfoo-1JSxOYW1TumUmE8N4-NBjzpkn3tnAz1eww9qlQe5oICACvN0Y3NGu690UMP0DjsyxAgDmytJKY9h0kPbqVfr_FTrOzbkdfYRIo1an6KII2JaESW7gOQbtldRdsqW2NL4qG_3ljH8XI9"
                alt="ANSHUN Class Extinguisher Module against industrial black background"
                className="w-full h-[360px] md:h-[420px] object-cover filter brightness-[0.9] hover:brightness-[1.0] transition-colors"
                referrerPolicy="no-referrer"
              />
              <div className="bg-[#1c1c1c] p-4 text-left border-t border-[#252525]">
                <p className="font-mono text-xs text-primary-container font-black tracking-widest">
                  MODEL: CO2-CARBON-X
                </p>
                <p className="font-sans text-[10px] text-[#aaa] uppercase mt-1">
                  Seamless Cr-Mo steel high tension canister with cryogenic discharge protection
                </p>
              </div>
            </div>
            
            {/* Blueprint corner tags */}
            <span className="absolute -top-3 -right-3 font-mono text-[9px] text-[#444444] select-none">[SECURE_GRID_P1]</span>
            <span className="absolute -bottom-3 -left-3 font-mono text-[9px] text-[#444444] select-none">[CO2_DISCHARGE_REF_99]</span>
          </div>

        </div>
      </div>

      {/* 1.5 FORTUNE 500 CLIENT LOGOS SLIDER (Trust Building) */}
      <div className="border-y border-[#222] bg-[#0c0c0c] py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16 position relative z-10 text-center space-y-6">
          <span className="font-mono text-[10px] text-[#666] tracking-[0.3em] uppercase block font-black">
            B2B SYSTEMS DEPLOYED ACROSS THE INDUSTRIAL SECTOR
          </span>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center">
            {corporateClients.map((client, idx) => (
              <div 
                key={idx} 
                className="p-5 border border-[#1c1c1c] bg-[#111111]/80 hover:border-primary-container/40 transition-colors rounded-none group text-left space-y-1.5"
              >
                <div className="flex justify-between items-center">
                  <span className="font-display text-white text-xs font-black tracking-wider group-hover:text-primary-container transition-colors uppercase">
                    {client.name}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-container/70" />
                </div>
                <p className="font-sans text-[9px] text-[#666] leading-tight select-none">
                  {client.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. CORE COMPANY STRENGTHS GRID */}
      <div className="py-24 bg-[#0a0a0a] border-b border-[#202020] relative">
        <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-black">
              COMPREHENSIVE SYSTEMS
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black tracking-tighter text-white uppercase">
              BUILT FOR ABSOLUTE SAFETY
            </h2>
            <div className="w-16 h-1 bg-primary-container mx-auto" />
            <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Every phase of ANSHUN engineering delivers the rigorous compliance, material provenance, and hardware integrity demanded by global infrastructure agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strengths.map((item, index) => (
              <div 
                key={index}
                className="bg-[#121212] border border-[#222222] hover:border-primary-container p-8 transition-all duration-300 hover:-translate-y-1 relative group"
                style={{ borderRadius: '0px' }}
              >
                <div className="absolute top-0 left-0 w-1.5 h-0 bg-primary-container group-hover:h-full transition-all duration-300" />
                <div className="mb-6 p-3 bg-primary-container/5 border border-primary-container/10 inline-block">
                  {item.icon}
                </div>
                <h3 className="font-display text-base font-bold text-white uppercase mb-3 text-glow-red group-hover:text-primary-container transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-[#aaa] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2.5 INTERACTIVE HOME GALLERY & LIVE TELEMETRY SIMULATOR */}
      <div className="py-24 bg-black relative border-b border-[#222]">
        <div className="absolute inset-0 md:bg-opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          
          <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-black">
              VIRTUAL SHOWCASE
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              INTERACTIVE MANUFACTURING CELLS
            </h2>
            <div className="w-16 h-1 bg-primary-container mx-auto" />
            <p className="font-sans text-xs sm:text-sm text-[#aaa] leading-relaxed">
              Explore our heavy-duty manufacturing phases. Click any stage card below to switch the monitoring console simulation and observe certified sensor telemetry metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Stages list inside home */}
            <div className="lg:col-span-4 space-y-3">
              {factoryStations.map((station, i) => (
                <button
                  key={station.id}
                  onClick={() => {
                    setActiveStage(i);
                    setSimulationRunning(false);
                    setTelemetryLogs([]);
                  }}
                  className={`w-full text-left p-5 border transition-all duration-200 flex items-center justify-between group ${
                    activeStage === i 
                      ? 'border-primary-container bg-primary-container/5' 
                      : 'border-[#222] bg-[#0d0d0d] hover:bg-[#121212]'
                  }`}
                  style={{ borderRadius: '0px' }}
                >
                  <div className="space-y-1">
                    <span className="font-mono text-[8px] uppercase tracking-wider text-[#666] block">
                      ASSEMBLY LINE STAGE 0{i + 1}
                    </span>
                    <h4 className="font-display text-sm font-black text-white uppercase group-hover:text-primary-container transition-colors">
                      {station.name}
                    </h4>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-primary-container transition-transform ${activeStage === i ? 'translate-x-1' : 'text-neutral-600'}`} />
                </button>
              ))}

              <div className="bg-[#0f0f0f] border border-[#222] p-5 text-left space-y-3">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#888] font-black block">
                  CELL FACT SHEET
                </span>
                <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-[#aaa]">
                  <div>
                    <span className="text-neutral-600 block uppercase">ROBOT COUNT</span>
                    <span className="text-white font-bold">{factoryStations[activeStage].robotCount} Axis arms</span>
                  </div>
                  <div>
                    <span className="text-neutral-600 block uppercase">TEMPERATURE</span>
                    <span className="text-[#ffc400] font-bold">{factoryStations[activeStage].temperature.split(' ')[0]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Telemetry display inside home */}
            <div className="lg:col-span-8 bg-[#0a0a0a] border border-[#2e2e2e] p-6 flex flex-col justify-between relative overflow-hidden text-left">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-[#222]" />
              {simulationRunning && <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-container laser-line animate-pulse" />}

              <div className="space-y-6">
                
                {/* Header */}
                <div className="border-b border-[#202020] pb-4 flex justify-between items-center">
                  <div>
                    <span className="font-mono text-[9px] uppercase text-primary-container tracking-widest font-black block">
                      ANSHUN SIMULATION LAB
                    </span>
                    <h3 className="font-display text-base font-black text-white uppercase mt-0.5">
                      {factoryStations[activeStage].title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-green-400 bg-green-500/10 border border-green-500/20 px-2.5 py-0.5">
                    ● ACTIVE STREAM
                  </span>
                </div>

                {/* Substantive Description */}
                <div>
                  <h4 className="font-mono text-[9px] uppercase text-[#666] mb-1">STATION PROCESS SUMMARY</h4>
                  <p className="font-sans text-xs text-[#aaa] leading-relaxed">
                    {factoryStations[activeStage].fullDetail}
                  </p>
                </div>

                {/* Real-time sensory terminal screen */}
                <div className="bg-black border border-[#222] p-4 rounded-none font-mono text-[11px] h-[160px] overflow-y-auto space-y-1">
                  <div className="flex justify-between border-b border-[#111] pb-1.5 mb-2.5">
                    <span className="text-primary-container font-black uppercase text-[9px]">DIAGNOSTIC TELEMETRY LOG</span>
                    <span className="text-[#444] text-[8px]">PRESS "DIAGNOSE COMPLIANCE"</span>
                  </div>

                  {telemetryLogs.length === 0 && !simulationRunning && (
                    <p className="text-[#444] italic">CONSOLE IDLE. Ready for ISO batch qualification check...</p>
                  )}

                  {telemetryLogs.map((log, lIdx) => (
                    <div 
                      key={lIdx} 
                      className={`text-[10px] leading-relaxed ${
                        log.includes('[SYS_INIT]') ? 'text-primary-container font-bold' :
                        log.includes('[TELEMETRY_DONE]') ? 'text-green-400 font-bold' : 'text-[#888]'
                      }`}
                    >
                      {log}
                    </div>
                  ))}

                  {simulationRunning && telemetryLogs.length === 0 && (
                    <p className="text-primary-container animate-pulse">BOOTING TRANSDUCER CONNECTORS...</p>
                  )}
                </div>

              </div>

              {/* Bottom buttons */}
              <div className="mt-6 pt-4 border-t border-[#202020] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <span className="font-sans text-[10px] text-neutral-500 max-w-sm leading-normal">
                  Our robotic cells output full diagnostic code receipts with mill certificate numbers during actual fabrication runs.
                </span>

                <button
                  onClick={() => setSimulationRunning(true)}
                  disabled={simulationRunning}
                  className="bg-[#111111] hover:bg-primary-container hover:text-white border border-[#2a2a2a] hover:border-primary-container text-on-surface font-mono text-[11px] uppercase tracking-widest py-3 px-5 transition-colors cursor-pointer self-stretch sm:self-auto text-center font-bold font-mono duration-300"
                  style={{ borderRadius: '0px' }}
                >
                  {simulationRunning ? 'RUNNING BATCH QA...' : 'DIAGNOSE COMPLIANCE'}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 3. SUBSTANTIVE FACTORY OVERVIEW BANNER */}
      <div className="relative py-28 bg-black overflow-hidden border-b border-[#202020]">
        <div className="absolute inset-0 red-light-leak opacity-40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-5 relative">
            <div 
              className="border-4 border-[#252525] bg-[#121212] p-2 shrink-0 hover:border-primary-container transition-colors duration-500"
              style={{ borderRadius: '0px' }}
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoPBEwvBmX8aNgOrgSfZmUvaBbyB8XtxXBZeqhasHavYDQwpODW_aSdbiavZJs7ylZa_HC9k3LfuAMKmeIZAqiORy3OQB_Se3UBvMibajdl4cCb_CxTsa4oy7QoEgYGR2pkB-ytcl5H39k9NQmYc70_A22s45J6XL4SAQKBNubYvodGtNK_hrZekyGwY-1Q9Q_wrx6sv90FvOPzDHvanJch-LIhnO_lIx9IX2XvRl-JLATGt8XzdlMoGteahQ4b1qmsOKEjBFRduD-"
                alt="Hydraulic high-tension steel assembly line at industrial facility with orange robot weld arm glow"
                className="w-full h-[280px] object-cover filter saturate-100 brightness-95"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating corner indicator */}
            <div className="absolute -bottom-4 -right-4 bg-primary-container py-2 px-3 font-mono text-[9px] uppercase tracking-wider text-white">
              ROBOT CELL #3 WELD_MAG
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-bold">
              SUPERIOR INFRASTRUCTURE
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              COMMITTED TO INTEGRITY.<br />TRUSTED GLOBALLY.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              ANSHUN's manufacturing hub encompasses extensive high-tech production bays engineered for premium firefighting canisters. With dozens of robot welding nodes and full batch tracking frameworks, we build compliance directly into our assembly flow.
            </p>
            <div>
              <button
                onClick={() => onNavigate('factory')}
                className="bg-primary-container hover:bg-primary-container/90 active:bg-[#900] text-white border border-primary-container hover:border-[#900] font-mono text-xs uppercase tracking-widest px-8 py-4 inline-flex items-center gap-3 transition-colors cursor-pointer"
                style={{ borderRadius: '0px' }}
              >
                <span>VISIT HEAVY MACHINERY TOUR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 3.5 EXPORT COUNTRIES & INTERACTIVE FLOW REPORT (Trust / Global Reach) */}
      <div className="py-24 bg-[#0a0a0a] border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-left space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left explanation */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 border border-[#333] px-3 py-1 font-mono text-[9px] text-primary-container uppercase tracking-widest font-black">
                <Globe2 className="w-3.5 h-3.5 text-primary-container" />
                <span>EXPORT REACH LEDGER</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                APPROVED FOR GLOBAL DEPLOYMENT
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#aaa] leading-relaxed">
                ANSHUN operates fully accredited export lines delivering high-precision physical canisters and total-flooding skid bases across major standard jurisdictions. Every shipment holds customs certification.
              </p>

              {/* Sizing CTA explicitly placed below reach ledger */}
              <div className="bg-[#111] p-4 border border-[#222] space-y-3">
                <h4 className="font-mono text-[10px] text-primary-container font-black uppercase tracking-wider">
                  DO YOU REQUIRE CO2 SIZING SPECIFICATIONS?
                </h4>
                <p className="font-sans text-[11px] text-[#888]">
                  Run your hazardous compartment dimensions in our computerized engineering calculator immediately.
                </p>
                <button
                  onClick={onOpenQuote}
                  className="bg-primary-container hover:bg-[#a11116] text-white font-mono text-[10px] uppercase tracking-widest px-4 py-2 flex items-center gap-1 cursor-pointer font-bold"
                  style={{ borderRadius: '0px' }}
                >
                  <span>CALCULATOR PORTAL</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Interactive list panel */}
            <div className="lg:col-span-7 col-span-1 border border-[#222] bg-[#0d0d0d] p-8 space-y-6">
              <h3 className="font-mono text-[10px] text-[#ffc400] font-black uppercase tracking-widest">
                VERIFIED CONTINENTAL SHIPMENT DEPLOYMENTS
              </h3>

              <div className="space-y-4">
                {exportHubs.map((hub, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white font-black">{hub.region}</span>
                      <span className="text-[#aaa] font-bold">{hub.shipments}</span>
                    </div>
                    
                    {/* Flow progress track */}
                    <div className="h-2 w-full bg-[#151515] overflow-hidden" style={{ borderRadius: '0px' }}>
                      <div 
                        className={`h-full ${hub.color} transition-all duration-1000`} 
                        style={{ width: `${100 - idx * 15}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-sans text-neutral-500">
                      <span>{hub.cert}</span>
                      <span>Verified Transit Trace</span>
                    </div>
                  </div>
                ))}
              </div>
              
            </div>

          </div>

        </div>
      </div>

      {/* 4. KEY PRODUCTS SHOWCASE */}
      <div className="py-24 bg-[#050505] border-b border-[#202020]">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div className="text-left space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-black">
                SYSTEMS & SAFETY EQUIPMENT
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-black tracking-tighter text-white uppercase">
                ENGINEERED PROTECTION CATALOG
              </h2>
            </div>
            
            <button
              onClick={() => onNavigate('products')}
              className="font-mono text-xs text-primary-container hover:text-white uppercase tracking-widest border-b border-primary-container hover:border-white pb-1 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>VIEW COMPARE DIRECTORY</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productsList.slice(0, 3).map((item) => (
              <div 
                key={item.id}
                className="bg-[#111] border border-[#222222] hover:border-primary-container transition-all flex flex-col group relative overflow-hidden"
                style={{ borderRadius: '0px' }}
              >
                {/* Certification tag */}
                <div className="absolute top-4 left-4 bg-black/75 border border-[#222222] text-primary-container font-mono text-[8px] uppercase px-2.5 py-1 tracking-widest z-10 font-bold">
                  {item.certification}
                </div>

                <div className="relative overflow-hidden aspect-4/3 bg-black">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover filter brightness-[0.8] hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between text-left space-y-4 relative bg-[#0e0e0e]">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-primary-container transition-colors uppercase">
                      {item.name}
                    </h3>
                    <p className="font-mono text-[10px] text-primary-container tracking-wider uppercase font-extrabold">
                      MODEL: {item.model}
                    </p>
                    <p className="font-sans text-[11px] text-[#aaa] lines-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1e1e1e] flex items-center justify-between">
                    <span className="font-mono text-[10px] text-neutral-500 uppercase">
                      CERT: {item.specs.regulatoryApproval.split(',')[0]}
                    </span>
                    <button
                      onClick={() => onSelectProduct(item)}
                      className="bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white font-mono text-[10px] uppercase tracking-widest px-4 py-2 transition-all border border-primary-container cursor-pointer"
                      style={{ borderRadius: '0px' }}
                    >
                      B2B SPEC SHEET
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4.5 PROGRESSIVE INTERACTIVE HISTORICAL TIMELINE */}
      <div className="py-24 bg-[#0a0a0a] border-b border-[#222] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-left">
          
          <div className="text-center space-y-4 mb-20 max-w-2xl mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-black">
              DEVELOPMENT VANGUARD
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white uppercase">
              METALLURGY EVOLUTION TIMELINE
            </h2>
            <div className="w-16 h-1 bg-primary-container mx-auto" />
            <p className="font-sans text-xs sm:text-sm text-[#aaa] leading-relaxed">
              We did not become a global infrastructure safety manufacturer overnight. Trace the core metallurgical milestones defining our Fortune 500 competence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {/* Timeline connector visual bar */}
            <div className="hidden md:block absolute top-[28px] left-[15px] right-[15px] h-[1px] bg-neutral-800 z-0" />

            {timelineEvents.map((ev, idx) => (
              <div key={idx} className="bg-[#0f0f0f] border border-[#1e1e1e] p-6 relative z-10 space-y-3 hover:border-primary-container/50 transition-colors">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-base md:text-lg text-primary-container font-black tracking-tighter text-glow-red block bg-black border border-[#222] px-2.5 py-0.5" style={{ borderRadius: '0px' }}>
                    {ev.year}
                  </span>
                  <div className="w-3 h-3 rounded-full bg-[#111] border border-primary-container flex items-center justify-center">
                    <div className="w-1 h-1 bg-[#ffc400] rounded-full" />
                  </div>
                </div>

                <h3 className="font-display text-xs font-bold text-white uppercase tracking-tight line-clamp-1">
                  {ev.title}
                </h3>
                <p className="font-sans text-[11px] text-[#888] leading-relaxed">
                  {ev.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* 5. LIVE STATISTICS PANEL */}
      <div className="bg-black py-20 border-b border-[#202020] relative">
        <div className="absolute inset-0 industrial-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
          {statistics.map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <span className="block font-display text-4xl sm:text-5xl font-black text-primary-container text-glow-red">
                {stat.value}
              </span>
              <span className="block font-mono text-[10px] sm:text-[11px] tracking-widest text-neutral-400 uppercase font-bold max-w-xs mx-auto">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5.5 CORPORATE B2B TESTIMONIALS (Trust Building) */}
      <div className="py-24 bg-[#0a0a0a] border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-left">
          
          <div className="text-center space-y-4 mb-20 max-w-2xl mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-black">
              SECURE ADVOCATES
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white uppercase">
              GLOBAL CLIENT ENDORSEMENTS
            </h2>
            <div className="w-16 h-1 bg-primary-container mx-auto" />
            <p className="font-sans text-xs sm:text-sm text-[#aaa] leading-relaxed">
              Read verified corporate feedback regarding our metallurgy consistency, shipping lead-times, and on-site regulatory standard calibrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div 
                key={index} 
                className="bg-[#0f0f0f] border border-[#222] p-8 relative flex flex-col justify-between flex-grow rounded-none"
              >
                {/* Quotation mark decoration */}
                <span className="absolute top-6 right-8 text-neutral-800 font-display text-6xl font-black select-none pointer-events-none leading-none">
                  ”
                </span>

                <div className="space-y-4">
                  <p className="font-sans text-xs leading-relaxed text-[#b5abab] italic font-light">
                    "{test.quote}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#1a1a1a] flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container border border-primary-container/20 font-mono text-xs font-black">
                    {test.author.charAt(0)}
                  </div>
                  <div>
                    <span className="block font-display text-xs font-bold text-white uppercase tracking-tight">{test.author}</span>
                    <span className="block font-mono text-[9px] text-[#888] uppercase font-black">
                      {test.role} • <strong className="text-primary-container">{test.company}</strong>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* 6. WHY CHOOSE ANSHUN ADVANTAGE */}
      <div className="py-24 bg-[#050505] border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center space-y-4 mb-20 max-w-2xl mx-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-container block font-black">
              BENCHMARK EXCELLENCE
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black tracking-tighter text-white uppercase">
              THE ANSHUN SPECIALTY ADVANTAGE
            </h2>
            <div className="w-16 h-1 bg-primary-container mx-auto" />
            <p className="font-sans text-xs sm:text-sm text-[#aaa] leading-relaxed">
              We operate optimized CNC fabrication pipelines, securing raw batch processing capability to lower lead times while maintaining strict verification matrices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-neutral-400">
            { strengths.slice(0, 6).map((adv, idx) => (
              <div 
                key={idx}
                className="bg-[#0c0c0c] border border-[#1e1e1e] p-8 text-left space-y-3 hover:border-primary-container transition-colors relative"
              >
                <div className="w-8 h-8 bg-primary-container/10 flex items-center justify-center text-primary-container mb-2 border border-primary-container/10">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="font-display text-base font-bold text-white uppercase tracking-tight">
                  {adv.title}
                </h3>
                <p className="font-sans text-xs text-[#aaa] leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6.5 HIGH-CONVERSION B2B CONTACT FORM OPTIMIZATION (Conversion Optimization) */}
      <div className="py-24 bg-[#0a0a0a] border-b border-[#222] relative">
        <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#ffc400] font-black block">
              SECURED TRANSMISSION PIPELINE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter leading-none">
              SECURE B2B CONTRACT SCHEDULING
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#aaa] leading-relaxed">
              Complete the metallurgical query sheet on the right side. All inquiries are securely matched in our B2B queue and responded to by certified safety planners within 2 Business Hours.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#1c1c1c]">
              <div className="flex gap-4 items-center">
                <div className="p-2 border border-[#333] bg-[#111] text-primary-container">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display text-xs font-bold text-white uppercase block">NDA PROTECTED INTELLECTUAL DRAWINGS</span>
                  <p className="font-sans text-[11px] text-[#666]">All raw CAD models and bulk spec worksheets remain secure under legal shielding standard rules.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Input Card */}
          <div className="lg:col-span-6 bg-[#0e0e0e] border border-[#2e2e2e] p-8 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#ffc400]" />
            
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <h3 className="font-mono text-xs uppercase text-primary-container font-black tracking-widest border-b border-[#222] pb-3 mb-2 flex justify-between items-center">
                <span>INQUIRY FORM</span>
                <span className="text-[10px] text-neutral-600 font-bold">[2H RESPONSE]</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] text-[#666] uppercase mb-1">Your Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="e.g. Planner Chang" 
                    className="w-full bg-[#151515] p-3 text-xs border border-[#222] text-white outline-none focus:border-primary-container"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-[#666] uppercase mb-1">Corporate Company *</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.company}
                    onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                    placeholder="e.g. Hyundai Heavy Ulsan" 
                    className="w-full bg-[#151515] p-3 text-xs border border-[#222] text-white outline-none focus:border-primary-container"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] text-[#666] uppercase mb-1">B2B E-mail address *</label>
                  <input 
                    type="email" 
                    required 
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="e.g. safety@hyundai.co.kr" 
                    className="w-full bg-[#151515] p-3 text-xs border border-[#222] text-white outline-none focus:border-primary-container"
                    style={{ borderRadius: '0px' }}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-[#666] uppercase mb-1">Wholesale target volume</label>
                  <select 
                    value={contactForm.volume}
                    onChange={(e) => setContactForm({ ...contactForm, volume: e.target.value })}
                    className="w-full bg-[#151515] p-3 text-xs border border-[#222] text-white outline-none focus:border-primary-container cursor-pointer"
                    style={{ borderRadius: '0px' }}
                  >
                    <option value="Under 100 Units">Under 100 Units</option>
                    <option value="100-500 Units">100-500 Units</option>
                    <option value="500-2000 Units">500-2000 Units</option>
                    <option value="Bulk container supply">Bulk custom skids container supply</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-[#666] uppercase mb-1">Detailed Technical Specifications / Core requirements *</label>
                <textarea 
                  required 
                  rows={3}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="e.g. Seeking high gloss EN3 red polyester canisters with steel wall depth of 2.15mm and TUV compliance certificates." 
                  className="w-full bg-[#151515] p-3 text-xs border border-[#222] text-white outline-none focus:border-primary-container resize-none"
                  style={{ borderRadius: '0px' }}
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-primary-container hover:bg-[#b01319] text-white font-mono text-xs uppercase tracking-widest py-3.5 font-bold transition-all text-center rounded-none cursor-pointer flex items-center justify-center gap-2 duration-300 shadow-xl"
                style={{ borderRadius: '0px' }}
              >
                {contactSubmitted ? 'PROCESSING Secure Log...' : 'SUBMIT SECURE RAW QUERY'}
                <Send className="w-3.5 h-3.5" />
              </button>

              {contactSubmitted && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] text-center font-bold tracking-wider">
                  ✔ SECURE LOCK SECURED. CODE #ASHN-{Math.floor(1000 + Math.random() * 9000).toString()} PERSISTED.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>

      {/* 7. FLOATING WHATSAPP & CALLBACK TRIGGERS (Conversion optimization / checklist #10) */}
      <div className="fixed bottom-6 left-6 z-50">
        <div className="relative">
          
          {whatsappOpen && (
            <div className="absolute bottom-16 left-0 w-72 bg-[#0e0e0e] border border-[#2e2e2e] p-5 shadow-2xl animate-fadeIn text-left">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#ffc400]" />
              
              <div className="space-y-3">
                <div className="flex gap-2 items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffc400] font-black">24H HELPDESK STREAM</span>
                </div>
                <h4 className="font-display text-sm font-black text-white uppercase tracking-tight">ANSHUN WhatsApp Hotline</h4>
                <p className="font-sans text-[11px] text-[#aaa] leading-relaxed">
                  Connect instantaneously with our senior engineering consultant representative inside Zhejiang Hub now.
                </p>
                
                <a 
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-mono text-[10px] uppercase tracking-widest py-2 px-4 transition-colors font-bold block text-center shadow-lg"
                  style={{ borderRadius: '0px' }}
                >
                  START WHATSAPP CHAT
                </a>
              </div>
            </div>
          )}

          <button
            onClick={() => setWhatsappOpen(!whatsappOpen)}
            className="w-12 h-12 bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-transform active:scale-95 shadow-xl hover:shadow-emerald-900/30 cursor-pointer"
            style={{ borderRadius: '0px' }}
            title="Chat in WhatsApp with Safety consultants"
          >
            <MessageSquare className="w-5 h-5" />
          </button>
        </div>
      </div>

    </div>
  );
}
