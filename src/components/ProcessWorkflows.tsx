import React, { useState } from "react";
import { ArrowRight, MoveUpRight, HelpCircle, GitCommit, Target, RefreshCw } from "lucide-react";
import { useFullPageScroll } from "../context/FullPageContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProcessWorkflows() {
  const { language, t } = useLanguage();
  const { goToSection } = useFullPageScroll();
  const [workflowTab, setWorkflowTab] = useState<"design" | "economy" | "roadmap">("design");

  return (
    <section id="workflows" className="slide-section py-24 px-6 md:px-16 lg:px-24 bg-white border-t border-gray-100 flex flex-col justify-center select-none">
      <div className="w-full max-w-6xl mx-auto">
        <span className="font-mono text-xs font-bold text-[#B5B5B5] tracking-widest block mb-4 uppercase">
          {t.workflowEyebrow}
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-[#1A1A1A] max-w-4xl leading-tight">
          {t.workflowTitle}
        </h2>
        <p className="font-sans text-sm text-[#B5B5B5] mt-4 max-w-xl font-light">
          {t.workflowSub}
        </p>

        {/* Tab selection */}
        <div className="flex border-b border-gray-200 mt-12 mb-8 text-xs font-mono">
          <button
            onClick={() => setWorkflowTab("design")}
            className={`pb-4 px-6 relative cursor-pointer border-b-2 hover:text-black font-semibold uppercase tracking-wider ${
              workflowTab === "design" ? "border-[#FF6B52] text-black" : "border-transparent text-[#B5B5B5]"
            }`}
          >
            {t.tab1Label}
          </button>
          <button
            onClick={() => setWorkflowTab("economy")}
            className={`pb-4 px-6 relative cursor-pointer border-b-2 hover:text-black font-semibold uppercase tracking-wider ${
              workflowTab === "economy" ? "border-[#FF6B52] text-black" : "border-transparent text-[#B5B5B5]"
            }`}
          >
            {t.tab2Label}
          </button>
          <button
            onClick={() => setWorkflowTab("roadmap")}
            className={`pb-4 px-6 relative cursor-pointer border-b-2 hover:text-black font-semibold uppercase tracking-wider ${
              workflowTab === "roadmap" ? "border-[#FF6B52] text-black" : "border-transparent text-[#B5B5B5]"
            }`}
          >
            {t.tab3Label}
          </button>
        </div>

        {/* Tab contents */}
        <div className="min-h-[400px] border border-gray-200 p-8 md:p-12 bg-white flex flex-col justify-between rounded-[4px]">
          
          {/* Tab 1: Designer Workflow */}
          {workflowTab === "design" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-1">
              
              {/* Today's painful design loop */}
              <div>
                <span className="font-mono text-[9px] text-[#FF6B52] font-bold uppercase tracking-widest block mb-4">
                  {t.painfulWorkflow}
                </span>
                
                <div className="bg-[#FAF9F8] border border-gray-100 p-8 h-72 flex flex-col justify-center items-center relative overflow-hidden rounded-[2px]">
                  <div className="relative w-full max-w-sm flex flex-col justify-between h-full py-4 font-mono text-xs text-gray-500">
                    
                    {/* Top Row: Designers */}
                    <div className="flex justify-center">
                      <div className="border border-black bg-white text-black px-4 py-1.5 font-bold uppercase select-none rounded shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                        {language === 'zh' ? '视觉设计师' : 'Designers'}
                      </div>
                    </div>

                    {/* Mid connector lines using styled SVGs or simple absolute lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-gray-300 fill-none" strokeWidth={1}>
                      {/* Left: Designers -> Clients */}
                      <path d="M150,55 L90,140" markerEnd="url(#arrow)" />
                      {/* Right: Designers -> Developers */}
                      <path d="M220,55 L280,140" markerEnd="url(#arrow)" />
                      
                      <defs>
                        <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 0 L 10 5 L 0 10 z" fill="#B5B5B5" />
                        </marker>
                      </defs>
                    </svg>

                    <div className="absolute top-1/3 left-4 text-[9px] uppercase font-semibold text-gray-400">
                      {t.imagesMockExports}
                    </div>

                    <div className="absolute top-1/3 right-4 text-[9px] uppercase font-semibold text-gray-400 text-right">
                      {t.finalCodedOutputs}
                    </div>

                    {/* Bottom Row: Clients & Developers */}
                    <div className="flex justify-between items-center px-4">
                      <div className="bg-white border border-gray-200 px-3 py-1 uppercase text-[11px] rounded-[2px]">
                        {language === 'zh' ? '客户主管' : 'Clients'}
                      </div>
                      <div className="bg-white border border-gray-200 px-3 py-1 uppercase text-[11px] rounded-[2px]">
                        {language === 'zh' ? '软件开发商' : 'Developers'}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="font-sans text-xs text-gray-500 mt-4 leading-relaxed text-center italic">
                  {t.doubleEffort}
                </p>
              </div>

              {/* Notion single environment alternative */}
              <div>
                <span className="font-mono text-[9px] text-[#FF6B52] font-bold uppercase tracking-widest block mb-4">
                  {t.oneEnvNoDevs}
                </span>

                <div className="bg-white border border-dashed border-[#FF6B52]/40 p-8 h-72 flex flex-col justify-center items-center relative overflow-hidden rounded-[2px]">
                  <div className="relative w-full max-w-sm flex flex-col justify-between h-full py-4 font-mono text-xs text-gray-500">
                    
                    {/* Designers top */}
                    <div className="flex justify-center">
                      <div className="border border-[#FF6B52] bg-[#FF6B52]/5 text-[#FF6B52] px-4 py-1.5 font-bold uppercase select-none rounded shadow-[2px_2px_0px_0px_rgba(255,107,82,1)]">
                        {language === 'zh' ? '设计师团队' : 'Designers'}
                      </div>
                    </div>

                    {/* Thin single link node */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-[#FF6B52] fill-none" strokeWidth={1}>
                      <path d="M190,55 L190,140" markerEnd="url(#arrow-coral)" strokeDasharray="3,3" />
                      <defs>
                        <marker id="arrow-coral" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF6B52" />
                        </marker>
                      </defs>
                    </svg>

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 py-1 border border-gray-200 rounded text-[9px] text-black font-semibold text-center leading-tight whitespace-pre-line shadow-sm">
                      {t.commOutputsUnified}
                    </div>

                    {/* Clients bottom */}
                    <div className="flex justify-center">
                      <div className="bg-black border border-black text-white px-4 py-1.5 font-bold uppercase select-none rounded">
                        {language === 'zh' ? '商业客户' : 'Clients'}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="font-sans text-xs text-gray-500 mt-4 leading-relaxed text-center italic">
                  {t.oneEnvBetter}
                </p>
              </div>

            </div>
          )}

          {/* Tab 2: Marketplace Economics */}
          {workflowTab === "economy" && (
            <div className="flex-grow flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-2">
                  {t.marketEconomyTitle}
                </span>
                <h4 className="font-sans text-xl font-bold text-black max-w-2xl">
                  {t.economySub}
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-8 items-center text-center">
                  <div className="border border-gray-100 p-6 bg-gray-50/50 rounded-[4px]">
                    <span className="font-mono text-xs text-gray-400 uppercase tracking-wider block">{t.endUserPays}</span>
                    <strong className="block text-3xl font-extrabold text-black font-mono my-2">$5</strong>
                    <p className="font-sans text-[11px] text-gray-400">{t.endUserPaysDesc}</p>
                  </div>
                  
                  <div className="text-[#FF6B52] font-semibold font-mono text-xs">
                    {t.tracksUsage}
                    <div className="h-px w-12 bg-[#FF6B52]/30 mx-auto my-2 hidden sm:block"></div>
                    →
                  </div>

                  <div className="border border-[#FF6B52]/20 p-6 bg-[#FF6B52]/5 rounded sm:col-span-2 rounded-[4px]">
                    <span className="font-mono text-xs text-[#FF6B52] uppercase tracking-wider block">{t.distributingRevenue}</span>
                    <div className="grid grid-cols-3 gap-2 mt-4 text-xs font-mono">
                      <div className="bg-white border p-2 rounded-[2px]">
                        <div className="font-bold text-black">$2</div>
                        <div className="text-[9px] text-gray-400">{t.tasksBuild}</div>
                      </div>
                      <div className="bg-white border p-2 rounded-[2px]">
                        <div className="font-bold text-black">$1</div>
                        <div className="text-[9px] text-gray-400">{t.budgetSheet}</div>
                      </div>
                      <div className="bg-white border p-2 rounded-[2px]">
                        <div className="font-bold text-gray-400">0</div>
                        <div className="text-[9px] text-gray-400">{t.freeWiki}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-3xl">
                  {t.rinseRepeatSaaS}
                </p>
              </div>
            </div>
          )}

          {/* Tab 3: Roadmap timing */}
          {workflowTab === "roadmap" && (
            <div className="flex-grow flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-2">
                  {t.roadmap18moTitle}
                </span>
                
                {/* Horizontal Gantt chart/Timeline */}
                <div className="mt-12 relative pb-4">
                  {/* Timeline Line */}
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2"></div>
                  
                  <div className="grid grid-cols-4 gap-4 relative z-10 select-none">
                    <div className="bg-white border border-gray-200 p-4 rounded text-center group hover:border-[#FF6B52] transition-colors rounded-[3px]">
                      <span className="font-mono text-[10px] text-gray-400 font-bold block mb-1">{t.month0}</span>
                      <h5 className="font-sans text-xs font-bold text-black">{t.month0Title}</h5>
                      <span className="w-1.5 h-1.5 rounded-full bg-black block mx-auto my-3 group-hover:bg-[#FF6B52]"></span>
                      <p className="font-sans text-[9px] text-gray-400">{t.month0Desc}</p>
                    </div>

                    <div className="bg-white border border-gray-200 p-4 rounded text-center group hover:border-[#FF6B52] transition-colors rounded-[3px]">
                      <span className="font-mono text-[10px] text-gray-400 font-bold block mb-1">{t.month1}</span>
                      <h5 className="font-sans text-xs font-bold text-black">{t.month1Title}</h5>
                      <span className="w-1.5 h-1.5 rounded-full bg-black block mx-auto my-3 group-hover:bg-[#FF6B52]"></span>
                      <p className="font-sans text-[9px] text-gray-400">{t.month1Desc}</p>
                    </div>

                    <div className="bg-white border border-[#FF6B52] p-4 rounded text-center group relative shadow-[-2px_2px_0px_0px_rgba(255,107,82,1)] rounded-[3px]">
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF6B52] text-white text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase font-bold text-[7px] tracking-wide whitespace-nowrap">
                        {t.betaMilestone}
                      </span>
                      <span className="font-mono text-[10px] text-[#FF6B52] font-bold block mb-1">{t.month2}</span>
                      <h5 className="font-sans text-xs font-bold text-black">{t.month2Title}</h5>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B52] block mx-auto my-3"></span>
                      <p className="font-sans text-[9px] text-[#FF6B52] font-bold">{t.month2Desc}</p>
                    </div>

                    <div className="bg-white border border-gray-200 p-4 rounded text-center group hover:border-[#FF6B52] transition-colors rounded-[3px]">
                      <span className="font-mono text-[10px] text-gray-400 font-bold block mb-1">{t.month3}</span>
                      <h5 className="font-sans text-xs font-bold text-black">{t.month3Title}</h5>
                      <span className="w-1.5 h-1.5 rounded-full bg-black block mx-auto my-3 group-hover:bg-[#FF6B52]"></span>
                      <p className="font-sans text-[9px] text-gray-400">{t.month3Desc}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-gray-100 pt-6 gap-4 text-xs font-mono text-[#B5B5B5]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B52]"></span>
                  <span>{t.buildingToward}</span>
                </div>
                <button
                  onClick={() => goToSection("cta")}
                  className="text-black font-semibold hover:text-[#FF6B52] transition-colors flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <span>{t.requestBetaInvite}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
