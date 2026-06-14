import React, { useState, useEffect } from "react";
import { teardownProducts } from "../data";
import { TeardownProduct, NodeHotspot } from "../types";
import { Info, Sparkles, Orbit, Server, HelpCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Brand logos (Simple Icons, vendored locally), keyed by teardown product id
const BASE = import.meta.env.BASE_URL;
const BRAND_LOGOS: Record<string, string> = {
  "stripe-radar": `${BASE}logos/stripe.svg`,
  "google-overviews": `${BASE}logos/google.svg`,
  "whatsapp-meta": `${BASE}logos/whatsapp.svg`,
};

export default function TeardownsSection() {
  const [activeProductId, setActiveProductId] = useState<string>("stripe-radar");
  const [activeNode, setActiveNode] = useState<NodeHotspot | null>(null);

  const activeProduct =
    teardownProducts.find((p) => p.id === activeProductId) || teardownProducts[0];

  // Set default node when product swaps
  useEffect(() => {
    if (activeProduct.nodes.length > 0) {
      setActiveNode(activeProduct.nodes[0]);
    } else {
      setActiveNode(null);
    }
  }, [activeProductId]);

  return (
    <section
      id="teardowns"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-b border-slate-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest font-semibold">
            <Orbit className="w-4 h-4 animate-spin-slow text-cyan-400" />
            Core Case Studies
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Are the AI Products You Use Every Day Actually Built?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            We derive three real production systems live — decision by decision, on the whiteboard.
          </p>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Not dry static slides. Each study reveals a distinct slice of AI architecture, and together they span the entire spectrum of engineering choices — Classic ML to agentic GenAI.
          </p>
        </div>

        {/* 1. Interactive Spectrum Bar */}
        <div className="bg-[#0b101c] border border-slate-800 p-6 rounded-2xl relative">
          <div className="absolute top-2 left-6 text-[12px] font-mono text-slate-400 font-bold uppercase tracking-widest">
            THE CLASSIFICATION SPECTRUM
          </div>

          {/* Horizontal Axis */}
          <div className="relative h-32 flex items-center mt-8">
            <div className="absolute inset-x-0 h-[2px] bg-slate-700 rounded" />

            {/* Spectrum markers */}
            <div className="absolute left-[5%] -top-2 text-[12px] font-mono text-slate-400 uppercase tracking-wider">
              Classic ML
            </div>
            <div className="absolute left-[50%] -translate-x-1/2 -top-2 text-[12px] font-mono text-slate-400 uppercase tracking-wider">
              Hybrid Systems
            </div>
            <div className="absolute right-[5%] -top-2 text-[12px] font-mono text-slate-400 uppercase tracking-wider">
              Agentic / GenAI
            </div>

            {/* Plotted Projects (clickable service nodes) */}
            {teardownProducts.map((p) => {
              const isSelected = activeProductId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveProductId(p.id)}
                  aria-pressed={isSelected}
                  style={{ left: `${p.spectrumValue}%` }}
                  className="absolute -translate-x-1/2 top-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none cursor-pointer z-10"
                >
                  {/* Node with brand logo */}
                  <div className="relative">
                    {/* persistent pulse ring signals these are clickable */}
                    <span
                      className={`absolute -inset-1 rounded-full animate-ping ${
                        isSelected ? "bg-cyan-400/30" : "bg-cyan-400/15"
                      }`}
                    />
                    <div
                      className={`relative w-14 h-14 rounded-full border-2 flex items-center justify-center bg-[#0b101c] transition-all duration-300 ${
                        isSelected
                          ? "border-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.75)] scale-110"
                          : "border-slate-600 group-hover:border-cyan-400 group-hover:scale-110 group-hover:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                      }`}
                    >
                      <img
                        src={BRAND_LOGOS[p.id]}
                        alt={`${p.title} logo`}
                        className={`h-7 w-7 object-contain transition-opacity ${isSelected ? "opacity-100" : "opacity-70 group-hover:opacity-100"}`}
                      />
                    </div>
                  </div>
                  {/* Label */}
                  <span
                    className={`mt-3 font-mono text-xs whitespace-nowrap transition-all duration-200 ${
                      isSelected
                        ? "text-cyan-300 font-bold tracking-tight"
                        : "text-slate-300 group-hover:text-white"
                    }`}
                  >
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Interactive Product Display Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Active Product Details Sidebar Card (Cols 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-slate-950 border border-slate-800 p-6 rounded-2xl relative">
            <div className="space-y-4">
              <span className={`text-[12px] font-mono font-extrabold uppercase px-2.5 py-1 rounded bg-slate-900 text-cyan-400 border border-slate-800`}>
                {activeProduct.spectrumLabel} Mode
              </span>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center justify-center h-11 w-11 rounded-lg bg-white/5 border border-slate-800 p-2 shrink-0">
                  <img
                    src={BRAND_LOGOS[activeProduct.id]}
                    alt={`${activeProduct.title} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeProduct.title}
                </h3>
              </div>

              <p className="text-sm font-mono text-slate-300 font-semibold italic">
                "{activeProduct.intro}"
              </p>

              <p className="text-sm text-slate-300 font-sans leading-relaxed pt-2">
                {activeProduct.frameText}
              </p>
            </div>

            {/* Selected Node Inspector widget inside sidebar card */}
            <div className="mt-8 pt-6 border-t border-slate-900">
              <span className="text-[12px] font-mono text-slate-400 uppercase tracking-widest block mb-2">
                Active Node Inspector
              </span>
              <AnimatePresence mode="wait">
                {activeNode ? (
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="bg-[#0b101c] border border-cyan-950 p-4 rounded-xl space-y-2"
                  >
                    <div className="flex items-center gap-1.5 text-[12px] font-mono text-cyan-400 font-semibold uppercase">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{activeNode.concept}</span>
                    </div>
                    <h4 className="text-xs font-mono font-bold text-white">
                      {activeNode.label}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {activeNode.howItSupports}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          {/* Active Whiteboard Diagram Window (Cols 8) */}
          <div className="lg:col-span-8 bg-[#070b13] border border-slate-800 rounded-2xl relative p-6 flex flex-col justify-between overflow-hidden min-h-[440px]">
            <div className="absolute top-2 left-6 right-6 flex justify-between items-center text-[12px] font-mono text-slate-400">
              <span>SYSTEM DRAWING BOARD // INTEGRATION GRAPH</span>
              <span>PULSING NODES INDICATE COMPOSITE CHANNELS</span>
            </div>

            {/* Embedded Interactive SVG / HTML Canvas Node Diagram */}
            {/* Desktop Node Canvas */}
            <div className="hidden sm:block relative w-full h-[360px] mt-6 flex-grow border border-slate-900/60 rounded-xl bg-slate-950/60 overflow-hidden">
              {/* Connector lines built node by node */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                {activeProduct.nodes.map((node, i) => {
                  // Connect each node to the next in order
                  if (i === activeProduct.nodes.length - 1) return null;
                  const nextNode = activeProduct.nodes[i + 1];
                  return (
                    <line
                      key={`${node.id}-${nextNode.id}`}
                      x1={`${node.x}%`}
                      y1={`${node.y}%`}
                      x2={`${nextNode.x}%`}
                      y2={`${nextNode.y}%`}
                      stroke="#22d3ee"
                      strokeWidth="1.5"
                      strokeDasharray="4 2"
                      className="animate-[dash_15s_linear_infinite]"
                    />
                  );
                })}
              </svg>

              {/* Node Hotspots Overlayed */}
              {activeProduct.nodes.map((node) => {
                const isHovered = activeNode?.id === node.id;
                return (
                  <button
                    key={node.id}
                    onMouseEnter={() => setActiveNode(node)}
                    onClick={() => setActiveNode(node)}
                    className="absolute group focus:outline-none z-10"
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {/* Node Dot with pulsing ring */}
                    <div className="relative">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isHovered
                            ? "bg-cyan-400 border-cyan-300 scale-125 shadow-[0_0_12px_#38bdf8]"
                            : "bg-slate-900 border-slate-600 group-hover:border-cyan-400 group-hover:scale-110"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${isHovered ? "bg-slate-950 animate-ping" : "bg-slate-500"}`} />
                      </div>

                      {/* Ripple pulse circle */}
                      <div
                        className={`absolute inset-full w-8 h-8 rounded-full border border-cyan-500/20 -translate-x-1/2 -translate-y-1/2 -ml-2 -mt-2 animate-ping ${
                          isHovered ? "block" : "hidden group-hover:block"
                        }`}
                      />

                      {/* Display Label Badge hovering */}
                      <span className="absolute left-1/2 -translate-x-1/2 top-5 whitespace-nowrap bg-slate-950/90 border border-slate-800 text-[12px] font-mono px-2 py-0.5 rounded text-slate-300 group-hover:text-cyan-400 transition-colors">
                        {node.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile Accordion View for Diagrams */}
            <div className="block sm:hidden flex flex-col space-y-2 mt-6">
              {activeProduct.nodes.map((node) => {
                const isSelected = activeNode?.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNode(node)}
                    className={`w-full text-left p-3 rounded-lg border transition-all text-xs focus:outline-none ${
                      isSelected
                        ? "bg-slate-900 border-cyan-500/50 text-cyan-200"
                        : "bg-slate-950 border-slate-800 text-slate-300"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold">{node.label}</span>
                      <span className="text-[12px] font-mono text-cyan-400 px-1.5 py-0.5 bg-cyan-950/40 rounded border border-cyan-900/40">
                        {node.concept}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
