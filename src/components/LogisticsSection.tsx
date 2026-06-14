import React, { useState } from "react";
import { Calendar, BookOpen, Clock } from "lucide-react";

export default function LogisticsSection() {
  const [activeSession, setActiveSession] = useState<number>(1);

  const sessionAgenda = {
    1: [
      { time: "09:30 - 10:15", title: "Shared Vocabulary & Parameters", desc: "Understanding weights, vector databases, KV cache, and model evaluation telemetry." },
      { time: "10:15 - 11:15", title: "Fraud & Search Teardowns", desc: "Walking through Stripe Radar and Google AI Overviews block-by-block." },
      { time: "11:15 - 12:15", title: "GPU Economics Deepdive", desc: "Dissecting WhatsApp/Meta AI token engineering and quantization economics." },
      { time: "12:15 - 13:00", title: "Architectural Gateway & Safety Loops", desc: "Interpreting distributed safety gates, token budgets, and live multi-provider failbacks." }
    ],
    2: [
      { time: "09:30 - 10:15", title: "Design Challenge Selection & Briefing", desc: "Aligning teams, evaluating spec sheets, and analyzing hidden system failures." },
      { time: "10:15 - 11:15", title: "Group Whiteboard & Schema Design", desc: "Mapping out request schemas, latency budgets, feature queues, and gateways on paper." },
      { time: "11:15 - 12:30", title: "Active Coder Lab Session", desc: "Coding a functional prototype with simulated load tests in the room." },
      { time: "12:30 - 13:00", title: "Architecture Defense Presentations", desc: "Teams defend their latency charts and billing constraints to the group." }
    ]
  };

  return (
    <section
      id="logistics"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-b border-slate-900 text-left"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Calendar className="w-4 h-4" />
            Format & Logistics
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            What's the Format, and What's Expected of You?
          </h2>

          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            Two hands-on half-days — far more time at the whiteboard and in the editor than watching slides.
          </p>

          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-cyan-300" />
              <div className="text-sm font-mono text-slate-300">
                <span className="text-white font-bold block">DURATION</span>
                Two half-day intensives (9:30 - 13:00 EST)
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-cyan-300" />
              <div className="text-sm font-mono text-slate-300">
                <span className="text-white font-bold block">PREREQUISITES</span>
                Strong distributed backend experience. Zero AI knowledge required.
              </div>
            </div>
          </div>
        </div>

        {/* Right timeline */}
        <div className="lg:col-span-7 bg-[#0c101c] border border-slate-800 rounded-2xl p-6">
          <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-900 mb-6">
            <button
              onClick={() => setActiveSession(1)}
              className={`py-2.5 rounded-lg font-mono text-sm font-bold uppercase transition-all cursor-pointer text-center ${
                activeSession === 1
                  ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/25"
                  : "text-slate-300 hover:text-slate-200"
              }`}
            >
              Session 1: Live Dissection
            </button>
            <button
              onClick={() => setActiveSession(2)}
              className={`py-2.5 rounded-lg font-mono text-sm font-bold uppercase transition-all cursor-pointer text-center ${
                activeSession === 2
                  ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/25"
                  : "text-slate-300 hover:text-slate-200"
              }`}
            >
              Session 2: Lab Synthesis Build
            </button>
          </div>

          <div className="space-y-4">
            {sessionAgenda[activeSession as 1 | 2].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-950/40 border border-transparent hover:border-slate-900 transition-all"
              >
                <span className="text-cyan-300 font-mono text-sm font-semibold whitespace-nowrap bg-cyan-950/20 px-2 py-1 border border-cyan-900/10 rounded">
                  {item.time}
                </span>
                <div className="space-y-1">
                  <h4 className="text-base font-sans font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
