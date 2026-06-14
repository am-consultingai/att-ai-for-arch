import React from "react";
import { ChevronDown } from "lucide-react";

export default function HeroIntro() {
  return (
    <section
      id="intro"
      className="relative min-h-[82vh] flex flex-col justify-center px-4 md:px-12 lg:px-24 xl:pl-36 pt-16 pb-20 border-b border-slate-900 overflow-hidden"
    >
      {/* Architectural background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141923_1px,transparent_1px),linear-gradient(to_bottom,#141923_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_70%,transparent_100%)] opacity-40 z-0" />
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 w-fit mb-8">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono font-medium text-cyan-300 tracking-widest uppercase">
            AM Consulting · Architect Workshop
          </span>
        </div>

        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-[0.95]">
          AI for{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">
            Architects
          </span>
        </h1>

        <p className="mt-8 text-slate-200 text-2xl md:text-3xl font-display font-medium leading-snug max-w-3xl">
          Building AI systems that scale and meet real-life constraints and budgets.
        </p>

        <div className="mt-14 flex items-center gap-2 text-slate-400 font-mono text-sm uppercase tracking-widest">
          <ChevronDown className="w-5 h-5 animate-bounce text-cyan-300" />
          <span>The architect's case for designing, not defaulting</span>
        </div>
      </div>
    </section>
  );
}
