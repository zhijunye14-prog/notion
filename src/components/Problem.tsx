import React, { useState } from "react";
import { FileText, Table, Mail, CheckSquare, Image as ImageIcon, Sparkles, RefreshCw, AlertTriangle, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Problem() {
  const { language, t } = useLanguage();
  const [activeWorkflow, setActiveWorkflow] = useState<"standard" | "notion">("standard");
  const [dataFlowStep, setDataFlowStep] = useState(0);

  const workflowSteps = [
    {
      title: language === "en" ? "1. Create Creative Asset" : "1. 创建创意资产",
      app: language === "en" ? "Photoshop & Illustrator" : "Photoshop 和 Illustrator",
      icon: ImageIcon,
      description: language === "en" 
        ? "Designer produces vector mocks and brand files inside specialized applications." 
        : "设计师在专业应用中生产矢量效果图和品牌文件。",
      color: "border-blue-500 text-blue-500 bg-blue-50/10",
    },
    {
      title: language === "en" ? "2. Copy/Convert and Export" : "2. 复制/转换与导出",
      app: language === "en" ? "Manual Asset Pipeline" : "人工资产交付线",
      icon: RefreshCw,
      description: language === "en" 
        ? "Convert high-quality vectors with loose exports. Lose fidelity, rename to final_final_v2.png." 
        : "转换高质量的矢量图，产生零散的文件。这导致保真度丢损，并不断重命名为 final_final_v2.png。",
      color: "border-amber-500 text-amber-500 bg-amber-50/10",
    },
    {
      title: language === "en" ? "3. Prepare Data Context" : "3. 准备数据上下文",
      app: language === "en" ? "Excel Spreadsheets" : "Excel 电子表格",
      icon: Table,
      description: language === "en" 
        ? "Calculate tables, pricing projections, and task breakdowns in isolated tables." 
        : "在孤立的数据表格中计算报表、价格预测和任务细化。",
      color: "border-emerald-500 text-emerald-500 bg-emerald-50/10",
    },
    {
      title: language === "en" ? "4. Consolidate and Compose" : "4. 整合与排版撰写",
      app: language === "en" ? "Microsoft Word Document" : "微软 Word 文档",
      icon: FileText,
      description: language === "en" 
        ? "Copy-paste table strings and static image attachments into standard .docx layouts." 
        : "复制并粘贴表格文本，以及把静态图片附件塞进标准的 .docx 排版布局中。",
      color: "border-indigo-500 text-indigo-500 bg-indigo-50/10",
    },
    {
      title: language === "en" ? "5. Deliver and Review" : "5. 交付与审阅",
      app: language === "en" ? "Gmail / Email Attachments" : "Gmail 和 邮件附件形式",
      icon: Mail,
      description: language === "en" 
        ? "Send documents around via static attachments. Edits require repeating the entire flow." 
        : "通过静态附件传来传去。每次小修改都必须把整个流程不厌其烦地重跑一遍。",
      color: "border-rose-500 text-rose-500 bg-rose-50/10",
    },
  ];

  return (
    <section id="problem" className="slide-section py-24 px-6 md:px-16 lg:px-24 bg-white border-t border-gray-100 flex flex-col justify-between">
      {/* Slide Eyebrow Headers styling matches a clean slide deck */}
      <div className="w-full max-w-6xl mx-auto">
        <span className="font-mono text-xs font-bold text-[#B5B5B5] tracking-widest block mb-4 uppercase">
          {t.problemEyebrow}
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-[#FF6B52] max-w-4xl leading-tight">
          {t.problemTitle}
        </h2>
        
        <p className="font-serif italic text-xl md:text-2xl text-gray-500 mt-6 max-w-3xl font-light">
          {t.problemQuote}
        </p>
      </div>

      {/* Main Core View: Sighed Applications and Workflow interactive comparative demonstration */}
      <div className="max-w-6xl mx-auto w-full my-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Interactive Diagram or Workspace Pain point simulator */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex bg-gray-50 p-1 border border-gray-200 inline-flex rounded-[4px] select-none mb-4 animate-fade-in">
            <button
              onClick={() => { setActiveWorkflow("standard"); setDataFlowStep(0); }}
              className={`px-4 py-2 font-mono text-xs cursor-pointer rounded-[2px] transition-all ${
                activeWorkflow === "standard"
                  ? "bg-white text-black border border-gray-200 font-semibold"
                  : "text-[#B5B5B5] hover:text-black"
               }`}
            >
              {t.activeSilos}
            </button>
            <button
              onClick={() => { setActiveWorkflow("notion"); setDataFlowStep(0); }}
              className={`px-4 py-2 font-mono text-xs cursor-pointer rounded-[2px] transition-all ${
                activeWorkflow === "notion"
                  ? "bg-[#FF6B52]/15 text-[#FF6B52] border border-[#FF6B52]/20 font-semibold"
                  : "text-[#B5B5B5] hover:text-black"
              }`}
            >
              {t.notionAlternative}
            </button>
          </div>

          <div className="bg-white border border-gray-200 p-8 min-h-[380px] flex flex-col justify-between relative overflow-hidden rounded-[4px]">
            {activeWorkflow === "standard" ? (
              <>
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#FF6B52] uppercase tracking-widest mb-3">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{t.multiAppTrap}</span>
                  </div>
                  
                  <h4 className="font-sans text-lg font-bold text-[#1A1A1A]">
                    {workflowSteps[dataFlowStep].title}
                  </h4>
                  <p className="font-mono text-xs text-[#B5B5B5] mt-1">
                    {t.systemHub}: <span className="text-[#1A1A1A] font-semibold">{workflowSteps[dataFlowStep].app}</span>
                  </p>
                  <p className="font-sans text-sm text-[#555555] mt-3 leading-relaxed">
                    {workflowSteps[dataFlowStep].description}
                  </p>
                </div>

                {/* Simulated Steps Slider Indicator */}
                <div className="grid grid-cols-5 gap-3 mt-6">
                  {workflowSteps.map((step, idx) => {
                    const StepIcon = step.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => setDataFlowStep(idx)}
                        className={`p-3 border flex flex-col items-center justify-center gap-1.5 transition-all text-center group cursor-pointer rounded-[4px] ${
                          dataFlowStep === idx
                            ? "border-[#FF6B52] bg-[#FF6B52]/5 text-black"
                            : "border-gray-200 text-[#CCCCCC] hover:border-gray-400 hover:text-black"
                        }`}
                      >
                        <StepIcon className="w-4 h-4" />
                        <span className="font-sans text-[9px] uppercase tracking-wider font-semibold block hidden sm:inline">
                          {language === "zh" ? `第 ${idx + 1} 步` : `Step ${idx + 1}`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-[11px] font-mono text-[#CCCCCC]">
                  <span>{t.workTrapped}</span>
                  <button
                    onClick={() => setDataFlowStep((prev) => (prev + 1) % workflowSteps.length)}
                    className="flex items-center gap-1 text-[#FF6B52] hover:underline cursor-pointer"
                  >
                    <span>{t.nextStepBtn}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col justify-between h-full flex-1">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#FF6B52] uppercase tracking-widest mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.unifiedWorkspace}</span>
                  </div>

                  <h4 className="font-sans text-xl font-bold text-[#1A1A1A]">
                    {t.oneEnvironment}
                  </h4>
                  <p className="font-sans text-sm text-[#555555] mt-4 leading-relaxed space-y-3">
                    <span>
                      {t.advantageBody1}
                      <strong className="text-[#FF6B52] font-semibold font-mono text-xs border border-[#FF6B52]/20 bg-[#FF6B52]/5 px-1 py-0.5 rounded">{t.sameCanvas}</strong>
                      {t.advantageBody2}
                    </span>
                  </p>
                </div>

                <div className="border border-[#FF6B52]/20 bg-[#FF6B52]/5 p-4 mt-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#FF6B52] text-white flex items-center justify-center font-bold text-sm select-none">
                        N
                      </div>
                      <div>
                        <div className="font-sans text-xs font-bold text-[#1A1A1A]">{t.advantageTitle}</div>
                        <div className="font-mono text-[10px] text-gray-500">{t.advantageSub}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] uppercase text-[#FF6B52] font-bold">{t.velocity100x}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Static bullet descriptors matching original slides */}
        <div className="lg:col-span-5 space-y-8 lg:pl-6">
          <div className="space-y-2">
            <span className="font-mono text-[10px] text-[#CCCCCC] tracking-widest uppercase block">
              {language === "zh" ? "痛点透视" : "THE PAIN POINT"}
            </span>
            <h3 className="font-sans text-2xl font-bold text-black tracking-tight leading-snug">
              {language === "zh" ? (
                <>在今天，用户被 <span className="text-[#FF6B52]">禁锢</span> 在狭窄的垂直功能块中。</>
              ) : (
                <>Today, users are <span className="text-[#FF6B52]">pigeon-holed</span> into narrow verticals.</>
              )}
            </h3>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="font-mono text-base font-bold text-[#FF6B52] border-r border-[#FF6B52]/30 pr-3 h-fit">01</span>
              <div>
                <h5 className="font-sans text-sm font-bold text-black uppercase tracking-wide">{t.staticDocsTitle}</h5>
                <p className="font-sans text-xs text-[#555555] mt-1 leading-relaxed">
                  {t.staticDocsDesc}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-mono text-base font-bold text-[#FF6B52] border-r border-[#FF6B52]/30 pr-3 h-fit">02</span>
              <div>
                <h5 className="font-sans text-sm font-bold text-black uppercase tracking-wide">{t.fragmentedToolsTitle}</h5>
                <p className="font-sans text-xs text-[#555555] mt-1 leading-relaxed">
                  {t.fragmentedToolsDesc}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-mono text-base font-bold text-[#FF6B52] border-r border-[#FF6B52]/30 pr-3 h-fit">03</span>
              <div>
                <h5 className="font-sans text-sm font-bold text-black uppercase tracking-wide">{t.noCustomizationTitle}</h5>
                <p className="font-sans text-xs text-[#555555] mt-1 leading-relaxed">
                  {t.noCustomizationDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
