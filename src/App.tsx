import React from "react";
import VerticalRail from "./components/VerticalRail";
import TopBanner from "./components/TopBanner";
import HeroIntro from "./components/HeroIntro";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import ShiftSection from "./components/ShiftSection";
import FlowSection from "./components/FlowSection";
import ConceptsSection from "./components/ConceptsSection";
import WalkawaySection from "./components/WalkawaySection";
import TeardownsSection from "./components/TeardownsSection";
import BuildSection from "./components/BuildSection";
import WhoForSection from "./components/WhoForSection";
import LogisticsSection from "./components/LogisticsSection";
import AboutSection from "./components/AboutSection";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">

      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[35%] right-10 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-10 w-[500px] h-[500px] rounded-full bg-rose-500/5 blur-[130px] pointer-events-none z-0" />

      {/* Co-branded logo banner */}
      <TopBanner />

      {/* Navigation progress rail (hidden on mobile) */}
      <VerticalRail />

      <main className="relative z-10 pt-16">
        {/* Hero: AI for Architects */}
        <HeroIntro />

        {/* 1. Should you reach for GenAI by default? */}
        <HeroSection />

        {/* 2. Why do AI systems that demo well go broke in production? */}
        <ProblemSection />

        {/* 3. What does the architect actually own? */}
        <ShiftSection />

        {/* 4. How does the workshop take you from concepts to a working build? */}
        <FlowSection />

        {/* 5. Which concepts will you learn — and where does each earn its place? */}
        <ConceptsSection />

        {/* 6. What will you walk away able to do? */}
        <WalkawaySection />

        {/* 7. How are the AI products you use every day actually built? */}
        <TeardownsSection />

        {/* 8. Can you design and build one of these systems yourself? */}
        <BuildSection />

        {/* 9. Is this workshop built for you? */}
        <WhoForSection />

        {/* 10. What's the format, and what's expected of you? */}
        <LogisticsSection />

        {/* 11. Who's teaching this, and why? */}
        <AboutSection />
      </main>

    </div>
  );
}
