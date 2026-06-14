import { TeardownProduct, ChallengeCard, ConceptCategory } from "./types";

export const teardownProducts: TeardownProduct[] = [
  {
    id: "stripe-radar",
    title: "Stripe Radar",
    spectrumLabel: "Classic ML",
    spectrumValue: 15,
    accentColor: "from-blue-600 to-indigo-500",
    intro: "Pure classic ML in the payment critical path.",
    frameText: "The case study in when you don't need GenAI at all — real-time fraud scoring under a hard latency budget, with drift and delayed labels.",
    nodes: [
      {
        id: "stripe-rules",
        label: "Rules → Learned Score",
        concept: "Deterministic → Statistical",
        howItSupports: "Static if-rules fail to spot novel fraud signatures; a learned score generalizes dynamically across hundreds of features.",
        x: 10,
        y: 20
      },
      {
        id: "stripe-classifier",
        label: "Classic ML Classifier",
        concept: "Risk Score",
        howItSupports: "Produces the per-charge fraud probability from high-dimensional tabular signal maps in real time.",
        x: 45,
        y: 20
      },
      {
        id: "stripe-feature-store",
        label: "Feature Store",
        concept: "Feature Cache Key",
        howItSupports: "Supplies current velocity, behavioral history, and device signals at scoring time with sub-ms retrieval.",
        x: 10,
        y: 60
      },
      {
        id: "stripe-low-latency-cache",
        label: "Low-Latency Cache",
        concept: "Instant Decisioning",
        howItSupports: "Guarantees that pre-computed merchant risk snapshots are available instantly, keeping checkout lag-free.",
        x: 45,
        y: 60
      },
      {
        id: "stripe-stream-processing",
        label: "Stream Processing",
        concept: "Score Freshness",
        howItSupports: "Updates behavioral triggers and transaction velocity scores continuously as soon as events strike Kafka.",
        x: 80,
        y: 20
      },
      {
        id: "stripe-latency-slo",
        label: "Latency SLO (P95/P99)",
        concept: "Instant Checkout",
        howItSupports: "Guarantees the fraud score is delivered inside the hard 100ms checkout timeout budget or triggers a safe fallback ruleset.",
        x: 80,
        y: 60
      },
      {
        id: "stripe-drift-detection",
        label: "Drift Detection & Loop",
        concept: "Accuracy Over Time",
        howItSupports: "Monitors change in input feature distributions (drift) to trigger automatic model retraining before accuracy degrades.",
        x: 30,
        y: 90
      },
      {
        id: "stripe-labeling-bottleneck",
        label: "Labeling Bottleneck",
        concept: "Feedback Loop",
        howItSupports: "Chargebacks operate as delayed ground-truth labels that flow into the retrain loop up to 90 days post-transaction.",
        x: 65,
        y: 90
      }
    ]
  },
  {
    id: "google-overviews",
    title: "Google AI Overviews",
    spectrumLabel: "Hybrid RAG",
    spectrumValue: 40,
    accentColor: "from-cyan-500 to-sky-500",
    intro: "Retrieval-augmented generation at search-query scale.",
    frameText: "A masterful operation of embeddings, vector databases, two-phase rankers, and aggressive distillation to make generative summaries economical.",
    nodes: [
      {
        id: "google-embeddings",
        label: "Embeddings Pipeline",
        concept: "Overview & Citations",
        howItSupports: "Converts user queries and raw web documents into dense vector spaces to enable deep semantic-similarity queries.",
        x: 15,
        y: 20
      },
      {
        id: "google-vector-db",
        label: "Vector DB & ANN",
        concept: "Overview Generation",
        howItSupports: "Runs Approximate Nearest Neighbor search on trillions of indexed web snippets in milliseconds to extract candidate content.",
        x: 50,
        y: 20
      },
      {
        id: "google-rag",
        label: "RAG Prompt Assembler",
        concept: "Overview Summary",
        howItSupports: "Assembles and grounds the generation instructions strictly within retrieved source snippets, eliminating base model hallucinations.",
        x: 85,
        y: 20
      },
      {
        id: "google-two-phase",
        label: "Retrieval & Ranking",
        concept: "Passage Selection",
        howItSupports: "Applies a fast, cheap model first for raw recall, followed by a heavy cross-encoder rerank to choose precise citations to display.",
        x: 15,
        y: 65
      },
      {
        id: "google-cascade",
        label: "Cascade Inference Gate",
        concept: "Selective Triggering",
        howItSupports: "An ultra-cheap classification model reviews queries to decide if an generative summary is even worth the GPU execution cost.",
        x: 50,
        y: 65
      },
      {
        id: "google-distillation",
        label: "Distillation Pipeline",
        concept: "Fast, Economical Box",
        howItSupports: "Aggressively shrinks an expensive large LLM down to a specialized, smaller distilled model to run summaries at Google scale.",
        x: 85,
        y: 65
      }
    ]
  },
  {
    id: "whatsapp-meta",
    title: "WhatsApp / Meta AI",
    spectrumLabel: "GenAI at Scale",
    spectrumValue: 70,
    accentColor: "from-emerald-500 to-teal-400",
    intro: "A powerhouse GenAI assistant served free to billions.",
    frameText: "Analyzing how GPU architecture constraints, smart token engineering, memory optimizations, and semantic key caches can support massive concurrent query loads.",
    nodes: [
      {
        id: "meta-economics",
        label: "Token Economics",
        concept: "Amortized GPU Hours",
        howItSupports: "Optimizes cost-per-token constraints to make a free-to-use mass consumer assistant financially and logistically sustainable.",
        x: 15,
        y: 20
      },
      {
        id: "meta-tokenization",
        label: "Context Tokenization",
        concept: "Context Budget",
        howItSupports: "Controls chunk size, encoding maps, and boundary limits to optimize active context window costs on raw GPU memory.",
        x: 50,
        y: 20
      },
      {
        id: "meta-inference",
        label: "Server Optimizations",
        concept: "GPU Concurrency",
        howItSupports: "KV Caching and Continuous Batching aggregate individual token generations to saturate high-end GPU clusters uniformly.",
        x: 85,
        y: 20
      },
      {
        id: "meta-ttft",
        label: "TTFT (Streaming engine)",
        concept: "Time to First Token",
        howItSupports: "Streams the initial response packet instantly, reducing perceived user latency while the rest of the generation processes.",
        x: 15,
        y: 65
      },
      {
        id: "meta-semantic",
        label: "Semantic Caching",
        concept: "Cached Repetitions",
        howItSupports: "Serves prompt keys matching near-identical semantic queries without touching the core model, sparing massive compute resources.",
        x: 50,
        y: 65
      },
      {
        id: "meta-quantization",
        label: "Weight Quantization",
        concept: "Precision Squeeze",
        howItSupports: "Compresses 16-bit float parameters down to 8-bit or 4-bit formats, saving massive space so model loads fully in shared VRAM.",
        x: 85,
        y: 65
      }
    ]
  }
];

