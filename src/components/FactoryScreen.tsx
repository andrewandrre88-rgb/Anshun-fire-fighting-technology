/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { factoryStations } from '../utils/data';
import { FactoryStation } from '../types';
import { ShieldAlert, Play, Cpu, RefreshCw, Layers, CheckCircle2, AlertTriangle, Monitor, Activity } from 'lucide-react';

export default function FactoryScreen() {
  const [selectedStation, setSelectedStation] = useState<FactoryStation>(factoryStations[0]);
  const [isRunningSim, setIsRunningSim] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [isDoneSim, setIsDoneSim] = useState(false);

  const startSimulation = () => {
    setIsRunningSim(true);
    setIsDoneSim(false);
    setSimLogs([]);

    const steps = [
      `[SYS_INIT]: Booting diagnostic sequence for ${selectedStation.name}...`,
      `[CALIB_PASS]: Aligning CNC laser/seam sensors, current room ambient: ${selectedStation.temperature}...`,
      `[LOAD_TELEMETRY]: Interfacing ${selectedStation.robotCount} precision robotic nodes. Synced...`,
      `[PRESSURE_MONITOR]: Shield pressure feed verified. Target standard is 30 bar hydro limits...`,
      `[TELEMETRY]: Zone local efficiency at ${selectedStation.efficiency}. Peak performance established...`,
      `[QUALITY_PASS]: Run successful! Output metrics of ${selectedStation.metricValue} verified against ISO standards.`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setSimLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsRunningSim(false);
        setIsDoneSim(true);
      }
    }, 900);
  };

  return (
    <div className="relative min-h-screen bg-[#111111] pt-28 pb-20 text-on-surface">
      <div className="absolute inset-0 red-light-leak opacity-20" />
      <div className="absolute inset-0 industrial-grid opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 text-left">
        
        {/* Header Block */}
        <div className="border-b border-[#2e2e2e] pb-8 mb-12">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#888888] font-bold block mb-1">
            ANSHUN HEAVY INDUSTRY METRICS
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-black uppercase tracking-tighter">
            FACTORY TURNS & PRODUCTION BLUEPRINTS
          </h1>
          <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            Take a virtual tour of our high-tech manufacturing facility. Choose any automated production zone to review real-time sensory data, control mechanics, robot worker distribution, and execute simulated quality assurance protocols.
          </p>
        </div>

        {/* Double Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Zone Selector list */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-primary-container font-black mb-4">
              CHOOSE PRODUCTION STATION
            </h3>
            <div className="space-y-3">
              {factoryStations.map((station) => {
                const isSelected = selectedStation.id === station.id;
                return (
                  <button
                    key={station.id}
                    onClick={() => {
                      setSelectedStation(station);
                      setIsDoneSim(false);
                      setSimLogs([]);
                    }}
                    className={`w-full text-left p-6 border transition-all flex items-center justify-between ${
                      isSelected 
                        ? 'border-primary-container bg-[#1a1515]' 
                        : 'border-[#222222] bg-[#141414] hover:bg-[#1a1a1a] hover:border-[#3a3a3a]'
                    }`}
                    style={{ borderRadius: '0px' }}
                  >
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[#666] block mb-1">
                        STAGE {factoryStations.indexOf(station) + 1} ASSEMBLY LINE
                      </span>
                      <h4 className="font-display text-base font-black uppercase tracking-tight">
                        {station.name}
                      </h4>
                    </div>
                    <span className={`font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 ${
                      station.status === 'Operational' || station.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                    }`}>
                      {station.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick factory overview statistics */}
            <div className="bg-[#141414] border border-[#222222] p-6 text-left space-y-3 mt-6">
              <span className="font-mono text-[10px] text-primary-container font-black uppercase tracking-widest block">
                FACILITY METADATA
              </span>
              <div className="grid grid-cols-2 gap-4 font-mono text-[11px] text-on-surface-variant">
                <div>
                  <span className="text-[#555] block font-bold">TOTAL AREA</span>
                  <span className="text-on-surface font-extrabold text-[12px]">50,000+ SQM</span>
                </div>
                <div>
                  <span className="text-[#555] block font-bold">ACTIVE ROBOTS</span>
                  <span className="text-on-surface font-extrabold text-[12px]">42 CNC CELLS</span>
                </div>
                <div>
                  <span className="text-[#555] block font-bold">ISO COMPLIANCE</span>
                  <span className="text-on-surface font-extrabold text-[12px]">9001:2015 ACCR</span>
                </div>
                <div>
                  <span className="text-[#555] block font-bold">SYS TIME (ZHEJIANG)</span>
                  <span className="text-green-500 font-extrabold text-[12px]">LOCK OK</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Monitoring Console */}
          <div className="lg:col-span-7 bg-[#161616] border border-[#2e2e2e] p-8 relative flex flex-col justify-between overflow-hidden">
            {/* Visual Red scanning laser sweep line during simulation */}
            {isRunningSim && (
              <div className="absolute top-0 left-0 w-full h-[3px] bg-primary-container laser-line animate-pulse" />
            )}

            <div className="space-y-6">
              
              {/* Telemetry Header */}
              <div className="border-b border-[#2e2e2e] pb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#888888] font-bold block">
                    TELEMETRY FEED & CONTROLS
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-on-surface mt-1">
                    {selectedStation.title}
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 bg-[#121212] border border-[#333] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#bbb]">
                  <Activity className="w-4 h-4 text-primary-container animate-pulse" />
                  <span>LIVE TRANSMISSION</span>
                </div>
              </div>

              {/* Machinery view illustration mockup */}
              <div className="relative aspect-16/8 bg-black overflow-hidden border border-[#2e2e2e] flex items-center justify-center">
                <img 
                  src={selectedStation.image} 
                  alt={selectedStation.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-50"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay sensory panel */}
                <div className="relative z-10 w-full h-full p-6 flex flex-col justify-between font-mono text-[10px] bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex justify-between">
                    <span className="text-[#888]">WELDING CELL DETECTED: YES</span>
                    <span className="text-[#888]">TRANS_OK</span>
                  </div>
                  
                  {/* Digital readouts */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 text-left">
                    <div className="bg-black/80 border border-[#222] p-2.5">
                      <span className="text-[#555] block">SYS EFFICIENCY</span>
                      <span className="text-on-surface font-extrabold text-[12px] text-glow-red text-primary-container">{selectedStation.efficiency}</span>
                    </div>
                    <div className="bg-black/80 border border-[#222] p-2.5">
                      <span className="text-[#555] block">ROBOTS LOCK</span>
                      <span className="text-[#9fe8bb] font-extrabold text-[12px]">{selectedStation.robotCount} ACTIVE</span>
                    </div>
                    <div className="bg-black/80 border border-[#222] p-2.5">
                      <span className="text-[#555] block">THERMAL VAL</span>
                      <span className="text-on-surface font-extrabold text-[11px] truncate whitespace-nowrap block" title={selectedStation.temperature}>{selectedStation.temperature}</span>
                    </div>
                    <div className="bg-black/80 border border-[#222] p-2.5">
                      <span className="text-[#555] block">{selectedStation.metricLabel}</span>
                      <span className="text-secondary-container font-extrabold text-glow-yellow text-[12px]">{selectedStation.metricValue}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed narrative */}
              <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                {selectedStation.fullDetail}
              </p>

              {/* Interactive Simulator Output Panel */}
              <div className="bg-black border border-[#222222] p-4 text-left font-mono text-[11px]">
                <div className="flex justify-between items-center border-b border-[#222222] pb-2 mb-3">
                  <span className="text-primary-container font-black uppercase tracking-wider text-[10px]">
                    DIAGNOSTICS LOG WINDOW (B2B ASSURANCE)
                  </span>
                  <span className="text-[#555] text-[9px] uppercase tracking-wider">
                    {simLogs.length > 0 ? `${simLogs.length} LOGS RETRIEVED` : 'IDLE'}
                  </span>
                </div>

                <div className="space-y-1.5 h-[140px] overflow-y-auto font-mono text-[10px] leading-relaxed">
                  {simLogs.length === 0 && !isRunningSim && (
                    <span className="text-[#444] italic">DIAGNOSTIC IDLE. CLICK "START REAL-TIME DIALOG CHECK" TO COMMENCE QUALITY AUDIT.</span>
                  )}
                  {isRunningSim && simLogs.length === 0 && (
                    <span className="text-primary-container animate-pulse">ESTABLISHING CRYPTOGRAPHIC SHELL FOR TELEMETRIC PROBING...</span>
                  )}
                  {simLogs.map((log, index) => (
                    <div 
                      key={index} 
                      className={`font-mono text-[10px] ${
                        log.includes('[SYS_INIT]') ? 'text-primary-container font-black' :
                        log.includes('[QUALITY_PASS]') ? 'text-green-400 font-extrabold' : 'text-[#888]'
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulated Action Drawer */}
            <div className="mt-8 pt-4 border-t border-[#2e2e2e] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-sans text-[11px] text-on-surface-variant leading-normal">
                Executing diagnostics generates mock-free trace lines directly matching our certified plant telemetry guidelines.
              </span>
              
              <button
                type="button"
                disabled={isRunningSim}
                onClick={startSimulation}
                className="bg-primary-container hover:bg-primary-container/95 disabled:bg-[#444] text-white font-mono text-xs uppercase tracking-widest px-6 py-3 font-bold transition-all shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                style={{ borderRadius: '0px' }}
              >
                <RefreshCw className={`w-4 h-4 ${isRunningSim ? 'animate-spin' : ''}`} />
                <span>{isRunningSim ? 'PROBING TELEMETRY...' : 'START DIAGNOSTIC RUN'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
