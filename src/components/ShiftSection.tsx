import React, { useState, useEffect } from "react";
import { Settings, Database, Server, GitBranch, Cpu, ArrowRight } from "lucide-react";

export default function ShiftSection() {
  const [activePhase, setActivePhase] = useState<number>(0);

  // Automatically cycle through phases 0, 1, 2 every 4.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePhase((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="shift"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-slate-900/40 border-b border-slate-900 select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Headings */}
        <div className="text-left space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-900/20 text-cyan-400 border border-cyan-800/40 rounded-full text-xs font-mono tracking-wider">
            <GitBranch className="w-4 h-4" />
            The Paradigm Shift
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What Does the Architect Actually Own — the Model or the System?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            You own the system around the model, not the model itself.
          </p>
          <p className="text-slate-300 text-base md:text-lg font-sans leading-relaxed">
            Data scientists choose and train the model. <strong className="text-white font-semibold">You design everything around it</strong> — the routing, the caching, the scaling, the prompt guardrails, the semantic caches, the logging and fallback rules.
          </p>
        </div>

        {/* System boundary display container */}
        <div className="relative w-full min-h-[460px] border border-slate-800 rounded-3xl overflow-hidden bg-slate-950/90 flex flex-col justify-between p-6 md:p-8">
          
          {/* Timeline Phase Selector Badge Bar */}
          <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-900 mb-8 max-w-2xl mx-auto w-full z-20">
            <button
              onClick={() => setActivePhase(0)}
              className={`py-2 px-3 rounded-lg font-mono text-[12px] sm:text-[12px] font-bold uppercase transition-all cursor-pointer text-center ${
                activePhase === 0
                  ? "bg-slate-800 text-slate-100 border border-slate-700 shadow-[0_0_10px_rgba(255,255,255,0.05)]"
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              01: Zone A (Model Prep)
            </button>
            <button
              onClick={() => setActivePhase(1)}
              className={`py-2 px-3 rounded-lg font-mono text-[12px] sm:text-[12px] font-bold uppercase transition-all cursor-pointer text-center ${
                activePhase === 1
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 shadow-[0_0_10px_rgba(34,211,238,0.1)]"
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              02: The Boundary
            </button>
            <button
              onClick={() => setActivePhase(2)}
              className={`py-2 px-3 rounded-lg font-mono text-[12px] sm:text-[12px] font-bold uppercase transition-all cursor-pointer text-center ${
                activePhase === 2
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 shadow-[0_0_10px_rgba(99,102,241,0.1)]"
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              03: Zone B (Serving Systems)
            </button>
          </div>

          {/* Side-by-side titles */}
          <div className="grid grid-cols-2 text-xs font-mono w-full mb-6 z-20">
            {/* Zone A Title */}
            <div className={`text-left font-bold transition-all duration-300 pr-4 ${activePhase === 0 ? "scale-[1.02] text-white" : "opacity-35 text-slate-400"}`}>
              <span className="text-slate-300 uppercase block tracking-wider text-[12px]">ZONE A [MODEL PREPARATION]</span>
              <span className="text-slate-300 text-sm">Data Scientist's Domain</span>
            </div>

            {/* Zone B Title */}
            <div className={`text-right font-bold transition-all duration-300 pl-4 ml-auto ${activePhase === 2 ? "scale-[1.02] text-cyan-200" : "opacity-35 text-slate-400"}`}>
              <span className="text-cyan-500 uppercase block tracking-wider text-[12px]">ZONE B [INTEGRATION ENGINE]</span>
              <span className="text-cyan-400 text-sm">The System Architect's Domain</span>
            </div>
          </div>

          {/* Visual Architecture Cards Map */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-grow relative z-10 pb-8">
            
            {/* Zone A: Data Science Cards (3 Columns) */}
            <div className="md:col-span-3 flex flex-col space-y-3 justify-center">
              <div
                className={`p-4 rounded-xl transition-all duration-500 border ${
                  activePhase === 0
                    ? "bg-slate-900 border-slate-600 text-white shadow-[0_0_15px_rgba(156,163,175,0.15)]"
                    : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Database className={`w-4 h-4 ${activePhase === 0 ? "text-slate-300" : "text-slate-600"}`} />
                  <span className={`text-xs font-mono font-bold uppercase tracking-wider ${activePhase === 0 ? "text-slate-200" : "text-slate-700"}`}>Dataset Curation</span>
                </div>
                <p className="text-[12px] leading-relaxed">Gathering, labeling, and fine-tuning datasets matching base tokens.</p>
              </div>

              <div
                className={`p-4 rounded-xl transition-all duration-500 border ${
                  activePhase === 0
                    ? "bg-slate-900 border-slate-600 text-white shadow-[0_0_15px_rgba(156,163,175,0.15)]"
                    : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Cpu className={`w-4 h-4 ${activePhase === 0 ? "text-slate-300" : "text-slate-600"}`} />
                  <span className={`text-xs font-mono font-bold uppercase tracking-wider ${activePhase === 0 ? "text-slate-200" : "text-slate-700"}`}>Hyperparameters & LoRA</span>
                </div>
                <p className="text-[12px] leading-relaxed">Configuring weights, quantizing dimensions, checking validation drift metrics.</p>
              </div>
            </div>

            {/* Static Weights Output Boundary Card (3 Columns) */}
            <div className="md:col-span-3 flex items-center justify-center">
              <div
                className={`p-4 rounded-xl border relative transition-all duration-500 w-full text-center ${
                  activePhase === 1
                    ? "bg-cyan-950/30 border-cyan-500/80 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.25)] scale-[1.03]"
                    : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                }`}
              >
                <div className={`absolute -top-2 left-1/2 -translate-x-1/2 px-2 font-mono text-[12px] font-bold ${
                  activePhase === 1 ? "bg-[#0b0f19] text-cyan-400" : "bg-[#05060a] text-slate-700"
                }`}>
                  THE BOUNDARY
                </div>
                <Settings className={`w-6 h-6 mx-auto mb-2 ${activePhase === 1 ? "text-cyan-400 animate-spin-slow" : "text-slate-700"}`} />
                <span className="block text-xs font-mono font-bold uppercase">Raw Model Weights</span>
                <span className={`text-[12px] font-mono block mt-1 py-0.5 px-2 rounded border transition-colors ${
                  activePhase === 1 ? "bg-slate-950 text-cyan-300 border-cyan-900/60" : "bg-slate-950/20 text-slate-800 border-slate-900/30"
                }`}>
                  {`(.safetensors / PTH)`}
                </span>
              </div>
            </div>

            {/* Zone B: Architect's System Cards (6 Columns) */}
            <div className="md:col-span-6 flex flex-col space-y-3 justify-center">
              <div className="grid grid-cols-2 gap-3">
                <div
                  className={`p-4 rounded-xl transition-all duration-500 border ${
                    activePhase === 2
                      ? "bg-slate-900 border-cyan-500 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                      : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                  }`}
                >
                  <span className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1 ${activePhase === 2 ? "text-cyan-400" : "text-slate-700"}`}>Semantic Caching</span>
                  <p className="text-[12px] leading-relaxed">Redis Cluster configurations returning queries under 4ms without spinning GPUs.</p>
                </div>

                <div
                  className={`p-4 rounded-xl transition-all duration-500 border ${
                    activePhase === 2
                      ? "bg-slate-900 border-cyan-500 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                      : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                  }`}
                >
                  <span className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1 ${activePhase === 2 ? "text-cyan-400" : "text-slate-700"}`}>Continuous Batching</span>
                  <p className="text-[12px] leading-relaxed">Aggregating multiple individual user requests into a single hardware tensor call.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className={`p-4 rounded-xl transition-all duration-500 border ${
                    activePhase === 2
                      ? "bg-slate-900 border-indigo-500 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                      : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                  }`}
                >
                  <span className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1 ${activePhase === 2 ? "text-indigo-400" : "text-slate-700"}`}>LLM Gateway Routing</span>
                  <p className="text-[12px] leading-relaxed">Monitoring model health, rate boundaries, and routing logic across active fallbacks.</p>
                </div>

                <div
                  className={`p-4 rounded-xl transition-all duration-500 border ${
                    activePhase === 2
                      ? "bg-slate-900 border-indigo-500 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                      : "bg-slate-950/20 border-slate-900/60 text-slate-600 opacity-25"
                  }`}
                >
                  <span className={`block text-xs font-mono font-bold uppercase tracking-wider mb-1 ${activePhase === 2 ? "text-indigo-400" : "text-slate-700"}`}>Guardrail Filters</span>
                  <p className="text-[12px] leading-relaxed">Intercepting prompt exploits, stripping injection keys, and keeping outputs compliant.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Footer note in frame */}
          <div className="w-full flex flex-col sm:flex-row justify-between items-center bg-slate-950/70 p-3.5 rounded-b-2xl border-t border-slate-900/70 text-[12px] font-mono text-slate-400 z-10 gap-2">
            <span className="uppercase text-slate-300 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${
                activePhase === 0 ? "bg-slate-400 animate-ping" : 
                activePhase === 1 ? "bg-cyan-400 animate-pulse" : "bg-indigo-400 animate-ping"
              }`} />
              Active Context: {
                activePhase === 0 ? "[01] Analyzing model parameter maps & tuning weights" :
                activePhase === 1 ? "[02] Converting model checkpoint parameters (.PTH files)" :
                "[03] Integrating memory limits, caching nodes, and safety filters"
              }
            </span>
            <span className="text-cyan-500 font-semibold uppercase">The Workshop centers strictly on the Architecture Domain</span>
          </div>

        </div>

      </div>
    </section>
  );
}
