import React, { useState } from "react";
import { conceptCategories } from "../data";
import { ConceptItem } from "../types";
import { Key, ArrowUpRight } from "lucide-react";

// Real-world services that back these concepts (Simple Icons CDN, brand-colored)
const SERVICE_LOGOS: [string, string][] = [
  ["redis", "Redis"],
  ["apachekafka", "Kafka"],
  ["postgresql", "PostgreSQL"],
  ["pytorch", "PyTorch"],
  ["tensorflow", "TensorFlow"],
  ["nvidia", "NVIDIA"],
  ["huggingface", "Hugging Face"],
  ["kubernetes", "Kubernetes"],
  ["elasticsearch", "Elasticsearch"],
  ["grafana", "Grafana"],
  ["prometheus", "Prometheus"],
  ["langchain", "LangChain"],
];

// Map product id to human display values and colors
const teardownNameMap: Record<string, { label: string; chip: string; spotlight: string; desc: string }> = {
  "stripe-radar": {
    label: "Stripe Radar",
    chip: "text-blue-300 border-blue-500/40",
    spotlight: "border-blue-500/50 text-blue-300 bg-blue-950/20",
    desc: "Pure Classic ML in the critical hot path of online payments, delivering high-throughput fraud classification under tight latency budgets.",
  },
  "google-overviews": {
    label: "Google AI Overviews",
    chip: "text-cyan-300 border-cyan-500/40",
    spotlight: "border-cyan-500/50 text-cyan-300 bg-cyan-950/20",
    desc: "Retrieval-augmented generation at extreme query scale. Integrates vector search databases and deep distillation.",
  },
  "whatsapp-meta": {
    label: "WhatsApp / Meta AI",
    chip: "text-emerald-300 border-emerald-500/40",
    spotlight: "border-emerald-500/50 text-emerald-300 bg-emerald-950/20",
    desc: "Mass consumer LLM assistant. Centers on tokenization units, continuous batch memory alignment, and weight quantization.",
  },
};

export default function ConceptsSection() {
  const [category, setCategory] = useState<string>("All");
  const [selectedConcept, setSelectedConcept] = useState<ConceptItem | null>(null);

  const categoryNames = ["All", ...conceptCategories.map((c) => c.categoryName)];

  const visibleItems: ConceptItem[] =
    category === "All"
      ? conceptCategories.flatMap((c) => c.items)
      : conceptCategories.find((c) => c.categoryName === category)?.items ?? [];

  const activeTeardown = selectedConcept ? teardownNameMap[selectedConcept.teardownId] : null;

  const scrollToTeardown = () => {
    const el = document.getElementById("teardowns");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="mastery"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-b border-slate-900"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-10">

        {/* Header */}
        <div className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Key className="w-4 h-4" />
            What You'll Master
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Which Concepts Will You Learn — and Where Does Each One Earn Its Place?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            Every core concept an AI architect needs — each one shown doing a real job inside a real system, never in the abstract.
          </p>
        </div>

        {/* Supporting-service logo carousel */}
        <div className="relative overflow-hidden pause-on-hover [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max items-center gap-12 animate-marquee py-2">
            {[...SERVICE_LOGOS, ...SERVICE_LOGOS].map(([slug, name], i) => (
              <div key={`${slug}-${i}`} className="flex items-center gap-2.5 shrink-0 opacity-80">
                <img
                  src={`${import.meta.env.BASE_URL}logos/${slug}.svg`}
                  alt={`${name} logo`}
                  className="h-7 w-7 object-contain"
                />
                <span className="text-sm font-mono text-slate-300 whitespace-nowrap">{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((c) => {
            const on = category === c;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`text-sm font-mono px-4 py-2 rounded-full border transition-all cursor-pointer ${
                  on
                    ? "bg-cyan-500/15 text-cyan-200 border-cyan-400/70 font-semibold"
                    : "bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Concept grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visibleItems.map((item) => {
            const isSelected = selectedConcept?.id === item.id;
            const td = teardownNameMap[item.teardownId];
            return (
              <button
                key={item.id}
                onClick={() => setSelectedConcept(item)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-cyan-500/10 border-cyan-400/80 shadow-[0_0_14px_2px_rgba(6,182,212,0.12)]"
                    : "bg-[#0c1120] border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className={`text-base font-sans font-semibold ${isSelected ? "text-white" : "text-slate-100"}`}>
                  {item.name}
                </div>
                <div className={`mt-2 text-sm font-mono ${isSelected ? "text-cyan-300" : "text-slate-300"}`}>
                  {isSelected ? `▸ ${td.label} teardown` : `demonstrated in · ${td.label}`}
                </div>
              </button>
            );
          })}
        </div>

        {/* Reveal note / spotlight */}
        {selectedConcept && activeTeardown && (
          <div className={`rounded-2xl border p-6 space-y-3 ${activeTeardown.spotlight}`}>
            <p className="text-base md:text-lg font-sans text-white leading-relaxed">
              <span className="font-bold">"{selectedConcept.name}"</span> is demonstrated in the{" "}
              <span className="font-bold">{activeTeardown.label}</span> teardown — every concept earns its place in a real system.
            </p>
            <p className="text-sm font-sans text-slate-200 leading-relaxed">
              {activeTeardown.desc}
            </p>
            <button
              onClick={scrollToTeardown}
              className="inline-flex items-center gap-1.5 text-sm font-mono font-medium text-white hover:text-cyan-200 transition-colors cursor-pointer"
            >
              View the {activeTeardown.label} teardown
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