export const buildChallenges: ChallengeCard[] = [
  {
    id: "duolingo-tutor",
    title: "Duolingo Personalized Tutor",
    frontText: "Coordinate a classic predictive difficulty model and an LLM-powered tutor. Establish smart tiering to decide which engine generates explanations.",
    tags: ["Hybrid", "Cost-Tiering", "Routing"],
    difficulty: "Intermediate",
    bgAccent: "border-emerald-500 bg-emerald-950/20",
    specSheet: {
      modelType1: "Predictive ML Model (XGBoost)",
      modelType1Traits: "Cost: $0.0001 per call | Latency: ~5ms | Purpose: Computes student difficulty score dynamically.",
      modelType2: "Generative LLM (Tutor)",
      modelType2Traits: "Cost: $0.015 per call | Latency: ~1.2s | Purpose: Crafts natural conversational explanations.",
      failureMode: "System is in trouble if every simple quiz answer routes to the LLM tutor, bloating daily costs in hours. You must design a threshold-based caching gateway."
    }
  },
  {
    id: "spotify-ai-dj",
    title: "Spotify AI DJ pipeline",
    frontText: "Build a multi-stage real-time response pipeline: recommend item sequence, formulate LLM voice commentary, and execute Text-to-Speech (TTS).",
    tags: ["Multi-Stage Pipeline", "Latency Budgets", "Cold-Path Isolations"],
    difficulty: "Advanced",
    bgAccent: "border-cyan-500 bg-cyan-950/20",
    specSheet: {
      modelType1: "Collaborative Filtering / Vector DB Recs",
      modelType1Traits: "Cost: negligible | Latency: ~20ms | Purpose: Recalls 20 candidate songs for the session.",
      modelType2: "Generative Commentary + TTS Synth",
      modelType2Traits: "Cost: $0.02 per play | Latency: ~2.5s | Purpose: Generates voice audio dynamically.",
      failureMode: "Executing serial pipeline steps over the main music queue stalls the app and blows the latency budget. You must decouple LLM commentary to run on a warm pre-fetch buffer."
    }
  },
  {
    id: "gmail-compose",
    title: "Gmail Smart Compose Engine",
    frontText: "Handle generative autocompletion inside a tight sub-100ms SLO timeout, backed by a quick filter to decide if generation is even invoked.",
    tags: ["Hard <100ms SLO", "Gating Model", "Prefix Cache"],
    difficulty: "Expert",
    bgAccent: "border-pink-500 bg-pink-950/20",
    specSheet: {
      modelType1: "Gating Bi-Encoder Model",
      modelType1Traits: "Cost: $0.00001 per keystroke | Latency: ~3ms | Purpose: Filters whether the prefix triggers a high-probability suggestion.",
      modelType2: "Speculative Distilled Prompt LLM",
      modelType2Traits: "Cost: $0.001 per response | Latency: ~40ms | Purpose: Predictively completes sentences.",
      failureMode: "Invoking the full speculative LLM model on every stroke of the keyboard spikes costs to infinite, and easily crashes client UI thread. Requires tight cache-line mapping."
    }
  }
];

