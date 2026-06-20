import React, { useState } from "react";
import { Laptop, Hammer, Database, Layers, ShoppingBag, Terminal, CheckCircle2, Plus, GripVertical, Trash } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface LayerData {
  index: number;
  label: string;
  shortDesc: string;
  tagline: string;
  points: string[];
  interactiveDemoType: "web" | "editor" | "database" | "lego" | "marketplace";
}

export default function SolutionDiagram() {
  const { language, t } = useLanguage();
  const [activeLayer, setActiveLayer] = useState<number>(3); // "LEGO for Software" default

  const layers: LayerData[] = [
    {
      index: 4,
      label: t.layers[4].label,
      shortDesc: t.layers[4].desc,
      tagline: t.layers[4].tagline,
      points: [
        t.layers[4].p1,
        t.layers[4].p2,
        t.layers[4].p3,
      ],
      interactiveDemoType: "marketplace"
    },
    {
      index: 3,
      label: t.layers[3].label,
      shortDesc: t.layers[3].desc,
      tagline: t.layers[3].tagline,
      points: [
        t.layers[3].p1,
        t.layers[3].p2,
        t.layers[3].p3,
      ],
      interactiveDemoType: "lego"
    },
    {
      index: 2,
      label: t.layers[2].label,
      shortDesc: t.layers[2].desc,
      tagline: t.layers[2].tagline,
      points: [
        t.layers[2].p1,
        t.layers[2].p2,
        t.layers[2].p3,
      ],
      interactiveDemoType: "database"
    },
    {
      index: 1,
      label: t.layers[1].label,
      shortDesc: t.layers[1].desc,
      tagline: t.layers[1].tagline,
      points: [
        t.layers[1].p1,
        t.layers[1].p2,
        t.layers[1].p3,
      ],
      interactiveDemoType: "editor"
    },
    {
      index: 0,
      label: t.layers[0].label,
      shortDesc: t.layers[0].desc,
      tagline: t.layers[0].tagline,
      points: [
        t.layers[0].p1,
        t.layers[0].p2,
        t.layers[0].p3,
      ],
      interactiveDemoType: "web"
    }
  ];

  // Mini-sandbox data for Layers with bilingual support built-in
  const [blocks, setBlocks] = useState([
    { id: "b1", type: "header", textEn: "Product Launch Wiki", textZh: "产品发布维基说明书" },
    { id: "b2", type: "text", textEn: "Welcome to the central launchboard. We assemble Lego blocks below.", textZh: "欢迎来到本中央主板。在下方点击拼装自定义软件乐高块。" },
    { id: "b3", type: "todo", textEn: "Complete private beta roadmap draft", textZh: "完成产品首发私测内测路线图草稿", checked: true },
    { id: "b4", type: "todo", textEn: "Verify pre-seed stats represent real populations", textZh: "核算校验种子前融资受众指标的样本真实度", checked: false },
  ]);

  const toggleTodo = (id: string) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, checked: !b.checked } : b));
  };

  const addBlock = (type: string) => {
    const textEn = type === "header" ? "New Section Heading" : type === "todo" ? "New Task Todo" : "This is a clean paragraph block.";
    const textZh = type === "header" ? "新区块标题" : type === "todo" ? "新待办业务子项" : "这是一段未格式化的纯文本内容。";
    setBlocks([...blocks, { id: Date.now().toString(), type, textEn, textZh, checked: false }]);
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  // Database layer state with bilingual client description
  const [rows, setRows] = useState([
    { id: 1, clientEn: "Acme Corp", clientZh: "极点科创集团", statusEn: "Active", statusZh: "进行中", leadEn: "Terry", leadZh: "铁柱", budget: "$12,400" },
    { id: 2, clientEn: "AeroSpace Lab", clientZh: "联合航空物理实验室", statusEn: "Review", statusZh: "评估中", leadEn: "Ivan", leadZh: "海平", budget: "$45,000" },
    { id: 3, clientEn: "Gil Venture", clientZh: "吉尔风险资本", statusEn: "Proposed", statusZh: "提案阶段", leadEn: "Elad", leadZh: "埃拉德", budget: "$8,500" },
  ]);

  const addRow = () => {
    setRows([...rows, {
      id: Date.now(),
      clientEn: "New Partner Ltd",
      clientZh: "新伙伴数智科技",
      statusEn: "Proposed",
      statusZh: "预研案",
      leadEn: "User",
      leadZh: "协作者",
      budget: "$2,000"
    }]);
  };

  return (
    <section id="solution" className="slide-section py-24 px-6 md:px-16 lg:px-24 bg-white border-t border-gray-100 flex flex-col justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <span className="font-sans text-xs font-bold text-[#B5B5B5] tracking-widest block mb-4 uppercase">
          {t.solutionEyebrow}
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-[#1A1A1A] max-w-4xl leading-tight">
          {t.solutionTitle1} <span className="text-[#FF6B52]">{t.solutionTitleAccent}</span>
        </h2>
        <p className="font-sans text-sm text-[#B5B5B5] mt-4 max-w-xl font-light">
          {t.solutionSub}
        </p>

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
          
          {/* Layered Stack Diagram on Left (Col: 5) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {layers.map((layer) => {
              const isActive = activeLayer === layer.index;
              return (
                <button
                  key={layer.index}
                  onClick={() => setActiveLayer(layer.index)}
                  className={`relative w-full text-left p-6 border transition-all duration-200 cursor-pointer rounded-[4px] ${
                    isActive
                      ? "border-[#FF6B52] bg-[#FF6B52]/5 border-l-4 font-semibold"
                      : "border-gray-250 bg-white hover:border-gray-400 hover:bg-gray-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Stack index */}
                      <span className={`font-sans text-sm font-bold ${isActive ? "text-[#FF6B52]" : "text-[#B5B5B5]"}`}>
                        {language === "zh" ? `第 ${layer.index} 层` : `Level ${layer.index}`}
                      </span>
                      {/* Name */}
                      <span className="font-sans text-lg font-bold text-[#1A1A1A]">
                        {layer.label}
                      </span>
                    </div>
                    {/* Status indicator tag */}
                    <div className={`w-2 h-2 rounded-full ${isActive ? "bg-[#FF6B52]" : "bg-gray-200"}`}></div>
                  </div>
                </button>
              );
            })}
            <p className="font-sans text-[10px] text-[#B5B5B5] tracking-widest text-center mt-3 uppercase">
              {t.clickStackPrompt}
            </p>
          </div>

          {/* Interactive Stack Details & Living Sandbox on Right (Col: 7) */}
          <div className="lg:col-span-7 border border-gray-200 p-8 min-h-[500px] flex flex-col justify-between bg-white relative">
            
            {/* Context Header */}
            <div>
              <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-4">
                <span className="font-sans text-xs uppercase tracking-widest bg-black text-white px-2 py-0.5 font-bold">
                  L{activeLayer}
                </span>
                <span className="font-sans text-xs text-[#B5B5B5]">
                  {layers[4 - activeLayer].shortDesc}
                </span>
              </div>

              <h3 className="font-sans text-2xl font-extrabold text-black leading-snug">
                {layers[4 - activeLayer].label}
              </h3>
              <p className="font-serif italic text-base text-gray-500 mt-2 font-light">
                “{layers[4 - activeLayer].tagline}”
              </p>

              {/* Bullet points detailing the value */}
              <ul className="mt-6 space-y-3">
                {layers[4 - activeLayer].points.map((point, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-[#555555] leading-relaxed">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#FF6B52] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Simulated Live Block Interactive Mechanics Window */}
            <div className="mt-8 border-t border-gray-100 pt-6">
              <span className="font-sans text-[9px] uppercase tracking-widest text-[#B5B5B5] block mb-3 font-semibold">
                {t.interactiveSimulator}
              </span>

              {/* Level 0: Web */}
              {activeLayer === 0 && (
                <div className="bg-[#1A1A1A] p-4 text-[#CCCCCC] font-sans text-xs border border-gray-800 rounded-lg">
                  <div className="flex gap-2 text-gray-500 mb-2 border-b border-gray-800 pb-2 text-[10px]">
                    <Terminal className="w-3.5 h-3.5 text-[#FF6B52]" />
                    <span>{t.browserPlatform}</span>
                  </div>
                  <pre className="scroll-thin overflow-x-auto whitespace-pre leading-relaxed">
{`<!-- Leverage full capability of the open web! -->
<div class="notion-workspace" data-state="dynamic">
  <div class="block header">${language === 'zh' ? '我的个性化主板' : 'My Custom Dashboard'}</div>
  <div class="block database" data-relational="true">
    <!-- Relational links with zero servers -->
  </div>
</div>`}
                  </pre>
                  <p className="text-[10px] text-gray-400 mt-2 italic text-right">
                    {t.browserPlatformSub}
                  </p>
                </div>
              )}

              {/* Level 1: Visual Editor (Atomic Blocks drag/drop simulator) */}
              {activeLayer === 1 && (
                <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
                  <div className="flex gap-2 justify-end mb-3 border-b border-gray-100 pb-2">
                    <button onClick={() => addBlock("text")} className="font-sans text-[10px] border border-gray-200 px-2 py-1 flex items-center gap-1 hover:border-black cursor-pointer text-[#1A1A1A]">
                      <Plus className="w-3 h-3 text-[#FF6B52]" /> {t.addTextBlock}
                    </button>
                    <button onClick={() => addBlock("todo")} className="font-sans text-[10px] border border-gray-200 px-2 py-1 flex items-center gap-1 hover:border-black cursor-pointer text-[#1A1A1A]">
                      <Plus className="w-3 h-3 text-[#FF6B52]" /> {t.addTodoList}
                    </button>
                    <button onClick={() => addBlock("header")} className="font-sans text-[10px] border border-gray-200 px-2 py-1 flex items-center gap-1 hover:border-black cursor-pointer text-[#1A1A1A]">
                      <Plus className="w-3 h-3 text-[#FF6B52]" /> {t.addHeaderBlock}
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {blocks.map((block) => (
                      <div key={block.id} className="flex items-center justify-between group py-1.5 px-2 hover:bg-gray-50 rounded border border-transparent hover:border-gray-100">
                        <div className="flex items-center gap-2 flex-grow">
                          <GripVertical className="w-3.5 h-3.5 text-gray-300 cursor-grab shrink-0" />
                          {block.type === "header" && (
                            <h4 className="font-sans font-bold text-[#1A1A1A] border-l-2 border-[#FF6B52] pl-2 text-sm">
                              {language === "zh" ? block.textZh : block.textEn}
                            </h4>
                          )}
                          {block.type === "text" && (
                            <p className="font-sans text-xs text-[#555555]">
                              {language === "zh" ? block.textZh : block.textEn}
                            </p>
                          )}
                          {block.type === "todo" && (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="checkbox"
                                checked={block.checked}
                                onChange={() => toggleTodo(block.id)}
                                className="w-3.5 h-3.5 text-[#FF6B52] focus:ring-[#FF6B52] border-gray-300 accent-[#FF6B52] cursor-pointer"
                              />
                              <span className={`font-sans text-xs ${block.checked ? "line-through text-[#B5B5B5]" : "text-[#1A1A1A]"}`}>
                                {language === "zh" ? block.textZh : block.textEn}
                              </span>
                            </div>
                          )}
                        </div>
                        <button onClick={() => deleteBlock(block.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-500 cursor-pointer p-0.5">
                          <Trash className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Level 2: Structured Content (Filterable columns data table view) */}
              {activeLayer === 2 && (
                <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-sans text-[9px] uppercase tracking-wider text-gray-400 font-bold">
                      PROMPT_DB: CLIENT_RECORDS
                    </span>
                    <button onClick={addRow} className="font-sans text-[9px] uppercase border border-black px-2 py-0.5 hover:bg-black hover:text-white transition-colors cursor-pointer text-[#1A1A1A]">
                      {t.addRowDesc}
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-400 font-sans text-[10px]">
                          <th className="pb-1.5 font-medium">{language === 'zh' ? '客户伙伴' : 'Client Partner'}</th>
                          <th className="pb-1.5 font-medium">{language === 'zh' ? '状态' : 'Status'}</th>
                          <th className="pb-1.5 font-medium">{language === 'zh' ? '责任人' : 'Responsible Lead'}</th>
                          <th className="pb-1.5 font-medium text-right">{language === 'zh' ? '资金估值' : 'Pre-seed Value'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row) => (
                          <tr key={row.id} className="border-b border-gray-100 last:border-none hover:bg-gray-50">
                            <td className="py-2 text-[#1A1A1A] font-medium">{language === "zh" ? row.clientZh : row.clientEn}</td>
                            <td className="py-2">
                              <span className={`px-1.5 py-0.5 text-[9px] font-sans leading-none rounded ${
                                row.statusEn === "Active" ? "bg-emerald-50 text-emerald-600 border border-emerald-200" :
                                row.statusEn === "Review" ? "bg-amber-50 text-amber-600 border border-amber-200" :
                                "bg-gray-100 text-gray-600 border border-gray-200"
                              }`}>
                                {language === "zh" ? row.statusZh : row.statusEn}
                              </span>
                            </td>
                            <td className="py-2 text-[#555555]">{language === "zh" ? row.leadZh : row.leadEn}</td>
                            <td className="py-2 text-[#1A1A1A] font-sans text-right">{row.budget}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Level 3: LEGO for Software (Connecting user variables & view nodes) */}
              {activeLayer === 3 && (
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg relative overflow-hidden">
                  <div className="grid grid-cols-3 gap-4 items-center relative z-10">
                    <div className="bg-white border border-gray-200 p-2.5 rounded text-center">
                      <span className="font-sans text-[11px] font-bold block text-black">{language === 'zh' ? '文档看板' : 'Doc Board'}</span>
                      <span className="font-sans text-[8px] text-[#CCCCCC]">{language === 'zh' ? '维基与富背景' : 'Wikis & Context'}</span>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                      <div className="w-full h-px bg-dashed border-t border-dashed border-gray-300 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF6B52] text-white text-[8px] font-bold px-1 py-0.5 font-sans uppercase rounded whitespace-nowrap">
                          {t.syncBlock}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 p-2.5 rounded text-center">
                      <span className="font-sans text-[11px] font-bold block text-black">{language === 'zh' ? '任务大表' : 'Action Table'}</span>
                      <span className="font-sans text-[8px] text-[#CCCCCC]">{language === 'zh' ? '状态与多维列' : 'State & Columns'}</span>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <p className="font-sans text-[10px] text-gray-500">
                      {t.notesLinking}
                    </p>
                  </div>
                </div>
              )}

              {/* Level 4: Marketplace (Micro components distribution preview) */}
              {activeLayer === 4 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="border border-gray-200 bg-white p-3 hover:border-[#FF6B52] transition-colors text-center group cursor-pointer">
                    <span className="font-sans text-[9px] uppercase tracking-wider text-gray-400 block mb-1">
                      {language === 'zh' ? '企业知识库' : 'KNOWLEDGE BASE'}
                    </span>
                    <h5 className="font-sans text-[11px] font-extrabold text-black">{language === 'zh' ? '多功能维基预设' : 'User Wiki Template'}</h5>
                    <div className="text-[#FF6B52] font-sans text-xs font-bold mt-2">{language === 'zh' ? '免费' : 'FREE'}</div>
                  </div>
                  
                  <div className="border border-gray-200 bg-white p-3 hover:border-[#FF6B52] transition-colors text-center group cursor-pointer">
                    <span className="font-sans text-[9px] uppercase tracking-wider text-gray-400 block mb-1">
                      {language === 'zh' ? '敏捷开发管理' : 'PROJECT MANAGEMENT'}
                    </span>
                    <h5 className="font-sans text-[11px] font-extrabold text-black">{language === 'zh' ? '甘特看板交互部件' : 'Kanban Board Widget'}</h5>
                    <div className="text-[#FF6B52] font-sans text-xs font-bold mt-2">$2.00</div>
                  </div>

                  <div className="border border-gray-200 bg-white p-3 hover:border-[#FF6B52] transition-colors text-center group cursor-pointer">
                    <span className="font-sans text-[9px] uppercase tracking-wider text-gray-400 block mb-1">
                      {language === 'zh' ? '账单分析工具' : 'ANALYTICS UTILITY'}
                    </span>
                    <h5 className="font-sans text-[11px] font-extrabold text-black">{language === 'zh' ? '多维财务记账 Block' : 'Financial ledger Block'}</h5>
                    <div className="text-[#FF6B52] font-sans text-xs font-bold mt-2">$1.00</div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
