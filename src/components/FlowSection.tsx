import React, { useState } from "react";
import { Waypoints, ChevronRight } from "lucide-react";

const flowSteps = [
  {
    number: "01",
    title: "Learn the Language",
    tagline: "SESSION 1 - PART A",
    desc: "First, we establish a clean collective vocabulary. We cover weights, vector indexing, caching structures, and the structural fundamentals that every AI system sits on."
  },
  {
    number: "02",
    title: "Tear Down the Giants",
    tagline: "SESSION 1 - PART B",
    desc: "We dissect Stripe Radar, Google AI Overviews, and WhatsApp live. We derive their physical whiteboard diagrams, tracing every decision and failure bottleneck."
  },
  {
    number: "03",
    title: "Build Your Own",
    tagline: "SESSION 2 - COLD-BUILDING",
    desc: "Finally, you put logic to code. Select Duolingo, Spotify AI DJ, or Gmail compose. Review their parameters, manage latency budgets, and compile a fully operational solver."
  }
];

export default function FlowSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="flow"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-slate-900/40 border-b border-slate-900 text-left"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Waypoints className="w-4 h-4" />
            How the Workshop Flows
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            How Does the Workshop Take You From Concepts to a Working Build?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            In three deliberate beats — learn the language, tear down the giants, then build your own.
          </p>
          <p className="text-slate-300 text-base font-sans leading-relaxed">
            By the end, every concept you learned has been seen in a real system and applied with your own hands.
          </p>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
          {flowSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(idx)}
                className={`border rounded-2xl p-6 transition-all duration-300 relative cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "bg-[#0d1321] border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.1)] scale-[1.02]"
                    : "bg-slate-950/60 border-slate-800"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span
                      className={`text-2xl font-mono font-extrabold ${
                        isActive ? "text-cyan-300" : "text-slate-400"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-xs font-mono text-slate-300 font-bold uppercase tracking-wider">
                      {step.tagline}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl font-bold ${
                      isActive ? "text-white" : "text-slate-200"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p className="text-slate-300 text-sm font-sans leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900 flex justify-between items-center text-xs font-mono text-slate-300">
                  <span>STATUS: ACTIVE_PHASE</span>
                  <ChevronRight className={`w-4 h-4 text-cyan-300 transition-transform ${isActive ? "translate-x-1" : ""}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
