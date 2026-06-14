import React, { useState } from "react";
import { buildChallenges } from "../data";
import { ChallengeCard } from "../types";
import { Hammer, ChevronDown, Cpu, AlertTriangle } from "lucide-react";

// Brand logos (Simple Icons, vendored locally), keyed by challenge id
const BASE = import.meta.env.BASE_URL;
const BRAND_LOGOS: Record<string, string> = {
  "duolingo-tutor": `${BASE}logos/duolingo.svg`,
  "spotify-ai-dj": `${BASE}logos/spotify.svg`,
  "gmail-compose": `${BASE}logos/gmail.svg`,
};

export default function BuildSection() {
  // Which card has its details expanded
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="build"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-slate-950/40 border-b border-slate-900 select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest font-semibold">
            <Hammer className="w-4 h-4 text-cyan-400" />
            Active Workshop Integration
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Can You Design and Build One of These Systems Yourself?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            Yes — you design the serving system at scale, then vibe-code a working version in the room.
          </p>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            In the second session, we put judgment to the test. Choose a product and we'll hand you the model as an operational black box with known cost, latency, accuracy, and failure modes.
            Your goal: design the serving system to survive 10M requests — and then build a running proof of concept in the room.
          </p>
        </div>

        {/* Expandable Challenge Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {buildChallenges.map((challenge) => {
            const isOpen = !!expandedCards[challenge.id];
            return (
              <div
                key={challenge.id}
                className={`border rounded-2xl bg-[#0c101c] shadow-xl transition-all ${
                  isOpen ? "border-cyan-500/60 shadow-[0_0_18px_rgba(6,182,212,0.12)]" : "border-slate-800 hover:border-slate-600"
                }`}
              >
                {/* Card header (always visible, click toggles details) */}
                <button
                  onClick={() => toggleExpand(challenge.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 cursor-pointer group focus:outline-none"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/5 border border-slate-800 p-2 shrink-0">
                      <img
                        src={BRAND_LOGOS[challenge.id]}
                        alt={`${challenge.title} logo`}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <span
                      className={`text-[12px] font-mono px-2 py-0.5 rounded-full uppercase border font-semibold ${
                        challenge.difficulty === "Intermediate"
                          ? "bg-emerald-950/30 text-emerald-400 border-emerald-900/40"
                          : challenge.difficulty === "Advanced"
                          ? "bg-cyan-950/30 text-cyan-400 border-cyan-900/40"
                          : "bg-rose-950/30 text-rose-400 border-rose-900/40"
                      }`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mt-4">
                    {challenge.title}
                  </h3>

                  <p className="text-slate-300 text-sm font-sans leading-relaxed mt-3">
                    {challenge.frontText}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {challenge.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] font-mono text-cyan-400 bg-cyan-950/20 py-0.5 px-2 rounded-full border border-cyan-950/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[12px] font-mono text-slate-300 border-t border-slate-900 pt-3 mt-5">
                    <span className="font-semibold">{isOpen ? "Hide spec sheet" : "View the provided-model spec sheet"}</span>
                    <ChevronDown className={`w-4 h-4 text-cyan-300 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </div>
                </button>

                {/* Expandable details */}
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 space-y-4 border-t border-cyan-950/60 pt-5">
                      <h4 className="font-mono text-sm font-extrabold text-white flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-cyan-300" />
                        Model Engine Metrics
                      </h4>

                      <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 text-[12px] font-mono space-y-2">
                        <div>
                          <span className="text-cyan-300 block font-semibold">{challenge.specSheet.modelType1}</span>
                          <span className="text-slate-300">{challenge.specSheet.modelType1Traits}</span>
                        </div>
                        <div className="pt-2 border-t border-slate-900">
                          <span className="text-indigo-300 block font-semibold">{challenge.specSheet.modelType2}</span>
                          <span className="text-slate-300">{challenge.specSheet.modelType2Traits}</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[12px] font-mono text-rose-400 uppercase tracking-widest font-bold flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-rose-400" />
                          Critical System Vulnerability
                        </span>
                        <p className="text-[12px] text-rose-200 bg-rose-950/20 border border-rose-900/30 p-2.5 rounded-lg leading-relaxed">
                          {challenge.specSheet.failureMode}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