export const conceptCategories: ConceptCategory[] = [
  {
    categoryName: "Representation & Retrieval",
    items: [
      { id: "embeddings", name: "Embeddings Pipeline", teardownId: "google-overviews" },
      { id: "vector-db", name: "Vector DB & ANN Search", teardownId: "google-overviews" },
      { id: "rag", name: "Retrieval-Augmented Generation (RAG)", teardownId: "google-overviews" },
      { id: "two-phase", name: "Two-Phase Retrieval & Ranking", teardownId: "google-overviews" }
    ]
  },
  {
    categoryName: "Serving at Scale",
    items: [
      { id: "inference", name: "KV Caching & Continuous Batching", teardownId: "whatsapp-meta" },
      { id: "meta-ttft", name: "TTFT (Streaming Engine)", teardownId: "whatsapp-meta" },
      { id: "stripe-latency-slo", name: "Latency SLO (P95/P99)", teardownId: "stripe-radar" },
      { id: "meta-semantic", name: "Semantic Cache Optimization", teardownId: "whatsapp-meta" }
    ]
  },
  {
    categoryName: "AI Economics",
    items: [
      { id: "meta-economics", name: "AUM Token Economics", teardownId: "whatsapp-meta" },
      { id: "meta-tokenization", name: "Context Tokenization Units", teardownId: "whatsapp-meta" },
      { id: "google-distillation", name: "Distillation Pipelines", teardownId: "google-overviews" },
      { id: "meta-quantization", name: "Precision Weight Quantization", teardownId: "whatsapp-meta" },
      { id: "google-cascade", name: "Cascade / Funnel Inference", teardownId: "google-overviews" }
    ]
  },
  {
    categoryName: "Classic ML & Streaming Data",
    items: [
      { id: "stripe-classifier", name: "Classic Tabular Classifiers", teardownId: "stripe-radar" },
      { id: "stripe-feature-store", name: "Feature Stores", teardownId: "stripe-radar" },
      { id: "stripe-low-latency-cache", name: "Low-Latency Feature Cache", teardownId: "stripe-radar" },
      { id: "stripe-stream-processing", name: "Stream Event Ingestion", teardownId: "stripe-radar" }
    ]
  },
  {
    categoryName: "Staying Alive in Production",
    items: [
      { id: "stripe-drift-detection", name: "Drift Detection Retrain Loops", teardownId: "stripe-radar" },
      { id: "stripe-labeling-bottleneck", name: "Delayed Labeling Loops", teardownId: "stripe-radar" }
    ]
  }
];
