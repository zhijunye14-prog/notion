import React, { useState } from "react";
import { User, Users, Info, ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function MarketStats() {
  const { language, t } = useLanguage();
  const [hoveredAudience, setHoveredAudience] = useState<"dev" | "knowledge" | "internet" | null>(null);

  // Generate repeating arrays for the visual icon representation
  // Let's draw 200 total icons:
  // 2 are Developers (Coral)
  // 78 are Knowledge Workers (Deep Black)
  // 120 are general Internet Users (Light Gray)
  const totalIcons = 200;
  const devCount = 2;
  const knowledgeCount = 78;

  const getIconColor = (index: number) => {
    if (index < devCount) {
      if (hoveredAudience === "dev") return "text-[#FF6B52] scale-125 z-10";
      return "text-[#FF6B52]";
    }
    if (index < devCount + knowledgeCount) {
      if (hoveredAudience === "knowledge") return "text-[#1A1A1A] scale-110 z-10";
      return "text-[#1A1A1A]";
    }
    if (hoveredAudience === "internet") return "text-[#CCCCCC] scale-110 z-10";
    return "text-gray-200"; // default light-gray
  };

  const marketSegments = [
    {
      title: language === "zh" ? "画图/设计工具市场" : "Design Tools",
      size: "$500M",
      comment: language === "zh" ? "用户痛点拉力大！" : "Get traction!",
      isHighlighted: true,
      description: language === "zh" ? "视觉排版、各种 Block 块积木和自定义主板模板的核心主战场。" : "Immediate focus for visual layout, block elements, and template builders."
    },
    {
      title: language === "zh" ? "云托管与建站工具" : "Web Hosting",
      size: "$2B - $3B",
      comment: language === "zh" ? "统合托管及服务器配线" : "Centralized hosting & plumbing",
      description: language === "zh" ? "为广大非程序员提供即刻生效的零服务器云部署分发能力。" : "Providing instantaneous zero-config cloud deployments."
    },
    {
      title: language === "zh" ? "传统办公/文档协同" : "Office / Docs",
      size: "$22B+",
      comment: language === "zh" ? "核心办公通用界面" : "The knowledge interface",
      description: language === "zh" ? "用极其精密的中央自同步维基，彻底颠覆现行各种支离破碎割裂的文档应用。" : "Replacing disjointed document structures with centralized wikis."
    },
    {
      title: language === "zh" ? "企业管理/SaaS大盘" : "Enterprise / SaaS",
      size: "$120B+ / $14B",
      comment: language === "zh" ? "行业最广，痛点深沉" : "Huge market, lots of pain",
      isHighlighted: true,
      description: language === "zh" ? "数以万计深受其害的职场主管，正极度渴望能有一种极高可玩性的自我定制系统。" : "Pigeon-holed managers seek customizable collaborative environments."
    },
    {
      title: language === "zh" ? "自主创作者应用市场" : "Software Marketplace",
      size: language === "zh" ? "全新未开拓蓝海" : "NEW",
      comment: language === "zh" ? "彻底更迭软件缔造生态" : "Change how we create software",
      isHighlighted: true,
      description: language === "zh" ? "依靠去中心化、灵活的第三方微型积木套件的分成循环经济，打破以往分工体制。" : "Division of labor through a custom micro-widgets economy."
    }
  ];

  return (
    <section id="markets" className="slide-section py-24 px-6 md:px-16 lg:px-24 bg-white border-t border-gray-100 flex flex-col justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <span className="font-mono text-xs font-bold text-[#B5B5B5] tracking-widest block mb-4 uppercase">
          {t.marketEyebrow}
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-[#1A1A1A] max-w-4xl leading-tight">
          {t.marketTitle}
        </h2>
        <p className="font-serif italic text-base text-gray-500 mt-2 max-w-xl font-light">
          {t.marketQuote}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-16 items-start">
          
          {/* Left Column: Visual Audience Scale (Icon Grid) */}
          <div className="lg:col-span-6 bg-[#FCFCFC] border border-gray-200 p-8 rounded-lg">
            <span className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-4">
              {t.audienceComposition}
            </span>

            {/* Micro-interactive triggers */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onMouseEnter={() => setHoveredAudience("dev")}
                onMouseLeave={() => setHoveredAudience(null)}
                className={`flex items-center gap-2 p-2 border text-left flex-1 cursor-pointer transition-all rounded-[4px] ${
                  hoveredAudience === "dev" ? "border-[#FF6B52] bg-[#FF6B52]/5" : "border-gray-100"
                }`}
              >
                <div className="w-3 h-3 rounded-full bg-[#FF6B52]"></div>
                <div>
                  <div className="font-sans text-xs font-bold text-[#FF6B52]">{t.devCountText}</div>
                  <div className="font-mono text-[9px] text-gray-400">{t.devSubText}</div>
                </div>
              </button>

              <button
                onMouseEnter={() => setHoveredAudience("knowledge")}
                onMouseLeave={() => setHoveredAudience(null)}
                className={`flex items-center gap-2 p-2 border text-left flex-1 cursor-pointer transition-all rounded-[4px] ${
                  hoveredAudience === "knowledge" ? "border-black bg-gray-50" : "border-gray-100"
                }`}
              >
                <div className="w-3 h-3 rounded-full bg-black"></div>
                <div>
                  <div className="font-sans text-xs font-bold text-black">{t.knowledgeCountText}</div>
                  <div className="font-mono text-[9px] text-gray-400">{t.knowledgeSubText}</div>
                </div>
              </button>

              <button
                onMouseEnter={() => setHoveredAudience("internet")}
                onMouseLeave={() => setHoveredAudience(null)}
                className={`flex items-center gap-2 p-2 border text-left flex-1 cursor-pointer transition-all rounded-[4px] ${
                  hoveredAudience === "internet" ? "border-gray-400 bg-gray-50" : "border-gray-100"
                }`}
              >
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <div>
                  <div className="font-sans text-xs font-bold text-gray-505 text-gray-500">{t.internetCountText}</div>
                  <div className="font-mono text-[9px] text-gray-400">{t.internetSubText}</div>
                </div>
              </button>
            </div>

            {/* Silhouette grid rendering */}
            <div className="relative pt-2">
              <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 justify-center items-center select-none">
                {Array.from({ length: totalIcons }).map((_, index) => (
                  <div key={index} className="flex justify-center">
                    <User
                      className={`w-3 h-3 md:w-3.5 md:h-3.5 transition-all duration-300 ${getIconColor(index)}`}
                      strokeWidth={3}
                    />
                  </div>
                ))}
              </div>

              {/* Grid outline markers */}
              <div className="mt-6 flex justify-between items-center text-[10px] font-mono text-[#B5B5B5]">
                <span>{t.totalGridSegment}</span>
                <span>{t.eachSymbol}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Markets Segment Slider / Table */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-widest block">
              {t.marketOppBreakdown}
            </span>

            <div className="space-y-4">
              {marketSegments.map((segment, index) => (
                <div
                  key={index}
                  className="group border-b border-gray-100 pb-4 flex flex-col justify-between hover:border-gray-300 transition-colors"
                >
                  <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#B5B5B5]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4 className="font-sans text-base font-extrabold text-[#1A1A1A]">
                        {segment.title}
                      </h4>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-sm font-extrabold text-black">
                        {segment.size}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-1.5 select-none pl-6 text-xs text-gray-500">
                    <p className="max-w-sm">{segment.description}</p>
                    <span className={`font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 font-bold rounded-[2px] ${
                      segment.isHighlighted 
                        ? "text-[#FF6B52] bg-[#FF6B52]/5" 
                        : "text-[#B5B5B5] bg-gray-50"
                    }`}>
                      {segment.comment}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-[#FF6B52]/20 bg-[#FF6B52]/5 p-4 mt-6 rounded-[2px]">
              <span className="font-mono text-[10px] font-bold text-[#FF6B52] uppercase block mb-1">
                {t.bottomLineTitle}
              </span>
              <p className="font-sans text-xs text-[#1A1A1A] leading-relaxed">
                {t.bottomLineDesc}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
