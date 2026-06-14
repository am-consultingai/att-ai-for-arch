import React from "react";
import { Award, Compass, ShieldCheck, Zap } from "lucide-react";

export default function WalkawaySection() {
  return (
    <section
      id="outcomes"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-b border-slate-900"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        <div className="text-left space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Award className="w-4 h-4" />
            What You'll Walk Away With
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What Will You Walk Away Able to Do?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            Leave with a decision framework, a working build, and the judgment to choose.
          </p>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            We don't hand out passive certificates of attendance. You leave with the architectural fluency and practical experience to write systems that actually scale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-[#0b101c] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-cyan-950/25 border border-cyan-800/40 flex items-center justify-center text-cyan-300">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-semibold text-white">A Decision Framework</h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              A structured way to choose between Classic ML classifiers, Retrieval-Augmented Generation, or pure LLM agents — grounded purely in latency, accuracy targets, and running-bill economics.
            </p>
          </div>

          <div className="bg-[#0b101c] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-cyan-950/25 border border-cyan-800/40 flex items-center justify-center text-cyan-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-semibold text-white">A Working Build You Defend</h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              A system pipeline you designed and wrote with your team — gateways, semantic caching, and fallback loops — defended on its architecture and its economics, not a slide.
            </p>
          </div>

          <div className="bg-[#0b101c] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-cyan-950/25 border border-cyan-800/40 flex items-center justify-center text-cyan-300">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-semibold text-white">The Judgment to Choose</h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              The fluency to look at any consumer-facing AI feature and reverse-engineer the tradeoffs behind it — hosting, quantization, and SLO configurations — then make those calls on your own projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
