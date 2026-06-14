import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Cpu, Database, Network, ShieldCheck, Zap, AlertTriangle } from "lucide-react";

export default function HeroSection() {
  const [designMode, setDesignMode] = useState<boolean>(false);

  // Switch designMode automatically every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDesignMode((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Stats depending on toggle mode
  const costValue = designMode ? "$1,450" : "$42,800";
  const latencyValue = designMode ? "140ms" : "2,450ms";
  const accuracyValue = designMode ? "98.4% (Guarded)" : "88.1% (Raw)";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 md:px-12 lg:px-24 xl:pl-36 overflow-hidden pt-24 pb-16 border-b border-slate-900"
    >
      {/* Decorative architectural background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141923_1px,transparent_1px),linear-gradient(to_bottom,#141923_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30 z-0" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-7xl relative z-10">
        
        {/* Left Side: Brand Text & Copy */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[12px] font-mono font-medium text-cyan-400 tracking-widest uppercase">
              Now Enrolling for Autumn 2026
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Should You Reach for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">
              GenAI by Default?
            </span>
          </h1>

          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            No. Not every problem needs an LLM — and the best architects know it.
          </p>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl font-sans leading-relaxed">
            The fastest way to blow a budget today is to wrap every problem in a large language model.
            The best architects don't do that. They look at scale, cost, and latency — and they choose:
            classic ML, GenAI, or a hybrid of both. Then they design the system that actually serves it
            to millions of customers safely.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              onClick={() => {
                const el = document.getElementById("teardowns");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 text-center cursor-pointer"
            >
              Explore Live Teardowns
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("build");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-lg transition-all text-center cursor-pointer font-medium"
            >
              Review Challenges
            </button>
          </div>
        </div>

        {/* Right Side: Interactive System Simulation */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full bg-[#0d1321] border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute top-3 right-4 flex items-center gap-1.5 text-[12px] font-mono text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>LIVE SYSTEM LOGS</span>
            </div>

            <h3 className="text-xs font-mono text-slate-300 font-bold tracking-widest uppercase mb-4">
              Query Inference Routing Simulator
            </h3>

            {/* Automatically Switching Status Indicator Bar */}
            <div className="w-full bg-slate-950/80 rounded-xl p-3 border border-slate-900 flex items-center justify-between mb-6">
              <span className="text-[12px] font-mono text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                Auto-Routing Live:
              </span>
              <div className="flex items-center gap-1.5">
                <span className={`text-[12px] font-mono px-2 py-1 rounded uppercase font-bold transition-all duration-300 ${
                  !designMode ? "bg-rose-500/10 text-rose-400 border border-rose-500/20 shadow-[0_0_8px_rgba(239,68,68,0.1)]" : "text-slate-600 border border-transparent"
                }`}>
                  Raw GenAI Only
                </span>
                <span className="text-slate-700 font-mono text-xs">→</span>
                <span className={`text-[12px] font-mono px-2 py-1 rounded uppercase font-bold transition-all duration-300 ${
                  designMode ? "bg-cyan-500/10 text-cyan-400 border border-cyan-400/20 shadow-[0_0_8px_rgba(34,211,238,0.1)]" : "text-slate-600 border border-transparent"
                }`}>
                  Designed System
                </span>
              </div>
            </div>

            {/* Simulated Live Architecture Diagram */}
            <div className="relative h-48 bg-slate-950 rounded-xl border border-slate-900 p-4 mb-6 flex items-center justify-between overflow-hidden">
              {/* User Request Node */}
              <div className="flex flex-col items-center z-10">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300">
                  <Network className="w-5 h-5" />
                </div>
                <span className="text-[12px] font-mono text-slate-300 mt-1">User Query</span>
              </div>

              {/* Connecting SVG lines for re-routing */}
              <svg className="absolute inset-x-0 inset-y-0 w-full h-full pointer-events-none">
                {/* Default route (goes straight down to LLM) */}
                <path
                  d="M 50,96 L 240,96"
                  fill="none"
                  stroke={!designMode ? "#ef4444" : "#1e293b"}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className={!designMode ? "animate-[dash_10s_linear_infinite]" : ""}
                />
                {!designMode && (
                  <circle r="4" fill="#ef4444" className="animate-[pulse_1.5s_infinite]">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path="M 50,96 L 240,96" />
                  </circle>
                )}

                {/* Intelligent Route 1: To Cache Gate */}
                <path
                  d="M 50,96 L 140,50 L 240,50"
                  fill="none"
                  stroke={designMode ? "#22d3ee" : "#1e293b"}
                  strokeWidth="2"
                  className={designMode ? "animate-[dash_10s_linear_infinite]" : ""}
                />
                {designMode && (
                  <circle r="4" fill="#22d3ee">
                    <animateMotion dur="1.5s" repeatCount="indefinite" path="M 50,96 L 140,50 L 240,50" />
                  </circle>
                )}

                {/* Intelligent Route 2: Offload to Classic Classifier */}
                <path
                  d="M 50,96 L 140,140 L 240,140"
                  fill="none"
                  stroke={designMode ? "#10b981" : "#1e293b"}
                  strokeWidth="2"
                />
                {designMode && (
                  <circle r="3" fill="#10b981">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path="M 50,96 L 140,140 L 240,140" />
                  </circle>
                )}
              </svg>

              {/* Middle Intermediaries */}
              <div className="flex flex-col space-y-4 z-10 w-28">
                {designMode ? (
                  <>
                    <div className="bg-[#12283a] border border-cyan-500/50 rounded-lg p-1.5 text-center text-[12px] font-mono text-cyan-400">
                      <div className="flex items-center justify-center gap-1">
                        <Database className="w-3 h-3" />
                        <span>Semantic Cache</span>
                      </div>
                    </div>
                    <div className="bg-[#0f2e22] border border-emerald-500/50 rounded-lg p-1.5 text-center text-[12px] font-mono text-emerald-400">
                      <div className="flex items-center justify-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Classifier</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="border border-slate-800 text-slate-600 rounded-lg p-3 text-center text-[12px] font-mono">
                    <AlertTriangle className="w-4 h-4 mx-auto mb-1 text-slate-700 animate-pulse" />
                    Bypassed Gateway
                  </div>
                )}
              </div>

              {/* Target Server Node */}
              <div className="flex flex-col items-center z-10">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                    designMode
                      ? "bg-slate-900 border-cyan-400/80 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                      : "bg-slate-900 border-rose-500/80 text-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.1)]"
                  }`}
                >
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-[12px] font-mono text-slate-300 mt-1">
                  {designMode ? "Distilled LLM" : "Raw Ultra LLM"}
                </span>
              </div>
            </div>

            {/* Custom Telemetry Metrics */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-900">
                <span className="block text-[12px] font-mono text-slate-400 tracking-wider">
                  MONTHLY BILL
                </span>
                <span
                  className={`text-sm md:text-base font-mono font-bold transition-colors duration-300 ${
                    designMode ? "text-emerald-400" : "text-rose-500"
                  }`}
                >
                  {costValue}
                </span>
              </div>
              <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-900">
                <span className="block text-[12px] font-mono text-slate-400 tracking-wider">
                  AVG PT99 LATENCY
                </span>
                <span
                  className={`text-sm md:text-base font-mono font-bold transition-colors duration-300 ${
                    designMode ? "text-emerald-400" : "text-rose-500 animate-pulse"
                  }`}
                >
                  {latencyValue}
                </span>
              </div>
              <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-900">
                <span className="block text-[12px] font-mono text-slate-400 tracking-wider">
                  ACCURACY GUARD
                </span>
                <span
                  className={`text-sm md:text-base font-mono font-bold transition-colors duration-300 ${
                    designMode ? "text-cyan-400" : "text-slate-600"
                  }`}
                >
                  {accuracyValue}
                </span>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
