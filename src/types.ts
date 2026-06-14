export interface NodeHotspot {
  id: string;
  label: string;
  concept: string;
  howItSupports: string;
  x: number; // percentage alignment
  y: number; // percentage alignment
}

export interface TeardownProduct {
  id: string;
  title: string;
  spectrumLabel: string; // 'Classic ML' | 'Hybrid' | 'Pure GenAI'
  spectrumValue: number; // 0 (left) to 100 (right)
  intro: string;
  frameText: string;
  accentColor: string;
  nodes: NodeHotspot[];
}

export interface ChallengeCard {
  id: string;
  title: string;
  frontText: string;
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  bgAccent: string;
  specSheet: {
    modelType1: string;
    modelType1Traits: string;
    modelType2: string;
    modelType2Traits: string;
    failureMode: string;
  };
}

export interface ConceptItem {
  id: string;
  name: string;
  teardownId: string; // Stripe Radar, Google AI Overviews, etc.
}

export interface ConceptCategory {
  categoryName: string;
  items: ConceptItem[];
}
