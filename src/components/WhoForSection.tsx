import React, { useState } from "react";
import { UserCheck, CheckCircle2, GraduationCap } from "lucide-react";

interface SelfCheckItem {
  id: string;
  statement: string;
  expanded: string;
}

const selfCheckList: SelfCheckItem[] = [
  {
    id: "systems",
    statement: "I already design distributed systems at scale",
    expanded: "You don't need anyone to explain a load balancer, a message queue, or a standard cache to you. Redundant systems are second-nature."
  },
  {
    id: "fluency",
    statement: "I want to bring operational fluency to my AI choices",
    expanded: "You want to reason about embeddings, token economics, vector indices, and GPU batches with the exact same confidence as standard SQL."
  },
  {
    id: "seniority",
    statement: "I am a Senior, Staff, or Principal Architect",
    expanded: "You own infrastructure decisions that hit the bottom line. You want an un-hyped framework, not generic tutorials."
  }
];

export default function WhoForSection() {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const numberChecked = Object.values(checkedIds).filter(Boolean).length;
  const isPerfectFit = numberChecked === 3;

  return (
    <section
      id="who-is-for"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-slate-900/40 border-b border-slate-900 text-left"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text panel */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <UserCheck className="w-4 h-4" />
            Who This Is For
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Is This Workshop Built for You?
          </h2>

          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            If you architect distributed systems at scale and want that same fluency with AI — yes.
          </p>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            You design enterprise backends for a living. What you want is to bring that same engineering rigor to AI workloads — to reason about system economics and drift with the same logic you bring everywhere else.
          </p>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm font-mono text-slate-300">
            No data-science or ML model training pre-requisites are required. We work strictly at the runtime system level.
          </div>
        </div>

        {/* Self-check panel */}
        <div className="lg:col-span-6 space-y-4">
          <span className="text-sm font-mono tracking-widest text-slate-300 uppercase block mb-2">
            Statements that may apply to you
          </span>

          <div className="space-y-3">
            {selfCheckList.map((item) => {
              const checked = !!checkedIds[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 outline-none cursor-pointer ${
                    checked
                      ? "bg-cyan-500/10 border-cyan-400/80 shadow-[0_0_8px_rgba(34,211,238,0.05)]"
                      : "bg-[#0c101c] border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${
                        checked
                          ? "bg-cyan-400 border-cyan-400 text-slate-950"
                          : "border-slate-600 bg-slate-900 text-transparent"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-base font-sans font-medium transition-colors ${
                        checked ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {item.statement}
                    </span>
                  </div>
                  {checked && (
                    <p className="text-sm text-slate-300 pt-2 pl-8 leading-relaxed">
                      {item.expanded}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback banner */}
          <div className="h-20 flex items-center">
            {numberChecked > 0 ? (
              <div
                className={`w-full p-4 rounded-xl border flex items-center gap-3 transition-all duration-500 ${
                  isPerfectFit
                    ? "bg-emerald-950/20 border-emerald-500/50 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.1)]"
                    : "bg-[#0b101c] border-cyan-950 text-cyan-100"
                }`}
              >
                <GraduationCap className={`w-5 h-5 ${isPerfectFit ? "text-emerald-300" : "text-cyan-300"}`} />
                <div className="text-sm font-mono">
                  {isPerfectFit ? (
                    <>
                      <span className="font-bold block text-emerald-300">A perfect fit.</span>
                      This workshop matches your operational caliber exactly.
                    </>
                  ) : (
                    <>
                      <span className="font-bold block">Aligned on {numberChecked} of 3.</span>
                      All three together describe the architect this is built for.
                    </>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
