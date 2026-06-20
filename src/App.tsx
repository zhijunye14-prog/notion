/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LanguageProvider } from "./context/LanguageContext";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import SolutionDiagram from "./components/SolutionDiagram";
import ProductDemo from "./components/ProductDemo";
import MarketStats from "./components/MarketStats";
import ProcessWorkflows from "./components/ProcessWorkflows";
import BetaCTA from "./components/BetaCTA";

export default function App() {
  return (
    <LanguageProvider>
      <div className="bg-white text-[#1A1A1A] font-sans antialiased selection:bg-[#FF6B52]/20 selection:text-[#FF6B52]">
        {/* Narrative Outline Progress Line at the very top */}
        <div className="fixed top-0 left-0 right-0 h-1 bg-gray-100 z-50 pointer-events-none">
          <div className="h-full bg-[#FF6B52] transition-all duration-300" style={{ width: "100%" }}></div>
        </div>

        {/* Full-page snap scroll container */}
        <div
          id="page-scroll"
          className="fixed inset-0 overflow-y-auto snap-y snap-mandatory scroll-smooth hide-scrollbar"
        >
          <Hero />
          <Problem />
          <SolutionDiagram />
          <ProductDemo />
          <MarketStats />
          <ProcessWorkflows />
          <BetaCTA />
        </div>
      </div>
    </LanguageProvider>
  );
}

