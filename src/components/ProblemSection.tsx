import React, { useEffect, useState, useRef } from "react";
import { AlertCircle, TrendingUp, Sparkles, DollarSign } from "lucide-react";

export default function ProblemSection() {
  const [cost, setCost] = useState<number>(0);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Fast cost counter ticker
          let start = 0;
          const end = 142500;
          const duration = 2000; // ms
          const increment = end / (duration / 25);

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCost(end);
              clearInterval(timer);
            } else {
              setCost(Math.floor(start));
            }
          }, 25);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-slate-950/70 border-b border-slate-900"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column: Compelling narrative copy */}
        <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
          <div className="inline-flex items-center gap-2 text-rose-500 font-mono text-xs uppercase tracking-widest font-semibold">
            <AlertCircle className="w-4 h-4" />
            The Production Bottleneck
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Why Do AI Systems That Demo Brilliantly{" "}
            <span className="text-rose-500">Go Broke in Production?</span>
          </h2>

          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            Because the model was never the hard part — the system around it was.
          </p>

          <p className="text-slate-300 text-base md:text-lg font-sans leading-relaxed">
            A model that looked brilliant in a sandbox demo becomes a runaway cost line in production.
            Latency creeps past what customers tolerate. Accuracy drifts over time and no one
            notices until it's a catastrophic problem.
          </p>
        </div>

        {/* Right column: Graphic widgets showing telemetry */}
        <div className="lg:col-span-6 flex flex-col space-y-6">
          
          {/* Animated runaway cost widget */}
          <div className="bg-[#120b13] border border-rose-950 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-rose-500/10 text-rose-400 border-l border-b border-rose-950 px-3 py-1 font-mono text-[12px] tracking-widest uppercase">
              RECURRING GPU BILL
            </div>

            <div className="flex items-center gap-3 text-slate-400 font-mono text-xs mb-1 uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <span>Unoptimized LLM Inference Calls</span>
            </div>

            <div className="flex items-baseline gap-2 py-2">
              <span className="text-3xl md:text-5xl font-mono text-white font-extrabold tracking-tight">
                ${cost.toLocaleString()}
              </span>
              <span className="text-slate-300 font-mono text-xs">/ month</span>
            </div>

            <div className="w-full bg-slate-950 rounded-full h-2 mt-4 relative overflow-hidden border border-rose-950/40">
              <div
                className="bg-rose-500 h-full rounded-full transition-all duration-1000"
                style={{ width: hasAnimated ? "90%" : "5%" }}
              />
            </div>
            
            <p className="text-[12px] font-mono text-slate-400 mt-3 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-rose-500" />
              Scale of 1.2M queries/mo using vanilla GPT-4o deployments
            </p>
          </div>

          {/* Before/after latency bar exceeding threshold */}
          <div className="bg-[#0b0f19] border border-slate-900 rounded-2xl p-6">
            <h4 className="text-xs font-mono font-bold text-slate-300 tracking-wider uppercase mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Latency Threshold Overflow Analysis
            </h4>

            {/* Scale indicator for latency */}
            <div className="relative pt-6">
              {/* Threshold indicator vertical line */}
              <div className="absolute left-[60%] top-0 bottom-0 w-[2px] bg-dashed bg-rose-500/70 z-10 flex flex-col items-center">
                <span className="absolute -top-5 text-[12px] font-mono text-rose-500 font-bold whitespace-nowrap tracking-wider">
                  CUSTOMER TOLERANCE (350ms)
                </span>
              </div>

              {/* Bar 1: Raw LLM */}
              <div className="space-y-1 mb-8">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Standard Sequential API Gateway (Raw LLM)</span>
                  <span className="text-rose-400 font-bold">2,450ms</span>
                </div>
                <div className="bg-slate-950 h-6 w-full rounded border border-rose-950/20 relative">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-rose-500 h-full rounded transition-all duration-1000 ease-out"
                    style={{ width: hasAnimated ? "90%" : "5%" }}
                  />
                </div>
              </div>

              {/* Bar 2: Optimized Architected System */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-cyan-400 font-medium">Designed Hybrid System (Cache + Distilled Model)</span>
                  <span className="text-cyan-400 font-bold">54ms</span>
                </div>
                <div className="bg-slate-950 h-6 w-full rounded border border-cyan-950/20 relative">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded transition-all duration-1000 ease-out"
                    style={{ width: hasAnimated ? "20%" : "5%" }}
                  />
                </div>
              </div>
            </div>

            <p className="text-[12px] font-mono text-slate-400 mt-4 leading-relaxed">
              When latency surpasses the customer tolerance threshold line, abandonment rates spike by over 37%. 
              Decoupling models and isolating slow responses into off-line worker paths saves the session.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
