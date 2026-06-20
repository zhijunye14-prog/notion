import React, { useState, useEffect, useRef } from "react";
import { 
  Play, RotateCcw, FileText, Plus, Database, Sparkles, 
  MessageSquare, Terminal, Trash2, PlusCircle, CheckCircle, 
  User, DollarSign, Layers, ArrowRight, Grid, Calendar, TrendingUp, HelpCircle 
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ProductDemo() {
  const { language, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"automatic" | "manual">("automatic");
  const [currentFile, setCurrentFile] = useState<"doc" | "db" | "flow" | "market">("doc");
  
  // L4 Preset Template Select sub-tab
  const [activeTemplate, setActiveTemplate] = useState<"wiki" | "kanban" | "ledger">("wiki");

  // Status Log message
  const [demoLog, setDemoLog] = useState<string>("");

  // Workspace 1: Document & Blocks State
  const [title, setTitle] = useState("Product Specifications Draft");
  const [items, setItems] = useState([
    { id: "1", type: "text", text: "This is a modular visual wiki layout explaining the product roadmap." },
    { id: "2", type: "header", text: "1. Core Milestones" },
    { id: "3", type: "todo", text: "Coordinate private beta feedback loops", checked: false },
    { id: "4", type: "todo", text: "Assemble LEGO-style block pipeline variables", checked: false },
  ]);

  // Workspace 2: Relational Database State
  const [dbRows, setDbRows] = useState([
    { id: "r1", name: "Acme Corporation", status: "Active", budget: 25000, owner: "Ivan Zhao" },
    { id: "r2", name: "Stark Industries", status: "In Progress", budget: 80000, owner: "Simon Last" },
    { id: "r3", name: "Wayne Enterprises", status: "On Hold", budget: 15000, owner: "Toby Shorin" },
  ]);

  // Workspace 3: Collaborative Feedbacks / Message Flow State
  const [flowMessages, setFlowMessages] = useState([
    { id: "m1", author: "Ivan Zhao", avatar: "IZ", message: "Hey team, this interactive sandbox demonstrates L3 LEGO blocks nested with chat bubbles." },
    { id: "m2", author: "Client Advisor", avatar: "CA", message: "This relational spreadsheet engine directly integrated alongside rich text is ahead of its time." },
    { id: "m3", author: "Simon Last", avatar: "SL", message: "Agreed. Let's make sure we build a solid modular file structure for the workspace." }
  ]);
  
  // Workspace 4: Multiformat Layout Kanban Items
  const [kanbanItems, setKanbanItems] = useState([
    { id: "k1", title: "Launch Marketing Portal", column: "progress", desc: "Build modular responsive web homepage." },
    { id: "k2", title: "Draft Investors Slate", column: "backlog", desc: "Coordinate slide layouts and metrics with Ivan." },
    { id: "k3", title: "Deliver Interactive Beta", column: "done", desc: "Release unified workspace sandbox engine." }
  ]);

  // Workspace 4: Multiformat Layout Ledger Budget Tracker Items
  const [ledgerItems, setLedgerItems] = useState([
    { id: "l1", category: "Legal & Corporate Incorporation", spent: 4500, limit: 10000 },
    { id: "l2", category: "Global Server Infrastructure (GCP)", spent: 1200, limit: 3000 },
    { id: "l3", category: "Design Assets & Asset Generators", spent: 1800, limit: 2000 },
  ]);

  // Selected Interactive Handbooks Simulation State (L4 Multi-format specifications)
  const [selectedHandbook, setSelectedHandbook] = useState<"prd" | "hr" | null>("prd"); // set default as prd to showcase it first
  const [prdActiveTab, setPrdActiveTab] = useState<"overview" | "architecture" | "milestones">("overview");
  const [prdVotingUsers, setPrdVotingUsers] = useState<number>(10000); // concurrent DAU slider
  const [prdSystemApproved, setPrdSystemApproved] = useState<boolean>(false);
  const [prdItems, setPrdItems] = useState([
    { id: "p1", descEn: "All services must follow functional React component guidelines", descZh: "所有服务均需遵循 React 函数组件/Hooks 书写规范", valid: true },
    { id: "p2", descEn: "Micro-components distributed via centralized CDN schema", descZh: "微型积木组件需由中央 CDN 统一分发渲染", valid: true },
    { id: "p3", descEn: "Support hot manual simulation without server dependency", descZh: "支持零服务端依赖的即时前端仿真拼装体验", valid: false },
  ]);

  // States for adding dynamic content in PRD handbook
  const [newPrdRuleZh, setNewPrdRuleZh] = useState("");
  const [newPrdRuleEn, setNewPrdRuleEn] = useState("");
  const [showAddPrdRuleForm, setShowAddPrdRuleForm] = useState(false);

  const [hrActiveTab, setHrActiveTab] = useState<"checklist" | "equity" | "team">("checklist");
  const [hrOnboardingTasks, setHrOnboardingTasks] = useState([
    { id: "hrot_1", textEn: "Verify corporate digital credentials key", textZh: "核对签署公司专属电子合伙人认证书", checked: true },
    { id: "hrot_2", textEn: "Complete custom software lego environment config", textZh: "进入本地工作台熟悉软件积木嵌套语法配置", checked: false },
    { id: "hrot_3", textEn: "Submit first draft visual layout to advisor roster", textZh: "向顾问代表群提交首版流动知识手册草稿", checked: false },
  ]);

  // States for adding dynamic onboarding tasks
  const [newHrTaskZh, setNewHrTaskZh] = useState("");
  const [newHrTaskEn, setNewHrTaskEn] = useState("");
  const [showAddHrTaskForm, setShowAddHrTaskForm] = useState(false);

  const [hrOptionsCount, setHrOptionsCount] = useState<number>(12000); // employee option shares count slider
  const [hrProjectedPrice, setHrProjectedPrice] = useState<number>(45); // projected dollar price per share
  const [hrVestingYears, setHrVestingYears] = useState<number>(4); // vesting tenure duration years
  
  // States for dynamic employee directory
  const [hrPartners, setHrPartners] = useState([
    { id: "IZ", name: "Ivan Zhao", titleEn: "💼 CEO / Founder — System Blueprint Architect", titleZh: "💼 首席执行官 / 创始人 — 系统蓝图建筑师", descEn: "Ivan Zhao defines custom canvas visuals, file hierarchies, and the zero-code modular spreadsheet substrate, steering software democratization.", descZh: "Ivan Zhao 负责定义整套软件积木的视觉美学、文件层级模型与无代码数据库总表的设计底座，带领研发走向工具平民化主线。" },
    { id: "SL", name: "Simon Last", titleEn: "💻 Lead Engineer — Sandbox Engine Core Dev", titleZh: "💻 首席卡片架构师 — 沙箱引擎资深研制者", descEn: "Simon Last drives layout grid rendering engines, the spreadsheet formula compiler, and multi-user sandbox synchronization protocols.", descZh: "Simon Last 主要攻克前端响应式拼装内核、多维表格联动公式的底层编译机、协作流动音视频和文字交互气泡的技术。 " },
    { id: "TS", name: "Toby Shorin", titleEn: "🎨 Strategic Advisor — Brand & Organizational Theory", titleZh: "🎨 战略顾问 — 品牌与组织进化理论家", descEn: "Toby Shorin analyzes historic patterns of custom computing and brand paradigms, providing support for the 4-tiered interactive solution roadmap.", descZh: "Toby 与先锋团队长期梳理研究分装、工具自主化在历史上的演进路径。为 Notion L1 - L4 四层解决方案提供核心模型。 " }
  ]);
  const [hrSelectedPartner, setHrSelectedPartner] = useState<string>("IZ"); // selected directory card
  const [newPartnerName, setNewPartnerName] = useState("");
  const [newPartnerTitleZh, setNewPartnerTitleZh] = useState("");
  const [newPartnerTitleEn, setNewPartnerTitleEn] = useState("");
  const [newPartnerDescZh, setNewPartnerDescZh] = useState("");
  const [newPartnerDescEn, setNewPartnerDescEn] = useState("");
  const [showAddPartnerForm, setShowAddPartnerForm] = useState(false);

  // States for custom sidebar files and templates
  const [customPages, setCustomPages] = useState<{ id: string; nameZh: string; nameEn: string; icon: "file" | "database" | "message"; blocks: { id: string; type: "text" | "header" | "todo"; text: string; checked?: boolean }[] }[]>([]);
  const [newSidebarNameZh, setNewSidebarNameZh] = useState("");
  const [newSidebarNameEn, setNewSidebarNameEn] = useState("");
  const [newSidebarIcon, setNewSidebarIcon] = useState<"file" | "database" | "message">("file");
  const [showAddSidebarPageForm, setShowAddSidebarPageForm] = useState(false);

  // States for custom budget streams inside multi-dimensional ledger template
  const [newLedgeCategory, setNewLedgeCategory] = useState("");
  const [newLedgeLimit, setNewLedgeLimit] = useState<number>(3000);
  const [showAddLedgerForm, setShowAddLedgerForm] = useState(false);

  // Local state inputs
  const [newMsgText, setNewMsgText] = useState("");
  const [newBlockType, setNewBlockType] = useState<"text" | "header" | "todo">("text");
  const [newKanbanName, setNewKanbanName] = useState("");

  // States for adding custom blocks inside document ("产品草案" / Product Spec)
  const [newBlockText, setNewBlockText] = useState("");

  // States for adding custom rows inside customer database ("客户战略总表" / Client Database Ledger)
  const [newDbClientName, setNewDbClientName] = useState("");
  const [newDbClientStatus, setNewDbClientStatus] = useState("Active");
  const [newDbClientBudget, setNewDbClientBudget] = useState<number>(30000);
  const [newDbClientOwner, setNewDbClientOwner] = useState("");
  const [showAddClientForm, setShowAddClientForm] = useState(false);

  const movieTimeoutsRef = useRef<number[]>([]);

  // Sync initial blocks dynamically when tab or language updates
  useEffect(() => {
    if (language === "zh") {
      setDemoLog("点击 '开始功能演示' 见证从富文档笔记、多维关系表到 L4 复合模版的超级联动。");
      if (activeTab === "automatic") {
        setTitle("产品功能规格书草案");
        setItems([
          { id: "1", type: "text", text: "这是一个扁平的多功能局部维基，用以阐明核心路线图规划系统。" },
          { id: "2", type: "header", text: "1. 核心里程碑成果" },
          { id: "3", type: "todo", text: "协同内测公测的反馈回路", checked: false },
          { id: "4", type: "todo", text: "整合拼装 LEGO 积木的业务流程管网变量", checked: false },
        ]);
      }
    } else {
      setDemoLog("Click 'Run Interactive Demo Movie' to witness unified documents, relational grids, and L4 visual templates coexisting.");
      if (activeTab === "automatic") {
        setTitle("Product Specifications Draft");
        setItems([
          { id: "1", type: "text", text: "This is a modular visual wiki layout explaining the product roadmap." },
          { id: "2", type: "header", text: "1. Core Milestones" },
          { id: "3", type: "todo", text: "Coordinate private beta feedback loops", checked: false },
          { id: "4", type: "todo", text: "Assemble LEGO-style block pipeline variables", checked: false },
        ]);
      }
    }
  }, [language, activeTab]);

  const clearMovieTimeouts = () => {
    movieTimeoutsRef.current.forEach(tId => window.clearTimeout(tId));
    movieTimeoutsRef.current = [];
  };

  const resetDemo = () => {
    setIsPlaying(false);
    clearMovieTimeouts();
    setCurrentFile("doc");
    setActiveTemplate("wiki");
    
    if (language === "zh") {
      setTitle("产品功能规格书草案");
      setItems([
        { id: "1", type: "text", text: "这是一个扁平的多功能局部维基，用以阐明核心路线图规划系统。" },
        { id: "2", type: "header", text: "1. 核心里程碑成果" },
        { id: "3", type: "todo", text: "协同内测公测的反馈回路", checked: false },
        { id: "4", type: "todo", text: "整合拼装 LEGO 积木的业务流程管网变量", checked: false },
      ]);
      setDbRows([
        { id: "r1", name: "Acme 联合集团", status: "Active", budget: 25000, owner: "Ivan Zhao" },
        { id: "r2", name: "斯塔克工业", status: "In Progress", budget: 80000, owner: "Simon Last" },
        { id: "r3", name: "韦恩企业", status: "On Hold", budget: 15000, owner: "Toby Shorin" },
      ]);
      setFlowMessages([
        { id: "m1", author: "Ivan Zhao", avatar: "IZ", message: "这个交互沙盒展现了 L3 级别与讨论气泡无缝结合的积木单元。" },
        { id: "m2", author: "核心顾问", avatar: "CA", message: "这个直接整合了富文本的关系型表格引擎具有无与伦比的前瞻性。" },
        { id: "m3", author: "Simon Last", avatar: "SL", message: "完全同意。这样人们就能在一个地方构建自己的工具，这就是软件民主化。" }
      ]);
      setKanbanItems([
        { id: "k1", title: "发布产品官网目录", column: "progress", desc: "构建具有模块化设计与流动排版的独立展示面板。" },
        { id: "k2", title: "草拟投资人幻灯片", column: "backlog", desc: "与赵海平打磨设计美学与业务指标模型。" },
        { id: "k3", title: "交付全功能原型", column: "done", desc: "打包发布高保真画布内核系统代码。" }
      ]);
      setLedgerItems([
        { id: "l1", category: "法务与公司注册手续", spent: 4500, limit: 10000 },
        { id: "l2", category: "全球服务器托管 (GCP云)", spent: 1200, limit: 3000 },
        { id: "l3", category: "矢量画笔与多样式资产软件", spent: 1800, limit: 2000 },
      ]);
      setDemoLog("画布已重置，随时可重新演示。");
    } else {
      setTitle("Product Specifications Draft");
      setItems([
        { id: "1", type: "text", text: "This is a modular visual wiki layout explaining the product roadmap." },
        { id: "2", type: "header", text: "1. Core Milestones" },
        { id: "3", type: "todo", text: "Coordinate private beta feedback loops", checked: false },
        { id: "4", type: "todo", text: "Assemble LEGO-style block pipeline variables", checked: false },
      ]);
      setDbRows([
        { id: "r1", name: "Acme Corporation", status: "Active", budget: 25000, owner: "Ivan Zhao" },
        { id: "r2", name: "Stark Industries", status: "In Progress", budget: 80000, owner: "Simon Last" },
        { id: "r3", name: "Wayne Enterprises", status: "On Hold", budget: 15000, owner: "Toby Shorin" },
      ]);
      setFlowMessages([
        { id: "m1", author: "Ivan Zhao", avatar: "IZ", message: "Hey team, this interactive sandbox demonstrates L3 LEGO blocks nested with chat bubbles." },
        { id: "m2", author: "Client Advisor", avatar: "CA", message: "This relational spreadsheet engine directly integrated alongside rich text is ahead of its time." },
        { id: "m3", author: "Simon Last", avatar: "SL", message: "Agreed. Let's make sure we build a solid modular file structure for the workspace." }
      ]);
      setKanbanItems([
        { id: "k1", title: "Launch Marketing Portal", column: "progress", desc: "Build modular responsive web homepage." },
        { id: "k2", title: "Draft Investors Slate", column: "backlog", desc: "Coordinate slide layouts and metrics with Ivan." },
        { id: "k3", title: "Deliver Interactive Beta", column: "done", desc: "Release unified workspace sandbox engine." }
      ]);
      setLedgerItems([
        { id: "l1", category: "Legal & Corporate Incorporation", spent: 4500, limit: 10000 },
        { id: "l2", category: "Global Server Infrastructure (GCP)", spent: 1200, limit: 3000 },
        { id: "l3", category: "Design Assets & Asset Generators", spent: 1800, limit: 2000 },
      ]);
      setDemoLog("Demo reset. Ready to begin.");
    }
  };

  const runMovie = () => {
    setIsPlaying(true);
    clearMovieTimeouts();
    setCurrentFile("doc");
    setDemoLog(language === "zh" ? "系统动态演示初始化中..." : "Initializing automatic system demo...");

    const executeStep = (fn: () => void, caption: string, delay: number) => {
      const timeoutId = window.setTimeout(() => {
        fn();
        setDemoLog(caption);
      }, delay);
      movieTimeoutsRef.current.push(timeoutId);
    };

    if (language === "zh") {
      // Step 1: Document formatting
      executeStep(() => {
        setTitle("Notion 视觉编辑主板");
        setItems(prev => [
          { id: "1", type: "text", text: "欢迎体验：Notion 直接在无缝共享的目录画布中编译高密度的排版布局组件。" },
          ...prev.slice(1)
        ]);
      }, "第 1 步：编辑产品规格文档，插入实时的富文本 Block 积木...", 1500);

      // Step 1.5: Append a header in document
      executeStep(() => {
        setItems(prev => [
          prev[0],
          { id: "new-h1", type: "header", text: "2. 团队协作大本营" },
          ...prev.slice(1)
        ]);
      }, "第 2 步：一键添加并嵌套精美的标题段落格式...", 3200);

      // Step 2: Switch to Relational Database View
      executeStep(() => {
        setCurrentFile("db");
      }, "第 3 步：进入 L2 关系型数据库视图。此模块负责统一管理结构化的数据记录...", 5000);

      // Step 2.5: Add a customer row dynamically inside database
      executeStep(() => {
        setDbRows(prev => [
          ...prev,
          { id: "r_auto", name: "微软创投基金 (Microsoft Gov)", status: "Active", budget: 140000, owner: "Jessica V." }
        ]);
      }, "第 4 步：向 L2 关系型数据库添加新的记录列。预算总额将根据公式自动列联动求和！", 7200);

      // Step 3: Switch to Communication flows View
      executeStep(() => {
        setCurrentFile("flow");
      }, "第 5 步：切换到 L3 项目协同工作区。Notion 首创将讨论链作为块元素无缝嵌入...", 9500);

      // Step 3.5: Append a dynamic feedback chat bubble
      executeStep(() => {
        setFlowMessages(prev => [
          ...prev,
          { id: "m_auto", author: "行业先锋 (Early Backer)", avatar: "EB", message: "这太妙了！无缝跨越文档、表格数据与项目内流转沟通，极度顺滑。" }
        ]);
      }, "第 6 步：系统仿真触发新发布的核心团队讨论消息，气泡块实时排版...", 11200);

      // Step 4: Switch to Marketplace / Multiformat Layout presets L4
      executeStep(() => {
        setCurrentFile("market");
        setActiveTemplate("kanban");
      }, "第 7 步：瞬时载入 L4 多样式应用模板区。无需手写一行代码即可调用专业的甘特看板协作套件...", 13200);

      // Step 4.5: Move a Kanban item inside sandbox preset
      executeStep(() => {
        setKanbanItems(prev => prev.map(item => {
          if (item.id === "k2") return { ...item, column: "progress" };
          return item;
        }));
      }, "第 8 步：系统底层自动协调 Block 逻辑，展示看板列交互、卡片右推至 [进行中] 动作列...", 14800);

      // Step 5: Finish up back on document
      executeStep(() => {
        setCurrentFile("doc");
        setItems(prev => prev.map(item => {
          if (item.id === "3") return { ...item, text: "验证核心工作空间统计数据", checked: true };
          return item;
        }));
        setIsPlaying(false);
        setDemoLog("跨模块联合功能演示圆满完成！您可以通过右侧沙盒自行创作或重置。");
      }, "第 9 步：完工收官！回到主维基，交付相关任务，消灭多工具割裂感就是这么简单！", 16800);

    } else {
      // English Walkthrough
      executeStep(() => {
        setTitle("Notion Visual Platform");
        setItems(prev => [
          { id: "1", type: "text", text: "Welcome. Notion compiles responsive layout components directly inside unified document workspaces." },
          ...prev.slice(1)
        ]);
      }, "Step 1: Modifying inline rich-text block elements on the collaborative wiki document canvas...", 1500);

      executeStep(() => {
        setItems(prev => [
          prev[0],
          { id: "new-h1", type: "header", text: "2. Strategic Operations Center" },
          ...prev.slice(1)
        ]);
      }, "Step 2: Appending a structural heading block on the fly to establish logical sections...", 3200);

      executeStep(() => {
        setCurrentFile("db");
      }, "Step 3: Accessing the L2 Relational Grid database workspace to organize structured files...", 5000);

      executeStep(() => {
        setDbRows(prev => [
          ...prev,
          { id: "r_auto", name: "Google Ventures Team", status: "Active", budget: 140000, owner: "Jessica V." }
        ]);
      }, "Step 4: Inserting a client profile record. Notice how the spreadsheet formulas update total budget balances instantly!", 7200);

      executeStep(() => {
        setCurrentFile("flow");
      }, "Step 5: Transitioning to L3 Communication Flows, nesting conversation modules directly inside...", 9500);

      executeStep(() => {
        setFlowMessages(prev => [
          ...prev,
          { id: "m_auto", author: "Early Backer", avatar: "EB", message: "Astounding! Having client tables and visual discussion threads coexist flawlessly replaces 5 distinct SaaS setups." }
        ]);
      }, "Step 6: Posting a team feedback snippet into our live block-nested communication history queue...", 11200);

      executeStep(() => {
        setCurrentFile("market");
        setActiveTemplate("kanban");
      }, "Step 7: Launching L4 Template Marketplace, calling interactive visual templates such as Kanban widgets instantly...", 13200);

      executeStep(() => {
        setKanbanItems(prev => prev.map(item => {
          if (item.id === "k2") return { ...item, column: "progress" };
          return item;
        }));
      }, "Step 8: Watch the atomic block rules sync automatically, shifting cards smoothly across our Sprint lanes...", 14800);

      executeStep(() => {
        setCurrentFile("doc");
        setItems(prev => prev.map(item => {
          if (item.id === "3") return { ...item, text: "Verify global workspace statistics", checked: true };
          return item;
        }));
        setIsPlaying(false);
        setDemoLog("Multi-module live walkthrough successfully completed! Feel free to switch files and explore.");
      }, "Step 9: Complete. All workspace dependencies, tasks tracker checklists, and dynamic widgets unified on a single block substrate.", 16800);
    }
  };

  useEffect(() => {
    return () => {
      movieTimeoutsRef.current.forEach(tId => window.clearTimeout(tId));
    };
  }, []);

  const handleTextChange = (id: string, text: string) => {
    setItems(items.map(item => item.id === id ? { ...item, text } : item));
  };

  const handleCheckboxToggle = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  // Database Row Edit Functions (for manual mode)
  const handleDbRowChange = (id: string, field: "name" | "budget" | "owner" | "status", value: any) => {
    setDbRows(dbRows.map(row => {
      if (row.id === id) {
        return { 
          ...row, 
          [field]: field === "budget" ? (parseInt(value) || 0) : value 
        };
      }
      return row;
    }));
  };

  const addManualDbRow = () => {
    const defaultName = language === "zh" ? "新增客户端档案" : "New Client Account";
    const newRow = {
      id: Date.now().toString(),
      name: defaultName,
      status: "In Progress",
      budget: 10000 + Math.floor(Math.random() * 50000),
      owner: "You / 你"
    };
    setDbRows([...dbRows, newRow]);
    setDemoLog(language === "zh" ? "手动往关系表中追加了一条客户资料列！" : "Manually appended a client record row to the relational grid database.");
  };

  const deleteDbRow = (id: string) => {
    setDbRows(dbRows.filter(row => row.id !== id));
    setDemoLog(language === "zh" ? "移除了关系数据库中的一个数据条目。" : "Removed a data record from the relational grid.");
  };

  // Chat message send function
  const handlePostMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsgText.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      author: language === "zh" ? "您（创意总监）" : "You (Creative Lead)",
      avatar: "ME",
      message: newMsgText.trim()
    };
    setFlowMessages([...flowMessages, newMsg]);
    setNewMsgText("");
    setDemoLog(language === "zh" ? "已在项目协同流水中发布了一条讨论气泡模块。" : "Posted a new collaboration snippet onto the workflow stream.");
  };

  // Add customized block to document
  const handleAddCustomBlock = () => {
    const textValue = newBlockText.trim() !== ""
      ? newBlockText.trim()
      : (newBlockType === "header" 
        ? (language === "zh" ? "新设计区块" : "New Block Section") 
        : (language === "zh" ? "手打乐高积木草稿段落..." : "Manual lego structure block format..."));
    
    setItems([
      ...items,
      { id: Date.now().toString(), type: newBlockType, text: textValue, checked: false }
    ]);
    setNewBlockText("");
    
    setDemoLog(language === "zh" ? `在主文档添加了一个全新的 [${newBlockType}] 格式块。` : `Appended a new Doc block of type [${newBlockType}] on the canvas.`);
  };

  const handleDeleteItemBlock = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Kanban Interactions (Level 4 presentation file)
  const moveKanbanItem = (id: string) => {
    setKanbanItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextCol = item.column === "backlog" ? "progress" : item.column === "progress" ? "done" : "backlog";
        return { ...item, column: nextCol };
      }
      return item;
    }));
    setDemoLog(language === "zh" ? "手动移动了看板中的一个积木式任务单元。" : "Shifted a modular task card across the interactive Kanban columns.");
  };

  const handleAddKanbanCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKanbanName.trim()) return;
    setKanbanItems(prev => [
      ...prev,
      { 
        id: "k_" + Date.now(), 
        title: newKanbanName.trim(), 
        column: "backlog", 
        desc: language === "zh" ? "手动创建的任务积木规格说明" : "User-defined custom task specification" 
      }
    ]);
    setNewKanbanName("");
    setDemoLog(language === "zh" ? "在看板模版中添加了新的待办卡片单元。" : "Appended new board item chunk onto the Kanban list.");
  };

  const deleteKanbanItem = (id: string) => {
    setKanbanItems(prev => prev.filter(item => item.id !== id));
    setDemoLog(language === "zh" ? "删除了看板中的一个数据卡片。" : "Deleted a task card from the Kanban template.");
  };

  // Ledger item interaction (Level 4 presentation file)
  const chargeLedgerItem = (id: string) => {
    setLedgerItems(prev => prev.map(item => {
      if (item.id === id) {
        const newSpent = item.spent + 500 > item.limit ? 0 : item.spent + 500;
        return { ...item, spent: newSpent };
      }
      return item;
    }));
    setDemoLog(language === "zh" ? "手动增加仿真记账明细的单项预算开支 +$500。" : "Incremented budget expense value for selected ledger category by +$500.");
  };

  // Calculate sum of budgets
  const totalBudget = dbRows.reduce((a, b) => a + b.budget, 0);

  return (
    <section id="demo" className="slide-section py-24 px-6 md:px-16 lg:px-24 bg-white border-t border-gray-100 flex flex-col justify-center select-none">
      <div className="w-full max-w-6xl mx-auto">
        <span className="font-sans text-xs font-bold text-[#B5B5B5] tracking-widest block mb-4 uppercase">
          {t.demoEyebrow}
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-[#FF6B52] max-w-4xl leading-tight">
          {t.demoTitle}
        </h2>
        <p className="font-sans text-sm text-[#B5B5B5] mt-4 max-w-xl font-light">
          {t.demoSub}
        </p>

        {/* Tab Controls to toggle Demo modes */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-8 mb-8">
          <div className="flex bg-gray-50 p-1 border border-gray-200 rounded-lg">
            <button
              id="btn-automatic"
              onClick={() => { setActiveTab("automatic"); resetDemo(); }}
              className={`px-4 py-2 font-sans text-xs cursor-pointer rounded-md transition-all ${
                activeTab === "automatic"
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-[#B5B5B5] hover:text-black"
              }`}
            >
              {t.movieSimulation}
            </button>
            <button
              id="btn-manual"
              onClick={() => { setActiveTab("manual"); resetDemo(); }}
              className={`px-4 py-2 font-sans text-xs cursor-pointer rounded-md transition-all ${
                activeTab === "manual"
                  ? "bg-[#FF6B52]/10 text-[#FF6B52] font-semibold"
                  : "text-[#B5B5B5] hover:text-black"
              }`}
            >
              {t.interactiveSandbox}
            </button>
          </div>

          {/* Dynamic Interactive Mode Control Buttons */}
          <div className="flex items-center gap-2">
            {activeTab === "automatic" && (
              <div className="flex gap-2">
                <button
                  onClick={runMovie}
                  disabled={isPlaying}
                  className="font-sans text-xs cursor-pointer bg-[#FF6B52] text-white px-5 py-2 hover:bg-[#ff5538] transition-colors flex items-center gap-2 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{t.runMovie}</span>
                </button>

                <button
                  onClick={resetDemo}
                  className="font-sans text-xs cursor-pointer border border-gray-200 px-4 py-2 hover:border-black transition-colors flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.reset}</span>
                </button>
              </div>
            )}

            {activeTab === "manual" && (
              <div className="flex flex-wrap items-center gap-3">
                {/* Manual Controls Contextual on Active View */}
                {currentFile === "doc" && (
                  <div className="flex items-center gap-2 bg-gray-50 p-1 border border-gray-200 rounded">
                    <select 
                      value={newBlockType} 
                      onChange={(e) => setNewBlockType(e.target.value as any)}
                      className="text-xs font-sans bg-white border border-gray-200 rounded px-2 py-1 outline-none cursor-pointer"
                    >
                      <option value="text">Paragraph Block</option>
                      <option value="header">Subheading Header</option>
                      <option value="todo">Task Complete Block</option>
                    </select>
                    <button
                      onClick={handleAddCustomBlock}
                      className="font-sans text-xs cursor-pointer bg-[#FF6B52] text-white px-3 py-1 hover:bg-[#ff5538] transition-colors flex items-center gap-1.5 font-bold"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{t.customBlockBtn}</span>
                    </button>
                  </div>
                )}

                {currentFile === "db" && (
                  <button
                    onClick={addManualDbRow}
                    className="font-sans text-xs cursor-pointer bg-[#FF6B52] text-white px-4 py-2 hover:bg-[#ff5538] transition-colors flex items-center gap-1.5 font-bold"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{language === "zh" ? "+ 新增数据行" : "+ Add Database Row"}</span>
                  </button>
                )}

                {currentFile === "flow" && (
                  <span className="text-xs font-sans text-[#B5B5B5] italic">
                    {language === "zh" ? "可在下方输入框实时发布协作气泡" : "Type below to append conversation cells"}
                  </span>
                )}

                {currentFile === "market" && (
                  <span className="text-xs font-sans text-[#B5B5B5] italic">
                    {language === "zh" ? "可自由切换下方的模版选项卡进行完整联动" : "Toggle and interact with live templates seamlessly below"}
                  </span>
                )}

                <button
                  onClick={resetDemo}
                  className="font-sans text-xs cursor-pointer border border-gray-200 px-4 py-2 hover:border-black transition-colors"
                >
                  {t.resetCanvas}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Main 16:9 Aspect Frame */}
        <div id="demo-frame" className="relative shrink-0 h-[56svh] max-h-[620px] max-w-5xl mx-auto w-full bg-[#FCFCFC] border border-gray-200 rounded-lg overflow-hidden flex flex-col shadow-[0_12px_40px_rgba(0,0,0,0.05)] border-solid">
          
          {/* Top Window Bar */}
          <div className="bg-[#F3F3F3] border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            
            <div className="bg-white border border-gray-200 text-[#777777] font-sans text-[10px] py-1 px-8 rounded flex items-center gap-1.5 w-1/2 justify-center select-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]">
              <span className="truncate">
                notion.so/workspace/{currentFile === "doc" ? "doc-specifications" : currentFile === "db" ? "client-database" : currentFile === "flow" ? "collaborative-workflow" : "app-market-templates"}
              </span>
            </div>

            <div className="flex items-center gap-2 font-sans text-[9px] text-[#B5B5B5] uppercase tracking-wider font-semibold">
              <span className="hidden sm:inline">{t.userWorkspace}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B52]" />
            </div>
          </div>

          {/* Sub Workspace Split Design */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden bg-white min-h-0">
            
            {/* Sidebar Folder Directory list */}
            <div className="md:col-span-3 border-r border-[#EEEEEE] bg-[#FAFAFA] p-3 font-sans text-[10px] space-y-4 hidden md:block select-none min-h-0 overflow-y-auto hide-scrollbar">
              <div>
                <span className="font-bold text-[#999999] tracking-wider block mb-2 uppercase">{t.myInformation}</span>
                <div className="space-y-1">
                  
                  {/* File 1: Document Spec */}
                  <button
                    onClick={() => {
                      if (!isPlaying) {
                        setCurrentFile("doc");
                        setDemoLog(language === "zh" ? "移步至富文本和待办混合编写的文档模块。" : "Switched to rich modular documents spec workspace.");
                      }
                    }}
                    disabled={isPlaying}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-left rounded-md transition-colors cursor-pointer ${
                      currentFile === "doc" 
                        ? "text-black bg-[#EAEAEA] font-bold" 
                        : "text-[#666666] hover:bg-[#F0F0F0] hover:text-black"
                    } ${isPlaying ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <FileText className={`w-3.5 h-3.5 ${currentFile === "doc" ? "text-[#FF6B52]" : "text-gray-400"}`} />
                    <span className="truncate">{language === "zh" ? "产品功能规格书草案" : "Product specifications"}</span>
                  </button>

                  {/* File 2: Database Records */}
                  <button
                    onClick={() => {
                      if (!isPlaying) {
                        setCurrentFile("db");
                        setDemoLog(language === "zh" ? "移步至 L2 关系型网格数据库。在此测试自动求和与公式逻辑。" : "Opened Relational Database grid. Calculate totals automatically.");
                      }
                    }}
                    disabled={isPlaying}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-left rounded-md transition-colors cursor-pointer ${
                      currentFile === "db" 
                        ? "text-black bg-[#EAEAEA] font-bold" 
                        : "text-[#666666] hover:bg-[#F0F0F0] hover:text-black"
                    } ${isPlaying ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <Database className={`w-3.5 h-3.5 ${currentFile === "db" ? "text-[#FF6B52]" : "text-gray-400"}`} />
                    <span className="truncate">{t.clientDatabase}</span>
                  </button>

                  {/* File 3: Workspace Chats */}
                  <button
                    onClick={() => {
                      if (!isPlaying) {
                        setCurrentFile("flow");
                        setDemoLog(language === "zh" ? "移步至协同消息流动气泡。体验在画布中原地批注与聊天。" : "Opened team discussions and feedback board workspace.");
                      }
                    }}
                    disabled={isPlaying}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-left rounded-md transition-colors cursor-pointer ${
                      currentFile === "flow" 
                        ? "text-black bg-[#EAEAEA] font-bold" 
                        : "text-[#666666] hover:bg-[#F0F0F0] hover:text-black"
                    } ${isPlaying ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <MessageSquare className={`w-3.5 h-3.5 ${currentFile === "flow" ? "text-[#FF6B52]" : "text-gray-400"}`} />
                    <span className="truncate">{t.communicationFlows}</span>
                  </button>

                  {/* File 4: Layout templates (L4 Multi-presentation visual application module) */}
                  <button
                    onClick={() => {
                      if (!isPlaying) {
                        setCurrentFile("market");
                        setActiveTemplate("wiki");
                        setDemoLog(language === "zh" ? "进入 L4 多样式应用模块展现。包括企业知识库、甘特看板、财务分析等完整预设场景。" : "Opened L4 template layouts dashboard showing knowledge bases, Kanbans, and analytics sheets.");
                      }
                    }}
                    disabled={isPlaying}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-left rounded-md transition-colors cursor-pointer ${
                      currentFile === "market" 
                        ? "text-black bg-[#EAEAEA] font-bold" 
                        : "text-[#666666] hover:bg-[#F0F0F0] hover:text-black"
                    } ${isPlaying ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <Layers className={`w-3.5 h-3.5 ${currentFile === "market" ? "text-[#FF6B52]" : "text-gray-400"}`} />
                    <span className="truncate font-bold text-[#FF6B52]">{language === "zh" ? "★ 多样式应用与模块" : "★ App Layouts & Presets"}</span>
                  </button>

                  {/* Render Custom Added Pages */}
                  {customPages.map(page => (
                    <button
                      key={page.id}
                      onClick={() => {
                        if (!isPlaying) {
                          setCurrentFile(page.id);
                          setDemoLog(language === "zh" ? `移步至自定义页面「${page.nameZh}」进行装配测试。` : `Switched to custom page "${page.nameEn}".`);
                        }
                      }}
                      disabled={isPlaying}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 text-left rounded-md transition-colors cursor-pointer group ${
                        currentFile === page.id 
                          ? "text-black bg-[#EAEAEA] font-bold" 
                          : "text-[#666666] hover:bg-[#F0F0F0] hover:text-black"
                      } ${isPlaying ? "opacity-60 cursor-not-allowed" : ""}`}
                    >
                      {page.icon === "database" ? <Database className={`w-3.5 h-3.5 ${currentFile === page.id ? "text-[#FF6B52]" : "text-gray-400"}`} /> :
                       page.icon === "message" ? <MessageSquare className={`w-3.5 h-3.5 ${currentFile === page.id ? "text-[#FF6B52]" : "text-gray-400"}`} /> :
                       <FileText className={`w-3.5 h-3.5 ${currentFile === page.id ? "text-[#FF6B52]" : "text-gray-400"}`} />}
                      <span className="truncate flex-1">{language === "zh" ? page.nameZh : page.nameEn}</span>
                      
                      {/* Trash key to delete this custom page */}
                      <span 
                        onClick={(e) => {
                          e.stopPropagation();
                          setCustomPages(prev => prev.filter(p => p.id !== page.id));
                          if (currentFile === page.id) setCurrentFile("doc");
                          setDemoLog(language === "zh" ? "已删除自定义的无代码页面。" : "Removed custom page from sidebar.");
                        }}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity p-0.5"
                      >
                        ×
                      </span>
                    </button>
                  ))}

                  {/* Add Page Dynamic Form Button */}
                  {!showAddSidebarPageForm ? (
                    <button
                      onClick={() => {
                        if (!isPlaying) setShowAddSidebarPageForm(true);
                      }}
                      disabled={isPlaying}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 text-left rounded border border-dashed border-gray-300 text-gray-400 hover:border-gray-400 hover:text-gray-600 cursor-pointer text-[9.5px] font-sans transition-colors mt-2"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{language === "zh" ? "+ 新建无代码页面" : "+ Create Custom Page"}</span>
                    </button>
                  ) : (
                    <div className="bg-white border border-gray-200 p-2.5 rounded-md mt-2 space-y-2 select-none">
                      <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">{language === "zh" ? "新建页面配置" : "New Page Details"}</div>
                      <input 
                        type="text"
                        value={newSidebarNameZh}
                        onChange={(e) => setNewSidebarNameZh(e.target.value)}
                        placeholder="页面中文名称 / Chinese Title"
                        className="w-full p-1 bg-gray-50 text-[9px] border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                      />
                      <input 
                        type="text"
                        value={newSidebarNameEn}
                        onChange={(e) => setNewSidebarNameEn(e.target.value)}
                        placeholder="英文名称 / English Title"
                        className="w-full p-1 bg-gray-50 text-[9px] border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                      />
                      
                      <div className="flex justify-between items-center gap-1.5 pt-1">
                        <span className="text-[8px] text-gray-400">{language === "zh" ? "类别" : "Type"}:</span>
                        <div className="flex bg-gray-100 p-0.5 rounded text-[8px] gap-1 shrink-0 font-sans scale-90">
                          <button 
                            type="button"
                            onClick={() => setNewSidebarIcon("file")}
                            className={`px-1.5 py-0.5 rounded cursor-pointer transition-all ${newSidebarIcon === "file" ? "bg-white text-black font-bold shadow-sm" : "text-gray-500"}`}
                          >
                            Doc
                          </button>
                          <button 
                            type="button"
                            onClick={() => setNewSidebarIcon("database")}
                            className={`px-1.5 py-0.5 rounded cursor-pointer transition-all ${newSidebarIcon === "database" ? "bg-white text-black font-bold shadow-sm" : "text-gray-500"}`}
                          >
                            DB
                          </button>
                          <button 
                            type="button"
                            onClick={() => setNewSidebarIcon("message")}
                            className={`px-1.5 py-0.5 rounded cursor-pointer transition-all ${newSidebarIcon === "message" ? "bg-white text-black font-bold shadow-sm" : "text-gray-500"}`}
                          >
                            Chat
                          </button>
                        </div>
                      </div>

                      <div className="flex justify-end gap-1 pt-1 text-[8px]">
                        <button 
                          type="button"
                          onClick={() => {
                            setShowAddSidebarPageForm(false);
                            setNewSidebarNameZh("");
                            setNewSidebarNameEn("");
                          }}
                          className="px-2 py-1 text-gray-500 hover:text-black border border-gray-200 rounded cursor-pointer"
                        >
                          {language === "zh" ? "取消" : "Cancel"}
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            if (!newSidebarNameZh.trim() || !newSidebarNameEn.trim()) return;
                            const nid = "cp_" + Date.now();
                            setCustomPages([
                              ...customPages,
                              {
                                id: nid,
                                nameZh: newSidebarNameZh.trim(),
                                nameEn: newSidebarNameEn.trim(),
                                icon: newSidebarIcon,
                                blocks: [
                                  { id: "cb1", type: "header", text: language === "zh" ? "🎉 您的全新协同画布" : "🎉 Your New Custom Canvas" },
                                  { id: "cb2", type: "text", text: language === "zh" ? "在新页面中，您可以自由插入多种段落或者复选里程碑。这与左下的物理联动在表现形式上完全对齐。" : "You can add custom blocks into this dynamic canvas. Changes synchronize in client-side memory." },
                                  { id: "cb3", type: "todo", text: language === "zh" ? "新建并校验某条流程契约" : "Setup custom validation checks", checked: false }
                                ]
                              }
                            ]);
                            setCurrentFile(nid);
                            setShowAddSidebarPageForm(false);
                            setNewSidebarNameZh("");
                            setNewSidebarNameEn("");
                            setDemoLog(language === "zh" 
                              ? `成功部署新页面「${newSidebarNameZh}」在您的无代码侧边目录！` 
                              : `Successfully docked new page "${newSidebarNameEn}" inside sidebar ledger directory.`);
                          }}
                          className="px-2 py-1 bg-[#FF6B52] text-white hover:bg-[#ff5538] font-bold rounded cursor-pointer"
                        >
                          {language === "zh" ? "创建" : "Create"}
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Technical indicators / layers */}
              <div>
                <span className="font-bold text-[#999999] tracking-wider block mb-2 uppercase flex items-center gap-1">
                  <Layers className="w-3 h-3 text-[#FF6B52]" />
                  <span>{t.platformLayers}</span>
                </span>
                <div className="space-y-1 px-1 text-[#777777] font-semibold text-[9px] uppercase tracking-wider">
                  <div className={`p-1 rounded ${currentFile === "market" ? "text-black bg-[#FF6B52]/10 font-bold" : ""}`}>
                    {language === 'zh' ? '• L4 多样式应用模块 (已激活)' : '• L4 Multi-format Apps (Active)'}
                  </div>
                  <div className={`p-1 rounded ${currentFile === "flow" ? "text-black bg-[#FF6B52]/5" : ""}`}>
                    {language === 'zh' ? '• L3 模块化通讯流程' : '• L3 LEGO workflows'}
                  </div>
                  <div className={`p-1 rounded ${currentFile === "db" ? "text-black bg-[#FF6B52]/5" : ""}`}>
                    {language === 'zh' ? '• L2 高性能关系型网格' : '• L2 Relational grid'}
                  </div>
                  <div className={`p-1 rounded ${currentFile === "doc" ? "text-black bg-[#FF6B52]/5" : ""}`}>
                    {language === 'zh' ? '• L1 原子块格式编辑器' : '• L1 Block structure wiki'}
                  </div>
                </div>
              </div>

              {/* Pro-Tips Widget */}
              <div className="p-2.5 bg-[#FF6B52]/5 border border-[#FF6B52]/10 rounded text-[9px] text-[#555555] font-sans leading-normal">
                <span className="font-bold text-black uppercase tracking-wide block mb-1">
                  {language === "zh" ? "无代码生产力大一统" : "Unified Productivity Hub"}
                </span>
                {language === "zh" 
                  ? "我们在这一工作底座中无缝贯通了文字、表格数据、音流对话与高层的多功能预设面板。您只需一个账号即可完全替代传统的五套裂碎软件系统！"
                  : "We have unified documentation, relational database networks, collaboration, and high-level visual widgets inside a single platform. One account entirely replaces 5 mismatched SaaS subscriptions!"
                }
              </div>
            </div>

            {/* Document Content Canvas Area (Col span 9) */}
            <div className="md:col-span-9 min-h-0 overflow-y-auto hide-scrollbar p-5 md:p-6 relative flex flex-col bg-white">
              
              {/* VIEW 1: Document Spec View */}
              {currentFile === "doc" && (
                <div className="space-y-6 max-w-xl w-full">
                  {activeTab === "automatic" ? (
                    <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-none pb-1">
                      {title}
                    </h3>
                  ) : (
                    <input
                      type="text"
                      aria-label="Document Title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={language === 'zh' ? '请输入文档标题...' : 'Enter document title...'}
                      className="font-sans text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-none border-b border-transparent focus:border-[#FF6B52] outline-none w-full pb-1"
                    />
                  )}

                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-start gap-2.5 group w-full">
                        
                        {item.type === "header" && (
                          <div className="flex items-center justify-between w-full">
                            <h4 className="font-sans font-bold text-black border-l-2 border-[#FF6B52] pl-2.5 text-sm md:text-base py-1">
                              {item.text}
                            </h4>
                            {activeTab === "manual" && (
                              <button 
                                onClick={() => handleDeleteItemBlock(item.id)}
                                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity p-1"
                                title="Delete structure block"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}

                        {item.type === "text" && (
                          <div className="w-full flex items-start justify-between gap-1.5">
                            {activeTab === "automatic" ? (
                              <p className="font-sans text-xs md:text-sm text-[#444444] leading-relaxed py-0.5">
                                {item.text}
                              </p>
                            ) : (
                              <textarea
                                rows={1}
                                aria-label="Text Block Content"
                                value={item.text}
                                onChange={(e) => handleTextChange(item.id, e.target.value)}
                                className="font-sans text-xs md:text-sm text-[#444444] leading-relaxed outline-none border-b border-transparent focus:border-gray-200 w-full resize-none py-0.5"
                              />
                            )}
                            
                            {activeTab === "manual" && (
                              <button 
                                onClick={() => handleDeleteItemBlock(item.id)}
                                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity p-1 shrink-0"
                                title="Delete Block"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}

                        {item.type === "todo" && (
                          <div className="flex items-center justify-between w-full gap-1.5 py-0.5">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() => handleCheckboxToggle(item.id)}
                                className="w-4 h-4 text-[#FF6B52] focus:ring-[#FF6B52] border-gray-300 accent-[#FF6B52] cursor-pointer"
                              />
                              {activeTab === "automatic" ? (
                                <span className={`font-sans text-xs md:text-sm ${item.checked ? "line-through text-[#B5B5B5]" : "text-black"}`}>
                                  {item.text}
                                </span>
                              ) : (
                                <input
                                  type="text"
                                  aria-label="Todo Text"
                                  value={item.text}
                                  onChange={(e) => handleTextChange(item.id, e.target.value)}
                                  className={`font-sans text-xs md:text-sm outline-none border-b border-transparent focus:border-gray-100 ${item.checked ? "line-through text-[#B5B5B5]" : "text-black"}`}
                                />
                              )}
                            </div>

                            {activeTab === "manual" && (
                              <button 
                                onClick={() => handleDeleteItemBlock(item.id)}
                                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity p-1"
                                title="Delete Block"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                        
                      </div>
                    ))}
                    
                    {items.length === 0 && (
                      <p className="font-sans text-xs text-gray-300 italic pt-6">
                        {language === "zh" ? "暂无文档内容，点击右上方 [+ 新增富文本组件] 创建您的模块。" : "No Blocks found. Use block inserter above to build content."}
                      </p>
                    )}

                    {/* Add Doc Block Dynamic Input Form */}
                    <div className="mt-8 pt-6 border-t border-gray-150 space-y-3 bg-[#FCFCFC]/50 p-4 rounded-lg border border-dashed border-gray-200">
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider leading-none">
                        {language === "zh" ? "✍️ 往产品草案中追加新模块规格" : "✍️ Insert New Draft Specification to Product Spec"}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={newBlockText}
                          onChange={(e) => setNewBlockText(e.target.value)}
                          placeholder={language === "zh" ? "请输入要新增的草案规格内容 (如 'Q4 启动全平台公测')..." : "Type new specification draft content (e.g., 'Launch public beta in Q4')..."}
                          className="flex-1 text-xs px-3 py-2 bg-white border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                        />
                        <div className="flex gap-2">
                          <select
                            value={newBlockType}
                            onChange={(e) => setNewBlockType(e.target.value as any)}
                            className="text-xs font-sans bg-white border border-gray-200 rounded px-2 py-2 outline-none cursor-pointer"
                          >
                            <option value="text">{language === "zh" ? "正文 Paragraph" : "Paragraph"}</option>
                            <option value="header">{language === "zh" ? "子标题 Heading" : "Heading"}</option>
                            <option value="todo">{language === "zh" ? "任务清单 Todo" : "Todo"}</option>
                          </select>
                          <button
                            type="button"
                            onClick={handleAddCustomBlock}
                            className="text-xs cursor-pointer bg-[#FF6B52] text-white px-4 py-2 hover:bg-[#ff5538] font-bold rounded flex items-center gap-1 transition-colors whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{language === "zh" ? "插入草案" : "Insert Draft"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW 5: Custom Dynamic Sidebar Workspace Template */}
              {currentFile.startsWith("cp_") && (() => {
                const activePage = customPages.find(p => p.id === currentFile);
                if (!activePage) return null;
                return (
                  <div className="space-y-6 max-w-xl w-full">
                    {/* Page header */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {activePage.icon === "database" ? <Database className="w-5 h-5 text-[#FF6B52]" /> :
                         activePage.icon === "message" ? <MessageSquare className="w-5 h-5 text-[#FF6B52]" /> :
                         <FileText className="w-5 h-5 text-[#FF6B52]" />}
                        {activeTab === "automatic" ? (
                          <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-none pb-1">
                            {language === "zh" ? activePage.nameZh : activePage.nameEn}
                          </h3>
                        ) : (
                          <input
                            type="text"
                            aria-label="Custom Page Title"
                            value={language === "zh" ? activePage.nameZh : activePage.nameEn}
                            onChange={(e) => {
                              setCustomPages(prev => prev.map(p => {
                                if (p.id === activePage.id) {
                                  return language === "zh" 
                                    ? { ...p, nameZh: e.target.value }
                                    : { ...p, nameEn: e.target.value };
                                }
                                return p;
                              }));
                            }}
                            className="font-sans text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-none border-b border-transparent focus:border-[#FF6B52] outline-none w-full pb-1"
                          />
                        )}
                      </div>
                      <p className="text-[9px] font-sans text-gray-400">
                        {language === "zh" ? `无代码集成页面 • ID: ${activePage.id}` : `No-Code Custom Page • ID: ${activePage.id}`}
                      </p>
                    </div>

                    {/* Quick block insert header inside page */}
                    {activeTab === "manual" && (
                      <div className="bg-gray-50 border border-gray-200 rounded p-2.5 flex items-center justify-between gap-1.5 flex-wrap">
                        <span className="text-[10px] font-medium text-gray-500 font-sans">{language === "zh" ? "➕ 在页面中插入新积木内容" : "➕ Insert contents block into canvas"}:</span>
                        <div className="flex gap-1">
                          <button 
                            type="button"
                            onClick={() => {
                              setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                ...p,
                                blocks: [...p.blocks, { id: "b_" + Date.now(), type: "header", text: language === "zh" ? "🔍 新增分项标头" : "New Subheading" }]
                              } : p));
                              setDemoLog(language === "zh" ? "在自定义页面插入了标头组件。" : "Inserted Subheading block.");
                            }}
                            className="text-[9px] font-sans bg-white border border-gray-200 hover:border-black px-2 py-0.5 rounded cursor-pointer transition-colors"
                          >
                            + Header
                          </button>
                          <button 
                            type="button"
                            onClick={() => {
                              setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                ...p,
                                blocks: [...p.blocks, { id: "b_" + Date.now(), type: "text", text: language === "zh" ? "这是一行可自定编辑的富文本段落内容。" : "This is a custom interactive paragraph body text." }]
                              } : p));
                              setDemoLog(language === "zh" ? "在自定义页面插入了文字段落块。" : "Inserted Paragraph block.");
                            }}
                            className="text-[9px] font-sans bg-white border border-gray-200 hover:border-black px-2 py-0.5 rounded cursor-pointer transition-colors"
                          >
                            + Text
                          </button>
                          <button 
                            type="button"
                            onClick={() => {
                              setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                ...p,
                                blocks: [...p.blocks, { id: "b_" + Date.now(), type: "todo", text: language === "zh" ? "待办协作规划任务" : "A new pending milestone task", checked: false }]
                              } : p));
                              setDemoLog(language === "zh" ? "在自定义页面插入了复选打勾项。" : "Inserted Checkbox block.");
                            }}
                            className="text-[9px] font-sans bg-white border border-gray-200 hover:border-black px-2 py-0.5 rounded cursor-pointer transition-colors"
                          >
                            + Checklist
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Rendering Blocks list inside custom page */}
                    <div className="space-y-4">
                      {activePage.blocks.map(block => (
                        <div key={block.id} className="flex items-start gap-2.5 group w-full">
                          
                          {block.type === "header" && (
                            <div className="flex items-center justify-between w-full">
                              {activeTab === "automatic" ? (
                                <h4 className="font-sans font-bold text-black border-l-2 border-[#FF6B52] pl-2.5 text-sm md:text-base py-1">
                                  {block.text}
                                </h4>
                              ) : (
                                <input
                                  type="text"
                                  aria-label="Header content text"
                                  value={block.text}
                                  onChange={(e) => {
                                    setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                      ...p,
                                      blocks: p.blocks.map(b => b.id === block.id ? { ...b, text: e.target.value } : b)
                                    } : p));
                                  }}
                                  className="font-sans font-bold text-black border-l-2 border-[#FF6B52] pl-2.5 text-sm md:text-base py-1 bg-transparent border-b border-transparent focus:border-gray-200 outline-none w-full"
                                />
                              )}
                              {activeTab === "manual" && (
                                <button 
                                  type="button"
                                  onClick={() => {
                                    setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                      ...p,
                                      blocks: p.blocks.filter(b => b.id !== block.id)
                                    } : p));
                                  }}
                                  className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity p-1 shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          )}

                          {block.type === "text" && (
                            <div className="w-full flex items-start justify-between gap-1.5">
                              {activeTab === "automatic" ? (
                                <p className="font-sans text-xs md:text-sm text-[#444444] leading-relaxed py-0.5">
                                  {block.text}
                                </p>
                              ) : (
                                <textarea
                                  rows={1}
                                  aria-label="Custom Block Text"
                                  value={block.text}
                                  onChange={(e) => {
                                    setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                      ...p,
                                      blocks: p.blocks.map(b => b.id === block.id ? { ...b, text: e.target.value } : b)
                                    } : p));
                                  }}
                                  className="font-sans text-xs md:text-sm text-[#444444] leading-relaxed outline-none border-b border-transparent focus:border-gray-200 w-full resize-none py-0.5"
                                />
                              )}
                              {activeTab === "manual" && (
                                <button 
                                  type="button"
                                  onClick={() => {
                                    setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                      ...p,
                                      blocks: p.blocks.filter(b => b.id !== block.id)
                                    } : p));
                                  }}
                                  className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity p-1 shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          )}

                          {block.type === "todo" && (
                            <div className="flex items-center justify-between w-full gap-1.5 py-0.5">
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={block.checked}
                                  onChange={() => {
                                    setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                      ...p,
                                      blocks: p.blocks.map(b => b.id === block.id ? { ...b, checked: !b.checked } : b)
                                    } : p));
                                  }}
                                  className="w-4 h-4 text-[#FF6B52] focus:ring-[#FF6B52] border-gray-300 accent-[#FF6B52] cursor-pointer shrink-0"
                                />
                                {activeTab === "automatic" ? (
                                  <span className={`font-sans text-xs md:text-sm ${block.checked ? "line-through text-[#B5B5B5]" : "text-black"}`}>
                                    {block.text}
                                  </span>
                                ) : (
                                  <input
                                    type="text"
                                    aria-label="Custom Block Checklist"
                                    value={block.text}
                                    onChange={(e) => {
                                      setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                        ...p,
                                        blocks: p.blocks.map(b => b.id === block.id ? { ...b, text: e.target.value } : b)
                                      } : p));
                                    }}
                                    className={`font-sans text-xs md:text-sm outline-none border-b border-transparent focus:border-gray-100 ${block.checked ? "line-through text-[#B5B5B5]" : "text-black"}`}
                                  />
                                )}
                              </div>
                              {activeTab === "manual" && (
                                <button 
                                  type="button"
                                  onClick={() => {
                                    setCustomPages(prev => prev.map(p => p.id === activePage.id ? {
                                      ...p,
                                      blocks: p.blocks.filter(b => b.id !== block.id)
                                    } : p));
                                  }}
                                  className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity p-1 shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* VIEW 2: Relational Database Grid View */}
              {currentFile === "db" && (
                <div className="w-full space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-gray-100 pb-2 shrink-0">
                    <div>
                      <h3 className="font-sans text-lg md:text-xl font-bold text-black flex items-center gap-2">
                        <Database className="w-4 h-4 text-[#FF6B52]" />
                        <span>{language === "zh" ? "客户战略总表 (L2 Grid)" : "Client Database Ledger (L2 Grid)"}</span>
                      </h3>
                      <p className="text-[10px] font-sans text-[#999999] mt-0.5">
                        {language === "zh" ? "包含内置计算求和的高性能软件行，每个数据卡片对应一位核心客户" : "Relational tables showing interactive cells, status dots, and live formula sum rows."}
                      </p>
                    </div>
                  </div>

                  {/* HTML database table */}
                  <div className="overflow-x-auto border border-gray-200 rounded">
                    <table className="w-full text-left border-collapse font-sans text-xs">
                      <thead>
                        <tr className="bg-[#FAFAFA] border-b border-gray-200 font-sans text-[10px] text-gray-500 uppercase">
                          <th className="p-2 font-semibold">{language === "zh" ? "客户全称" : "Name"}</th>
                          <th className="p-2 font-semibold">{language === "zh" ? "签约状态" : "Status"}</th>
                          <th className="p-2 font-semibold text-right">{language === "zh" ? "专项预算" : "Budget"}</th>
                          <th className="p-2 font-semibold">{language === "zh" ? "主负责人" : "Manager"}</th>
                          {activeTab === "manual" && <th className="p-2 text-center"></th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {dbRows.map((row) => (
                          <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                            {/* Name cell */}
                            <td className="p-2">
                              {activeTab === "automatic" ? (
                                <span className="font-medium text-black">{row.name}</span>
                              ) : (
                                <input
                                  type="text"
                                  aria-label="Client Name"
                                  value={row.name}
                                  onChange={(e) => handleDbRowChange(row.id, "name", e.target.value)}
                                  className="font-medium text-black bg-transparent border-b border-transparent focus:border-[#FF6B52] outline-none w-full"
                                />
                              )}
                            </td>

                            {/* Status cell with dropdown option */}
                            <td className="p-2">
                              {activeTab === "automatic" ? (
                                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium font-sans ${
                                  row.status === "Active" ? "bg-green-50 text-green-700" :
                                  row.status === "In Progress" ? "bg-amber-50 text-amber-700" :
                                  "bg-gray-100 text-gray-600"
                                }`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${
                                    row.status === "Active" ? "bg-green-500" :
                                    row.status === "In Progress" ? "bg-amber-500" :
                                    "bg-gray-400"
                                  }`} />
                                  {row.status}
                                </span>
                              ) : (
                                <select
                                  aria-label="Project Status"
                                  value={row.status}
                                  onChange={(e) => handleDbRowChange(row.id, "status", e.target.value)}
                                  className="text-[10px] font-sans border border-gray-200 rounded px-1.5 py-0.5 outline-none bg-white cursor-pointer"
                                >
                                  <option value="Active">Active</option>
                                  <option value="In Progress">In Progress</option>
                                  <option value="On Hold">On Hold</option>
                                </select>
                              )}
                            </td>

                            {/* Budget cell with number parsing */}
                            <td className="p-2 text-right">
                              {activeTab === "automatic" ? (
                                <span className="font-sans font-bold text-gray-900">${row.budget.toLocaleString()}</span>
                              ) : (
                                <div className="flex items-center justify-end font-sans">
                                  <span>$</span>
                                  <input
                                    type="number"
                                    aria-label="Client Budget"
                                    value={row.budget}
                                    onChange={(e) => handleDbRowChange(row.id, "budget", e.target.value)}
                                    className="bg-transparent text-right border-b border-transparent focus:border-[#FF6B52] outline-none w-20 font-bold"
                                  />
                                </div>
                              )}
                            </td>

                            {/* Owner cell */}
                            <td className="p-2">
                              <div className="flex items-center gap-1.5">
                                <div className="w-4 h-4 rounded-full bg-[#FF6B52]/10 text-[#FF6B52] flex items-center justify-center font-sans text-[8px] font-bold uppercase">
                                  {row.owner.slice(0, 2).replace(/\s/g, "")}
                                </div>
                                {activeTab === "automatic" ? (
                                  <span className="text-gray-600">{row.owner}</span>
                                ) : (
                                  <input
                                    type="text"
                                    aria-label="Manager"
                                    value={row.owner}
                                    onChange={(e) => handleDbRowChange(row.id, "owner", e.target.value)}
                                    className="text-gray-600 bg-transparent border-b border-transparent focus:border-[#FF6B52] outline-none w-24"
                                  />
                                )}
                              </div>
                            </td>

                            {/* Delete column in manual style */}
                            {activeTab === "manual" && (
                              <td className="p-2 text-center">
                                <button
                                  onClick={() => deleteDbRow(row.id)}
                                  className="text-gray-300 hover:text-red-500 p-1 transition-colors"
                                  title="Delete Record"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            )}
                          </tr>
                        ))}

                        {/* Totals Formula Row */}
                        <tr className="bg-gray-50/70 border-t border-gray-200 font-sans text-[11px] font-bold">
                          <td className="p-2 text-gray-500 uppercase">{language === "zh" ? "📊 自动统计总和 (Formula)" : "📊 Formula Sum total"}</td>
                          <td></td>
                          <td className="p-2 text-right text-[#FF6B52] font-semibold text-xs border-r border-transparent">
                            ${totalBudget.toLocaleString()}
                          </td>
                          <td className="p-2 text-[10px] text-gray-400 font-light italic">
                            {language === "zh" ? "动态联动求和" : "live reactivity"}
                          </td>
                          {activeTab === "manual" && <td></td>}
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {dbRows.length === 0 && (
                    <div className="text-center py-6 text-gray-300 italic text-xs font-sans">
                      {language === "zh" ? "表格暂无数据。点击上方的 [+ 新增数据行] 录入新关系表。" : "Database has been emptied. Click Add Row button to input details."}
                    </div>
                  )}

                  {/* Add Customer Dynamic Form */}
                  {activeTab === "manual" && (
                  <div className="mt-3 pt-3 border-t border-gray-150 space-y-2">
                    {!showAddClientForm ? (
                      <button
                        type="button"
                        onClick={() => setShowAddClientForm(true)}
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 border border-dashed border-gray-300 hover:border-[#FF6B52] rounded text-xs text-gray-500 hover:text-black transition-colors cursor-pointer font-sans font-medium"
                      >
                        <PlusCircle className="w-4 h-4 text-[#FF6B52]" />
                        <span>{language === "zh" ? "+ 增选核心战略客户" : "+ Add Core Client Strategy Record"}</span>
                      </button>
                    ) : (
                      <div className="bg-gray-50/60 border border-gray-200 rounded-lg p-4 space-y-3 select-none">
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider leading-none">
                          {language === "zh" ? "📈 配置登记新客户战略档案" : "📈 Register New Core Customer Strategy Profile"}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          <div className="space-y-1">
                            <label className="text-[10px] text-gray-400 font-sans uppercase">{language === "zh" ? "客户全称" : "Client Name"}</label>
                            <input 
                              type="text"
                              value={newDbClientName}
                              onChange={(e) => setNewDbClientName(e.target.value)}
                              placeholder={language === "zh" ? "如 NASA, OpenAI..." : "e.g. Acme, OpenAI..."}
                              className="w-full text-xs p-2 bg-white border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-gray-400 font-sans uppercase">{language === "zh" ? "签约状态" : "Status"}</label>
                            <select 
                              value={newDbClientStatus}
                              onChange={(e) => setNewDbClientStatus(e.target.value)}
                              className="w-full text-xs p-2 bg-white border border-gray-200 rounded focus:border-[#FF6B52] outline-none cursor-pointer"
                            >
                              <option value="Active">Active</option>
                              <option value="In Progress">In Progress</option>
                              <option value="On Hold">On Hold</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-gray-400 font-sans uppercase">{language === "zh" ? "专项预算 ($)" : "Budget ($)"}</label>
                            <input 
                              type="number"
                              value={newDbClientBudget === 0 ? "" : newDbClientBudget}
                              onChange={(e) => setNewDbClientBudget(Number(e.target.value))}
                              placeholder="30000"
                              className="w-full text-xs p-2 bg-white border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-gray-400 font-sans uppercase">{language === "zh" ? "主负责人" : "Manager"}</label>
                            <input 
                              type="text"
                              value={newDbClientOwner}
                              onChange={(e) => setNewDbClientOwner(e.target.value)}
                              placeholder={language === "zh" ? "如 Simon Last..." : "e.g. Toby Shorin..."}
                              className="w-full text-xs p-2 bg-white border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2 pt-1.5 text-[10px] font-sans">
                          <button 
                            type="button"
                            onClick={() => {
                              setShowAddClientForm(false);
                              setNewDbClientName("");
                              setNewDbClientStatus("Active");
                              setNewDbClientBudget(30000);
                              setNewDbClientOwner("");
                            }}
                            className="px-3 py-1.5 text-gray-500 hover:text-black border border-gray-200 rounded cursor-pointer animate-none bg-transparent"
                          >
                            {language === "zh" ? "取消" : "Cancel"}
                          </button>
                          <button 
                            type="button"
                            onClick={() => {
                              if (!newDbClientName.trim()) return;
                              const clientNameVal = newDbClientName.trim();
                              const ownerVal = newDbClientOwner.trim() || (language === "zh" ? "您 / You" : "You");
                              const budgetVal = Number(newDbClientBudget) || 10000;
                              
                              setDbRows([
                                ...dbRows,
                                {
                                  id: "r_custom_" + Date.now().toString().slice(-4),
                                  name: clientNameVal,
                                  status: newDbClientStatus,
                                  budget: budgetVal,
                                  owner: ownerVal
                                }
                              ]);
                              
                              setShowAddClientForm(false);
                              setNewDbClientName("");
                              setNewDbClientStatus("Active");
                              setNewDbClientBudget(30000);
                              setNewDbClientOwner("");
                              
                              setDemoLog(language === "zh" 
                                ? `成功追加新大客战略项目: ${clientNameVal}！预算已自动归并求和。` 
                                : `Successfully listed new accounts client target: ${clientNameVal}! formulas re-compiled live.`);
                            }}
                            className="px-3 py-1.5 bg-[#FF6B52] text-white hover:bg-[#ff5538] font-bold rounded cursor-pointer transition-colors"
                          >
                            {language === "zh" ? "列入系统战略库" : "Add Customer"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  )}
                </div>
              )}

              {/* VIEW 3: Collaborative Discussion Flows View */}
              {currentFile === "flow" && (
                <div className="w-full space-y-4">
                  <div className="border-b border-gray-100 pb-3">
                    <h3 className="font-sans text-xl md:text-2xl font-bold text-black flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-[#FF6B52]" />
                      <span>{language === "zh" ? "产品研发协同流水" : "Collaborative Team flow Chat (L3)"}</span>
                    </h3>
                    <p className="text-[10px] font-sans text-[#999999] mt-0.5">
                      {language === "zh" ? "无缝拼装在文档里的实时对话历史块单元，支持原地评论与快速归档" : "Coexisting with rich documents. Every comment thread is represented as custom block snippets."}
                    </p>
                  </div>

                  {/* Chat comments bubble list */}
                  <div className="space-y-3.5 max-w-xl max-h-[220px] overflow-y-auto pr-2">
                    {flowMessages.map((msg) => (
                      <div key={msg.id} className="flex gap-3 items-start bg-gray-50/70 hover:bg-gray-50 p-2.5 rounded-lg border border-gray-100 transition-colors">
                        <div className="w-6 h-6 rounded-md bg-black text-white flex items-center justify-center text-[10px] font-bold shrink-0 font-sans">
                          {msg.avatar}
                        </div>
                        <div className="space-y-1 w-full min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-sans text-xs font-bold text-black">{msg.author}</span>
                            <span className="font-sans text-[8px] text-gray-400">10:42 AM</span>
                          </div>
                          <p className="font-sans text-xs text-[#555555] leading-normal break-words">
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Post new message block */}
                  <form onSubmit={handlePostMessage} className="flex gap-2.5 pt-2 max-w-xl">
                    <input
                      type="text"
                      value={newMsgText}
                      onChange={(e) => setNewMsgText(e.target.value)}
                      placeholder={language === "zh" ? "输入一个团队协同富文本评论气泡..." : "Type collaborative sandbox comment..."}
                      className="font-sans text-xs bg-white border border-gray-300 focus:border-[#FF6B52] outline-none px-3.5 py-2.5 flex-grow transition-all"
                    />
                    <button
                      type="submit"
                      disabled={!newMsgText.trim()}
                      className="bg-[#FF6B52] cursor-pointer text-white px-5 py-2 hover:bg-[#ff5538] text-xs font-sans font-bold uppercase transition-colors shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Post
                    </button>
                  </form>
                </div>
              )}

              {/* VIEW 4: L4 Preset Multi-presentation Application Layout Templates */}
              {currentFile === "market" && (
                <div className="w-full space-y-6">
                  
                  {/* View Header with Sub-Categories matching the solution description */}
                  <div className="bg-[#FAFAFA] border border-gray-200 p-4 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Layers className="w-5 h-5 text-[#FF6B52]" />
                        <h4 className="font-sans font-bold text-sm text-black">
                          {language === "zh" ? "L4 级别内置应用与场景模板 (App Store Layouts)" : "Level 4 Multiformat Application Templates"}
                        </h4>
                      </div>
                      <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                        {language === "zh" 
                          ? "此版块展现了解决方案中所提及的高阶多样式应用组件。点击下方预置面板查看完整联动：" 
                          : "This workspace embeds custom layouts specified in our 5-tiered architectural formula. Switch cards below:"}
                      </p>
                    </div>

                    {/* Selector Buttons */}
                    <div className="flex bg-white p-1 border border-gray-200 rounded text-[10px] font-sans shrink-0">
                      <button 
                        onClick={() => { setActiveTemplate("wiki"); setDemoLog(language === "zh" ? "载入了高维结构化企业知识库模版。" : "Loaded enterprise knowledge base layout."); }}
                        disabled={isPlaying}
                        className={`px-2.5 py-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer ${activeTemplate === "wiki" ? "bg-black text-white font-bold" : "text-gray-500 hover:text-black"}`}
                      >
                        <Grid className="w-3 h-3" />
                        <span>{language === "zh" ? "企业知识库" : "Wiki Hub"}</span>
                      </button>
                      <button 
                        onClick={() => { setActiveTemplate("kanban"); setDemoLog(language === "zh" ? "载入了交互甘特看板模版。可以点击 Move 移动状态。" : "Loaded interactive task Kanban. Click Move arrow."); }}
                        disabled={isPlaying}
                        className={`px-2.5 py-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer ${activeTemplate === "kanban" ? "bg-black text-white font-bold" : "text-gray-500 hover:text-black"}`}
                      >
                        <Calendar className="w-3 h-3" />
                        <span>{language === "zh" ? "甘特任务看板" : "Kanban Board"}</span>
                      </button>
                      <button 
                        onClick={() => { setActiveTemplate("ledger"); setDemoLog(language === "zh" ? "载入了记账分析表格与进度条指标联动部件。" : "Loaded analytics expense tracking model."); }}
                        disabled={isPlaying}
                        className={`px-2.5 py-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer ${activeTemplate === "ledger" ? "bg-black text-white font-bold" : "text-gray-500 hover:text-black"}`}
                      >
                        <TrendingUp className="w-3 h-3" />
                        <span>{language === "zh" ? "多维财务账本" : "Ledger Analyst"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Sub-template Rendering 1: Corporate Wiki */}
                  {activeTemplate === "wiki" && (
                    <div className="border border-gray-150 rounded-lg p-5 bg-white space-y-4">
                      <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                        <div className="p-2 bg-[#FF6B52]/10 rounded text-[#FF6B52]">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="font-sans font-bold text-xs text-black uppercase tracking-wider">
                            {language === "zh" ? "应用场景一 • 各部门多功能知识库系统" : "PRESET WORKSPACE A • MULTIPLE KNOWLEDGE WEB WIKIS"}
                          </h5>
                          <p className="text-[10px] text-[#B5B5B5] font-sans uppercase">
                            Preset Category: Enterprise Knowledge Bases
                          </p>
                        </div>
                      </div>

                      {/* Wiki Two-Column Content block Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* 1. Global Specifications Manual Card */}
                        <button
                          onClick={() => {
                            setSelectedHandbook(selectedHandbook === "prd" ? null : "prd");
                            setDemoLog(language === "zh" 
                              ? "✨ 真实仿真模式：打开了【全新产品说明手册】进行交互参数配置及公式仿真检验" 
                              : "✨ Live Simulation Mode: Opened 'Global Specifications Manual' to test dynamic latency, DAU calculations.");
                          }}
                          className={`p-4 rounded-lg border transition-all duration-300 text-left outline-none cursor-pointer flex flex-col justify-between h-full select-none ${
                            selectedHandbook === "prd"
                              ? "bg-amber-50/50 border-[#FF6B52] shadow-sm ring-1 ring-[#FF6B52]"
                              : "bg-gray-50/70 hover:bg-gray-50 border-gray-155 hover:border-gray-200"
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h6 className="font-sans font-bold text-xs text-black border-l-2 border-[#FF6B52] pl-1.5">
                                {language === "zh" ? "🚀 全新产品说明手册" : "🚀 Global Specifications"}
                              </h6>
                              <span className={`text-[8px] font-semibold px-1.5 py-0.5 rounded ${
                                selectedHandbook === "prd" ? "bg-[#FF6B52]/10 text-[#FF6B52]" : "bg-gray-200/50 text-gray-500"
                              }`}>
                                {language === "zh" ? "已激活模拟" : "Simulate"}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                              {language === "zh" 
                                ? "结合数据联动公式仿真，支持根据同时在线用户量（DAU）等变量计算技术和服务器耗支指标。" 
                                : "Nests operational parameters like concurrent DAUs, dynamic throughput latencies & rule checkers using real reactive indicators."}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-dashed border-gray-200 w-full text-[9px] font-sans font-bold text-[#FF6B52]">
                            <Sparkles className="w-3 h-3 text-[#FF6B52]" />
                            <span>15,000 Concurrent Max</span>
                          </div>
                        </button>

                        {/* 2. HR Partner Board Manual Card */}
                        <button
                          onClick={() => {
                            setSelectedHandbook(selectedHandbook === "hr" ? null : "hr");
                            setDemoLog(language === "zh" 
                              ? "✨ 真实仿真模式：打开了【人力伙伴大本营】行权计算器与全员协同入职任务手册！" 
                              : "✨ Live Simulation Mode: Opened 'People & Operational Portal' with options calculators & directory profiles.");
                          }}
                          className={`p-4 rounded-lg border transition-all duration-300 text-left outline-none cursor-pointer flex flex-col justify-between h-full select-none ${
                            selectedHandbook === "hr"
                              ? "bg-indigo-50/40 border-indigo-400 shadow-sm ring-1 ring-indigo-400"
                              : "bg-gray-50/70 hover:bg-gray-50 border-gray-155 hover:border-gray-200"
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h6 className="font-sans font-bold text-xs text-black border-l-2 border-indigo-400 pl-1.5">
                                {language === "zh" ? "👥 人力伙伴大本营" : "👥 People & Operational Portal"}
                              </h6>
                              <span className={`text-[8px] font-semibold px-1.5 py-0.5 rounded ${
                                selectedHandbook === "hr" ? "bg-indigo-50 text-indigo-600" : "bg-gray-200/50 text-gray-500"
                              }`}>
                                {language === "zh" ? "已激活模拟" : "Simulate"}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                              {language === "zh" 
                                ? "涵盖内置分期行权估值分析器（Equity Calculator）、入职协作勾选清单、多部门合伙人简介。" 
                                : "Leverage local option vesting rules, interactive onboarding checklists, and core partner portfolio cards."}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-dashed border-gray-200 w-full text-[9px] font-sans font-bold text-indigo-400">
                            <Layers className="w-3 h-3 text-indigo-400" />
                            <span>Calculated Value Sync</span>
                          </div>
                        </button>
                      </div>

                      {/* --- ACTIVE HANDBOOK PREVIEW BLOCK --- */}
                      {selectedHandbook === "prd" && (
                        <div className="border border-[#FF6B52]/20 bg-amber-50/10 rounded-lg p-5 mt-4 space-y-4 shadow-[inset_0_1px_3px_rgba(0,0,0,0.01)] transition-all">
                          {/* Top Header of spec manual simulation */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200/60 pb-3">
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5 text-[10px] font-sans text-gray-400">
                                <FileText className="w-3 h-3 text-[#FF6B52]" />
                                <span>WORKSPACE_SPEC / DESIGN_BOARD / v1.5</span>
                              </div>
                              <h5 className="font-sans font-extrabold text-[#FF6B52] text-xs flex items-center gap-1.5">
                                <span>{language === "zh" ? "模拟：产品说明手册技术工作区" : "Simulator: Specs Manual Technical Workspace"}</span>
                              </h5>
                            </div>

                            {/* Internal Navigation Sub-tabs inside handbook */}
                            <div className="flex bg-white border border-gray-350 p-0.5 rounded text-[9px] font-sans">
                              <button 
                                onClick={() => setPrdActiveTab("overview")}
                                className={`px-2 py-1 rounded transition-colors ${prdActiveTab === "overview" ? "bg-black text-white font-bold" : "text-gray-500 hover:text-black"}`}
                              >
                                {language === "zh" ? "网载负载公式" : "Load Metric"}
                              </button>
                              <button 
                                onClick={() => setPrdActiveTab("architecture")}
                                className={`px-2 py-1 rounded transition-colors ${prdActiveTab === "architecture" ? "bg-black text-white font-bold" : "text-gray-500 hover:text-black"}`}
                              >
                                {language === "zh" ? "乐高积木约束" : "Block Rules"}
                              </button>
                            </div>
                          </div>

                          {/* Sub-tab 1: Network / Load Simulator Formula */}
                          {prdActiveTab === "overview" && (
                            <div className="space-y-4">
                              <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                                {language === "zh"
                                  ? "拖动下方滑块模拟每日活跃用户数量。底座系统将通过公式，自动响应并预测服务器压力、所需带宽与承载响应时间："
                                  : "Drag slider to configure Daily Active Users. The workspace automatically computes estimated scale factors using embedded formula link:"}
                              </p>

                              {/* Interactive Slider */}
                              <div className="bg-gray-50/70 border border-gray-200 p-4 rounded-md space-y-3">
                                <div className="flex items-center justify-between text-[11px] font-sans">
                                  <span className="text-gray-600 font-semibold">{language === "zh" ? "虚拟每日活跃用户 (DAU)" : "Simulated Active Users (DAU)"}</span>
                                  <span className="text-[#FF6B52] font-extrabold text-xs">{prdVotingUsers.toLocaleString()} Users / 天</span>
                                </div>
                                <input 
                                  type="range"
                                  min="2000"
                                  max="100000"
                                  step="2000"
                                  value={prdVotingUsers}
                                  onChange={(e) => {
                                    setPrdVotingUsers(Number(e.target.value));
                                  }}
                                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF6B52]"
                                />

                                {/* Formula output grid */}
                                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-200 border-dashed">
                                  <div className="p-2 bg-white rounded border border-gray-100 space-y-0.5 text-center">
                                    <div className="text-[8px] font-sans text-gray-400 uppercase">{language === "zh" ? "出口频宽" : "Bandwidth"}</div>
                                    <div className="text-xs font-sans font-bold text-black text-center">{(prdVotingUsers * 0.003).toFixed(2)} MB/s</div>
                                  </div>
                                  <div className="p-2 bg-white rounded border border-gray-100 space-y-0.5 text-center">
                                    <div className="text-[8px] font-sans text-gray-400 uppercase">{language === "zh" ? "并行吞吐" : "Throughput"}</div>
                                    <div className="text-xs font-sans font-bold text-black text-center">{(prdVotingUsers * 0.28).toFixed(0)} QPS</div>
                                  </div>
                                  <div className="p-2 bg-white rounded border border-gray-100 space-y-0.5 text-center">
                                    <div className="text-[8px] font-sans text-gray-400 uppercase">{language === "zh" ? "核心延迟估" : "Target Latency"}</div>
                                    <div className="text-xs font-sans font-bold text-emerald-600 text-center">{(12 + prdVotingUsers / 8000).toFixed(1)} ms</div>
                                  </div>
                                </div>
                              </div>

                              {/* Save specs button */}
                              <div className="flex items-center justify-between pt-1">
                                <span className="text-[9px] font-sans text-gray-400">
                                  {language === "zh" ? "* 修改将直接联动写入底层系统变量" : "* All formulas react locally inside client browser state"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPrdSystemApproved(!prdSystemApproved);
                                    if(!prdSystemApproved) {
                                      setDemoLog(language === "zh" ? "成功签署并核准了该说明手册規格！" : "Successfully approved the technical specification document!");
                                    } else {
                                      setDemoLog(language === "zh" ? "取消签署。规格重新变回起草中状态。" : "Withdrew signature approval. Specification status reset to Draft.");
                                    }
                                  }}
                                  className={`px-3.5 py-1.5 font-sans text-[10px] cursor-pointer rounded transition-all duration-200 flex items-center gap-1 font-bold ${
                                    prdSystemApproved ? "bg-emerald-50 border border-emerald-300 text-emerald-700 font-bold" : "bg-[#FF6B52] hover:bg-[#ff5538] text-white"
                                  }`}
                                >
                                  {prdSystemApproved ? "✓ Signed & Approved" : "Sign Off Specifications 手册签署发布"}
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Sub-tab 2: Lego block rules checking */}
                          {prdActiveTab === "architecture" && (
                            <div className="space-y-3">
                              <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                                {language === "zh"
                                  ? "说明手册规定了该系统编译组件必须遵循的乐高原子规则。您可以实时测试各组件的合规检查状态："
                                  : "Rules defined in our product design schema. Click to validate or invalidate rule block constraints dynamic status:"}
                              </p>

                              <div className="space-y-2">
                                {prdItems.map((item) => (
                                  <div key={item.id} className="flex items-center justify-between p-2.5 bg-white border border-gray-100 rounded-md">
                                    <span className="font-sans text-[10px] text-gray-700 pr-2">
                                      {language === "zh" ? item.descZh : item.descEn}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPrdItems(prev => prev.map(p => p.id === item.id ? { ...p, valid: !p.valid } : p));
                                        setDemoLog(language === "zh" ? `更新了条目 [${item.id}] 的契约有效校验位。` : `Modified strict verification signature status for core entry index.`);
                                      }}
                                      className={`text-[9px] font-sans cursor-pointer px-2 py-0.5 rounded border transition-colors ${
                                        item.valid 
                                          ? "bg-green-50 text-green-700 border-green-200 font-bold" 
                                          : "bg-red-50 text-red-700 border-red-200 font-bold"
                                      }`}
                                    >
                                      {item.valid ? "VALID / 符合" : "INVALID / 偏离"}
                                    </button>
                                  </div>
                                ))}

                                {/* Add Custom Handbook Check Rule button */}
                                {!showAddPrdRuleForm ? (
                                  <button
                                    type="button"
                                    onClick={() => setShowAddPrdRuleForm(true)}
                                    className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-gray-300 hover:border-[#FF6B52] rounded text-[10px] text-gray-400 hover:text-[#FF6B52] transition-colors cursor-pointer font-sans"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>{language === "zh" ? "+ 创建说明手册规则约束" : "+ New Spec Guideline Constraint"}</span>
                                  </button>
                                ) : (
                                  <div className="bg-white border border-gray-200 rounded p-3 space-y-2 shadow-sm select-none">
                                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
                                      {language === "zh" ? "新建物理规则对齐位" : "Setup Interactive Spec Constraint"}
                                    </div>
                                    <input 
                                      type="text"
                                      value={newPrdRuleZh}
                                      onChange={(e) => setNewPrdRuleZh(e.target.value)}
                                      placeholder="请输入规则条目的中文说明字..."
                                      className="w-full text-xs p-1.5 bg-gray-50 border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                                    />
                                    <input 
                                      type="text"
                                      value={newPrdRuleEn}
                                      onChange={(e) => setNewPrdRuleEn(e.target.value)}
                                      placeholder="Rule details text description in English..."
                                      className="w-full text-xs p-1.5 bg-gray-50 border border-gray-200 rounded focus:border-[#FF6B52] outline-none font-sans"
                                    />
                                    <div className="flex justify-end gap-1.5 pt-1 text-[9px] font-sans">
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setShowAddPrdRuleForm(false);
                                          setNewPrdRuleZh("");
                                          setNewPrdRuleEn("");
                                        }}
                                        className="px-2.5 py-1 text-gray-500 hover:text-black border border-gray-200 rounded cursor-pointer"
                                      >
                                        {language === "zh" ? "取消" : "Cancel"}
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          if (!newPrdRuleZh.trim() || !newPrdRuleEn.trim()) return;
                                          setPrdItems([
                                            ...prdItems,
                                            {
                                              id: "p_" + Date.now().toString().slice(-4),
                                              descZh: newPrdRuleZh.trim(),
                                              descEn: newPrdRuleEn.trim(),
                                              valid: true
                                            }
                                          ]);
                                          setShowAddPrdRuleForm(false);
                                          setNewPrdRuleZh("");
                                          setNewPrdRuleEn("");
                                          setDemoLog(language === "zh" 
                                            ? "成功为产品说明手册添加了新的技术审核规范条目！" 
                                            : "Successfully loaded custom validation constraint checker for architecture guidelines.");
                                        }}
                                        className="px-2.5 py-1 bg-[#FF6B52] text-white hover:bg-[#ff5538] hover:text-white font-bold rounded cursor-pointer"
                                      >
                                        {language === "zh" ? "添加规则" : "Add Constraint"}
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* --- SECOND HANDBOOK SIMULATION: HR & EQUITY PORTAL --- */}
                      {selectedHandbook === "hr" && (
                        <div className="border border-indigo-400/20 bg-indigo-50/5 rounded-lg p-5 mt-4 space-y-4 shadow-[inset_0_1px_3px_rgba(0,0,0,0.01)] transition-all animate-fadeIn">
                          {/* HR Manual simulated header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200/60 pb-3">
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5 text-[10px] font-sans text-gray-400">
                                <User className="w-3 h-3 text-indigo-500" />
                                <span>WORKSPACE_HR / EMPLOYEES_PARTNERS / DIRECTORY</span>
                              </div>
                              <h5 className="font-sans font-extrabold text-indigo-600 text-xs flex items-center gap-1.5">
                                <span>{language === "zh" ? "模拟：人力伙伴业务大本营工作区" : "Simulator: People & Partner Operations Board"}</span>
                              </h5>
                            </div>

                            {/* Sub tab navigation for HR section */}
                            <div className="flex bg-white border border-gray-200 p-0.5 rounded text-[9px] font-sans">
                              <button 
                                onClick={() => setHrActiveTab("checklist")}
                                className={`px-2 py-1 rounded transition-colors ${hrActiveTab === "checklist" ? "bg-indigo-600 text-white font-bold" : "text-gray-500 hover:text-indigo-600"}`}
                              >
                                {language === "zh" ? "入职协作清单" : "Checklist"}
                              </button>
                              <button 
                                onClick={() => setHrActiveTab("equity")}
                                className={`px-2 py-1 rounded transition-colors ${hrActiveTab === "equity" ? "bg-indigo-600 text-white font-bold" : "text-gray-500 hover:text-indigo-600"}`}
                              >
                                {language === "zh" ? "期权行权分析" : "Equity Calc"}
                              </button>
                              <button 
                                onClick={() => setHrActiveTab("team")}
                                className={`px-2 py-1 rounded transition-colors ${hrActiveTab === "team" ? "bg-indigo-600 text-white font-bold" : "text-gray-500 hover:text-indigo-600"}`}
                              >
                                {language === "zh" ? "合伙架构人选" : "Directory"}
                              </button>
                            </div>
                          </div>

                          {/* HR Subtab 1: Onboarding Checklist */}
                          {hrActiveTab === "checklist" && (
                            <div className="space-y-4">
                              <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                                {language === "zh"
                                  ? "入职任务列表。实时点击各任务块标记已读或完工，系统将自动联动计算最终进度比例："
                                  : "Interactive partner onboarding dashboard. Check items off below to query completed progress bar changes dynamically:"}
                              </p>

                              {/* Progress bar */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-[10px] font-sans text-gray-500">
                                  <span>{language === "zh" ? "入职说明手续进度" : "Onboarding Milestones Completed"}</span>
                                  <span className="font-bold text-indigo-600">
                                    {(hrOnboardingTasks.filter(t => t.checked).length / hrOnboardingTasks.length * 100).toFixed(0)}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden border border-gray-200 shadow-inner">
                                  <div 
                                    className="bg-indigo-500 h-full transition-all duration-300" 
                                    style={{ width: `${(hrOnboardingTasks.filter(t => t.checked).length / hrOnboardingTasks.length * 100).toFixed(0)}%` }}
                                  />
                                </div>
                              </div>

                              {/* Checks items */}
                              <div className="space-y-2">
                                {hrOnboardingTasks.map((task) => (
                                  <label key={task.id} className="flex items-start gap-2.5 p-2 bg-white hover:bg-[#FAFAFA] border border-gray-100 rounded cursor-pointer select-none transition-colors">
                                    <input 
                                      type="checkbox"
                                      checked={task.checked}
                                      onChange={() => {
                                        setHrOnboardingTasks(prev => prev.map(t => t.id === task.id ? { ...t, checked: !t.checked } : t));
                                        const count = hrOnboardingTasks.map(t => t.id === task.id ? { ...t, checked: !t.checked } : t).filter(t => t.checked).length;
                                        setDemoLog(language === "zh" 
                                          ? `完成度更新：您已签署核对其中 ${count} / ${hrOnboardingTasks.length} 项伙伴手续。` 
                                          : `Progress updated: Completed ${count} of ${hrOnboardingTasks.length} onboarding milestones.`);
                                      }}
                                      className="w-3.5 h-3.5 mt-0.5 text-indigo-600 border-gray-300 hover:border-indigo-400 rounded focus:ring-indigo-400 accent-indigo-600 cursor-pointer"
                                    />
                                    <span className={`font-sans text-[10px] text-gray-700 ${task.checked ? "line-through text-gray-400" : ""}`}>
                                      {language === "zh" ? task.textZh : task.textEn}
                                    </span>
                                  </label>
                                ))}

                                {/* Add Onboarding Task dynamic form */}
                                {!showAddHrTaskForm ? (
                                  <button
                                    type="button"
                                    onClick={() => setShowAddHrTaskForm(true)}
                                    className="w-full flex items-center justify-center gap-1.5 py-1.5 border border-dashed border-gray-300 hover:border-indigo-400 rounded text-[10px] text-gray-400 hover:text-indigo-600 transition-colors cursor-pointer font-sans"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>{language === "zh" ? "+ 增加入职规范勾选项" : "+ Add Onboarding Milestone"}</span>
                                  </button>
                                ) : (
                                  <div className="bg-white border border-gray-200 rounded p-3 space-y-2 shadow-sm select-none">
                                    <div className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest leading-none mb-1">
                                      {language === "zh" ? "配置新入职核对事宜" : "New Onboarding Milestone Details"}
                                    </div>
                                    <input 
                                      type="text"
                                      value={newHrTaskZh}
                                      onChange={(e) => setNewHrTaskZh(e.target.value)}
                                      placeholder="请输入入职事项的中文描述..."
                                      className="w-full text-xs p-1.5 bg-gray-50 border border-gray-200 rounded focus:border-indigo-500 outline-none font-sans"
                                    />
                                    <input 
                                      type="text"
                                      value={newHrTaskEn}
                                      onChange={(e) => setNewHrTaskEn(e.target.value)}
                                      placeholder="Task description content in English..."
                                      className="w-full text-xs p-1.5 bg-gray-50 border border-gray-200 rounded focus:border-indigo-500 outline-none font-sans"
                                    />
                                    <div className="flex justify-end gap-1.5 pt-1 text-[9px] font-sans">
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setShowAddHrTaskForm(false);
                                          setNewHrTaskZh("");
                                          setNewHrTaskEn("");
                                        }}
                                        className="px-2.5 py-1 text-gray-400 hover:text-black border border-gray-200 rounded cursor-pointer"
                                      >
                                        {language === "zh" ? "取消" : "Cancel"}
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          if (!newHrTaskZh.trim() || !newHrTaskEn.trim()) return;
                                          setHrOnboardingTasks([
                                            ...hrOnboardingTasks,
                                            {
                                              id: "hrot_" + Date.now().toString().slice(-4),
                                              textZh: newHrTaskZh.trim(),
                                              textEn: newHrTaskEn.trim(),
                                              checked: false
                                            }
                                          ]);
                                          setShowAddHrTaskForm(false);
                                          setNewHrTaskZh("");
                                          setNewHrTaskEn("");
                                          setDemoLog(language === "zh" 
                                            ? "已成功将该入职规范写入您的人力伙伴清单！" 
                                            : "Successfully listed custom partner onboarding requirement.");
                                        }}
                                        className="px-2.5 py-1 bg-indigo-600 text-white hover:bg-indigo-700 hover:text-white font-bold rounded cursor-pointer"
                                      >
                                        {language === "zh" ? "添加" : "Add Task"}
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* HR Subtab 2: Option Equity Calculator Formula */}
                          {hrActiveTab === "equity" && (
                            <div className="space-y-4">
                              <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                                {language === "zh"
                                  ? "伙伴期权估值财务预测。根据股票数量, 目标估值/每股股价与行权期限实时拟合计算期权的总潜在现值："
                                  : "Interactive partner valuation formulas simulator. Calculate total stock allocation value by tuning stock parameters below:"}
                              </p>

                              <div className="bg-gray-50 p-4 border border-gray-200 rounded-md space-y-4">
                                <div className="space-y-2.5">
                                  {/* Shares Slider */}
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-sans">
                                      <span className="text-gray-600">{language === "zh" ? "被分配的期权股本总数" : "Vested Option Shares"}</span>
                                      <span className="font-bold text-indigo-600">{hrOptionsCount.toLocaleString()} 股 (Shares)</span>
                                    </div>
                                    <input 
                                      type="range"
                                      min="1000"
                                      max="50000"
                                      step="1000"
                                      value={hrOptionsCount}
                                      onChange={(e) => setHrOptionsCount(Number(e.target.value))}
                                      className="w-full h-1 bg-gray-200 rounded appearance-none cursor-pointer accent-indigo-500"
                                    />
                                  </div>

                                  {/* Price Slider */}
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-sans">
                                      <span className="text-gray-600">{language === "zh" ? "设想成长基准后的每股期权价格 ($)" : "Estimated Share Price ($)"}</span>
                                      <span className="font-bold text-indigo-600">${hrProjectedPrice} / 股 (per share)</span>
                                    </div>
                                    <input 
                                      type="range"
                                      min="5"
                                      max="200"
                                      step="5"
                                      value={hrProjectedPrice}
                                      onChange={(e) => setHrProjectedPrice(Number(e.target.value))}
                                      className="w-full h-1 bg-gray-200 rounded appearance-none cursor-pointer accent-indigo-505"
                                    />
                                  </div>

                                  {/* Vesting Years */}
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-sans">
                                      <span className="text-gray-600">{language === "zh" ? "期权限制分期行权期限" : "Vesting Schedule Duration"}</span>
                                      <span className="font-bold text-indigo-600">{hrVestingYears} {language === "zh" ? "年" : "Years"}</span>
                                    </div>
                                    <input 
                                      type="range"
                                      min="1"
                                      max="5"
                                      step="1"
                                      value={hrVestingYears}
                                      onChange={(e) => setHrVestingYears(Number(e.target.value))}
                                      className="w-full h-1 bg-gray-200 rounded appearance-none cursor-pointer accent-indigo-505"
                                    />
                                  </div>
                                </div>

                                {/* Outputs */}
                                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dashed border-gray-200">
                                  <div className="p-2.5 bg-indigo-50/50 rounded-md border border-indigo-100 text-center col-span-1">
                                    <div className="text-[8px] font-sans text-gray-400 uppercase leading-none pb-1">{language === "zh" ? "期权终生总估值" : "Total Project Value"}</div>
                                    <div className="text-xs font-sans font-bold text-indigo-700">${(hrOptionsCount * hrProjectedPrice).toLocaleString()}</div>
                                  </div>
                                  <div className="p-2.5 bg-indigo-50/50 rounded-md border border-indigo-100 text-center col-span-1">
                                    <div className="text-[8px] font-sans text-gray-400 uppercase leading-none pb-1">{language === "zh" ? "扣除年限平均解禁" : "Vested per single year"}</div>
                                    <div className="text-xs font-sans font-bold text-black">${(hrOptionsCount * hrProjectedPrice / hrVestingYears).toLocaleString()}</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* HR Subtab 3: Employee directories selection */}
                          {hrActiveTab === "team" && (
                            <div className="space-y-4">
                              <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                                {language === "zh"
                                  ? "合伙机构底层记录的核心合伙人目录。点击下方的伙伴名卡，即可呼出查看该员工在其专属说明里的组织分工与期权归属配置："
                                  : "Corporate directory logs. Select core team advisors to query details:"}
                              </p>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                {hrPartners.map(partner => (
                                  <button 
                                    key={partner.id}
                                    onClick={() => { 
                                      setHrSelectedPartner(partner.id); 
                                      setDemoLog(language === "zh" 
                                        ? `查看了 ${partner.name} 的个人架构分工情况。` 
                                        : `Inspected profiles and roles for ${partner.name}.`); 
                                    }}
                                    className={`p-2 rounded text-center border font-sans font-bold text-[9px] cursor-pointer transition-all ${
                                      hrSelectedPartner === partner.id 
                                        ? "bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm" 
                                        : "bg-white text-gray-700 border-gray-200 hover:border-indigo-400"
                                    }`}
                                  >
                                    <div className="truncate">{partner.name}</div>
                                  </button>
                                ))}
                                
                                <button
                                  type="button"
                                  onClick={() => setShowAddPartnerForm(!showAddPartnerForm)}
                                  className="p-2 rounded border border-dashed border-gray-300 text-gray-400 hover:text-indigo-600 hover:border-indigo-400 text-center font-sans text-[9px] font-bold cursor-pointer transition-colors"
                                >
                                  {language === "zh" ? "+ 增选合伙伙伴" : "+ Add Partner"}
                                </button>
                              </div>

                              {/* Form to add a new partner card */}
                              {showAddPartnerForm && (
                                <div className="bg-indigo-50/20 border border-indigo-150 p-3 rounded-lg space-y-2 select-none">
                                  <div className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest leading-none mb-1">
                                    {language === "zh" ? "登记入册全新合伙代表" : "Register a New Partner Card"}
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <input 
                                      type="text"
                                      value={newPartnerName}
                                      onChange={(e) => setNewPartnerName(e.target.value)}
                                      placeholder="代表全名 / Full Name"
                                      className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-indigo-400 outline-none font-sans"
                                    />
                                    <input 
                                      type="text"
                                      value={newPartnerTitleZh}
                                      onChange={(e) => setNewPartnerTitleZh(e.target.value)}
                                      placeholder="中文职位 (如 💼 资深运营代表)"
                                      className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-indigo-400 outline-none font-sans"
                                    />
                                    <input 
                                      type="text"
                                      value={newPartnerTitleEn}
                                      onChange={(e) => setNewPartnerTitleEn(e.target.value)}
                                      placeholder="English Title (e.g. 💻 Growth Lead)"
                                      className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-indigo-400 outline-none font-sans"
                                    />
                                    <input 
                                      type="text"
                                      value={newPartnerDescZh}
                                      onChange={(e) => setNewPartnerDescZh(e.target.value)}
                                      placeholder="分管工作与组织贡献中文说明..."
                                      className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-indigo-400 outline-none font-sans"
                                    />
                                  </div>
                                  <input 
                                    type="text"
                                    value={newPartnerDescEn}
                                    onChange={(e) => setNewPartnerDescEn(e.target.value)}
                                    placeholder="English text details describing partner contributions and organizational alignment rules..."
                                    className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-indigo-400 outline-none font-sans"
                                  />
                                  <div className="flex justify-end gap-1.5 pt-1 text-[9px] font-sans">
                                    <button 
                                      type="button"
                                      onClick={() => {
                                        setShowAddPartnerForm(false);
                                        setNewPartnerName("");
                                        setNewPartnerTitleZh("");
                                        setNewPartnerTitleEn("");
                                        setNewPartnerDescZh("");
                                        setNewPartnerDescEn("");
                                      }}
                                      className="px-2.5 py-1 text-gray-400 hover:text-black border border-gray-200 rounded cursor-pointer"
                                    >
                                      {language === "zh" ? "取消" : "Cancel"}
                                    </button>
                                    <button 
                                      type="button"
                                      onClick={() => {
                                        if (!newPartnerName.trim() || !newPartnerTitleZh.trim() || !newPartnerDescZh.trim()) return;
                                        const pid = "P_" + Date.now().toString().slice(-4);
                                        setHrPartners([
                                          ...hrPartners,
                                          {
                                            id: pid,
                                            name: newPartnerName.trim(),
                                            titleZh: newPartnerTitleZh.trim(),
                                            titleEn: newPartnerTitleEn.trim() || newPartnerTitleZh.trim(),
                                            descZh: newPartnerDescZh.trim(),
                                            descEn: newPartnerDescEn.trim() || newPartnerDescZh.trim()
                                          }
                                        ]);
                                        setHrSelectedPartner(pid);
                                        setShowAddPartnerForm(false);
                                        setNewPartnerName("");
                                        setNewPartnerTitleZh("");
                                        setNewPartnerTitleEn("");
                                        setNewPartnerDescZh("");
                                        setNewPartnerDescEn("");
                                        setDemoLog(language === "zh" 
                                          ? "成功添加新合伙人，并已入库至合伙机构底层手册中！" 
                                          : "Successfully listed new advisor profile into the team roster database.");
                                      }}
                                      className="px-2.5 py-1 bg-indigo-600 text-white hover:bg-indigo-700 font-bold rounded cursor-pointer"
                                    >
                                      {language === "zh" ? "确认添加" : "Confirm Advisor"}
                                    </button>
                                  </div>
                                </div>
                              )}

                              {/* Highlight select result details */}
                              <div className="bg-white p-3 border border-gray-200 rounded-md text-[10px] leading-relaxed font-sans text-gray-600">
                                {(() => {
                                  const selectPartnerInfo = hrPartners.find(p => p.id === hrSelectedPartner);
                                  if (!selectPartnerInfo) {
                                    return (
                                      <p className="text-gray-400 italic">
                                        {language === "zh" ? "请选择左上方的合伙成员名卡以查看手册对齐指标。" : "Please select an advisor card above to inspect dynamic roster constraints."}
                                      </p>
                                    );
                                  }
                                  return (
                                    <div>
                                      <span className="font-bold text-black uppercase tracking-wide block mb-1">
                                        {language === "zh" ? selectPartnerInfo.titleZh : selectPartnerInfo.titleEn}
                                      </span>
                                      {language === "zh" ? selectPartnerInfo.descZh : selectPartnerInfo.descEn}
                                    </div>
                                  );
                                })()}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Sub-template Rendering 2: Interactive Kanban Board */}
                  {activeTemplate === "kanban" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-sans font-bold text-xs text-black">
                            {language === "zh" ? "应用场景二 • 敏捷研发任务看板部件" : "PRESET WORKSPACE B • AGILE DEVELOPMENT KANBAN WIDGET"}
                          </h5>
                          <p className="text-[10px] text-[#B5B5B5] font-sans uppercase">
                            {language === "zh" ? "可在下方自由移动或新增任务卡片" : "Move task block cards crosscolumns below"}
                          </p>
                        </div>
                      </div>

                      {/* Columns container */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        
                        {/* Column 1: Backlog */}
                        <div className="bg-[#FAF9F9] border border-gray-200/60 p-3 rounded-lg flex flex-col justify-between min-h-[220px]">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between border-b border-gray-200/50 pb-1.5 mb-2">
                              <span className="text-[10px] font-sans font-bold text-gray-500 uppercase flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                                {language === "zh" ? "待规划 Tasks" : "Backlog"}
                              </span>
                              <span className="bg-gray-200/60 text-gray-600 font-sans text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                                {kanbanItems.filter(item => item.column === "backlog").length}
                              </span>
                            </div>

                            <div className="space-y-2">
                              {kanbanItems.filter(item => item.column === "backlog").map(item => (
                                <div key={item.id} className="bg-white border border-gray-200 p-2.5 rounded-md shadow-sm space-y-1.5 hover:border-[#FF6B52] transition-colors group relative">
                                  <div className="font-sans font-bold text-[11px] text-black pr-4">{item.title}</div>
                                  <p className="text-[9px] text-gray-500 font-sans leading-normal">{item.desc}</p>
                                  <div className="flex items-center justify-between pt-1">
                                    <span className="font-sans text-[7px] text-gray-300">#{item.id.slice(-4)}</span>
                                    <button 
                                      onClick={() => moveKanbanItem(item.id)}
                                      className="text-[8px] font-sans text-[#FF6B52] border border-[#FF6B52]/20 hover:bg-[#FF6B52]/5 px-1.5 py-0.5 rounded cursor-pointer transition-all"
                                    >
                                      Move ➡
                                    </button>
                                  </div>
                                  {activeTab === "manual" && (
                                    <button 
                                      onClick={() => deleteKanbanItem(item.id)}
                                      className="absolute right-1 top-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                                    >
                                      <Trash2 className="w-2.5 h-2.5" />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Quick Add Form in manual model only */}
                          {activeTab === "manual" && (
                            <form onSubmit={handleAddKanbanCard} className="mt-3.5 pt-2 border-t border-gray-200/50 flex gap-1">
                              <input 
                                type="text"
                                aria-label="Kanban task title"
                                value={newKanbanName}
                                onChange={(e) => setNewKanbanName(e.target.value)}
                                placeholder={language === "zh" ? "添加卡片..." : "Add card text..."}
                                className="text-[10px] font-sans border border-gray-200 rounded px-1.5 py-1 outline-none flex-grow bg-white"
                              />
                              <button 
                                type="submit" 
                                disabled={!newKanbanName.trim()}
                                className="bg-[#FF6B52] text-white px-2 py-1 rounded text-[10px] font-sans disabled:opacity-40"
                              >
                                +
                              </button>
                            </form>
                          )}
                        </div>

                        {/* Column 2: In Progress */}
                        <div className="bg-[#FAF9F9] border border-gray-200/60 p-3 rounded-lg min-h-[220px]">
                          <div className="flex items-center justify-between border-b border-gray-200/50 pb-1.5 mb-2">
                            <span className="text-[10px] font-sans font-bold text-gray-500 uppercase flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B52]"></span>
                              {language === "zh" ? "进行中 Active" : "In Progress"}
                            </span>
                            <span className="bg-[#FF6B52]/10 text-[#FF6B52] font-sans text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                              {kanbanItems.filter(item => item.column === "progress").length}
                            </span>
                          </div>

                          <div className="space-y-2">
                            {kanbanItems.filter(item => item.column === "progress").map(item => (
                              <div key={item.id} className="bg-white border border-gray-200 p-2.5 rounded-md shadow-sm space-y-1.5 hover:border-[#FF6B52] transition-colors group relative">
                                <div className="font-sans font-bold text-[11px] text-black pr-4">{item.title}</div>
                                <p className="text-[9px] text-gray-500 font-sans leading-normal">{item.desc}</p>
                                <div className="flex items-center justify-between pt-1">
                                  <span className="font-sans text-[7px] text-gray-300">#{item.id.slice(-4)}</span>
                                  <button 
                                    onClick={() => moveKanbanItem(item.id)}
                                    className="text-[8px] font-sans text-gray-600 border border-gray-200 hover:bg-gray-50 px-1.5 py-0.5 rounded cursor-pointer transition-all"
                                  >
                                    Done ➡
                                  </button>
                                </div>
                                {activeTab === "manual" && (
                                  <button 
                                    onClick={() => deleteKanbanItem(item.id)}
                                    className="absolute right-1 top-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                                  >
                                    <Trash2 className="w-2.5 h-2.5" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Column 3: Done */}
                        <div className="bg-[#FAF9F9] border border-gray-200/60 p-3 rounded-lg min-h-[220px]">
                          <div className="flex items-center justify-between border-b border-gray-200/50 pb-1.5 mb-2">
                            <span className="text-[10px] font-sans font-bold text-gray-500 uppercase flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                              {language === "zh" ? "已归档 Completed" : "Completed"}
                            </span>
                            <span className="bg-green-100 text-green-700 font-sans text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                              {kanbanItems.filter(item => item.column === "done").length}
                            </span>
                          </div>

                          <div className="space-y-2">
                            {kanbanItems.filter(item => item.column === "done").map(item => (
                              <div key={item.id} className="bg-white border border-gray-200 p-2.5 rounded-md shadow-sm space-y-1.5 hover:border-green-500 transition-colors group relative opacity-85">
                                <div className="font-sans font-bold text-[11px] text-gray-400 line-through pr-4">{item.title}</div>
                                <p className="text-[9px] text-gray-400 font-sans line-through leading-normal">{item.desc}</p>
                                <div className="flex items-center justify-between pt-1">
                                  <span className="font-sans text-[7px] text-gray-300">#{item.id.slice(-4)}</span>
                                  <button 
                                    onClick={() => moveKanbanItem(item.id)}
                                    className="text-[8px] font-sans text-gray-400 border border-gray-200 hover:bg-gray-50 px-1.5 py-0.5 rounded cursor-pointer transition-all"
                                  >
                                    Revive ↺
                                  </button>
                                </div>
                                {activeTab === "manual" && (
                                  <button 
                                    onClick={() => deleteKanbanItem(item.id)}
                                    className="absolute right-1 top-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                                  >
                                    <Trash2 className="w-2.5 h-2.5" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* Sub-template Rendering 3: Financial ledger Analyst */}
                  {activeTemplate === "ledger" && (
                    <div className="border border-gray-200 rounded-lg p-5 bg-white space-y-4">
                      <div>
                        <h5 className="font-sans font-bold text-xs text-black">
                          {language === "zh" ? "应用场景三 • 多维财务账务记账与联动分析 (Progress Metrics)" : "PRESET WORKSPACE C • RELATIONAL EXPENSE ANALYST MATRIX"}
                        </h5>
                        <p className="text-[10px] text-[#B5B5B5] font-sans uppercase">
                          {language === "zh" ? "点击 +$500 实时更新对应款项进度条及总体预算模型" : "Click +$500 button to update progress bars dynamically"}
                        </p>
                      </div>

                      {/* Expense progress rows */}
                      <div className="space-y-3 font-sans text-xs">
                        {ledgerItems.map((item) => {
                          const percent = Math.min(100, Math.round((item.spent / item.limit) * 100));
                          return (
                            <div key={item.id} className="space-y-1 hover:bg-gray-50/50 p-2 rounded transition-colors">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-gray-800">{item.category}</span>
                                <div className="flex items-center gap-3">
                                  <span className="font-sans text-gray-500">
                                    ${item.spent.toLocaleString()} / <strong>${item.limit.toLocaleString()}</strong> ({percent}%)
                                  </span>
                                  <button
                                    onClick={() => chargeLedgerItem(item.id)}
                                    className="px-2 py-0.5 font-sans text-[9px] font-bold border border-gray-300 rounded cursor-pointer hover:border-black transition-colors"
                                  >
                                    +$500
                                  </button>
                                </div>
                              </div>
                              
                              {/* Linear background tracker bar */}
                              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all duration-300 ${percent > 85 ? "bg-red-500" : percent > 50 ? "bg-[#FF6B52]" : "bg-green-500"}`}
                                  style={{ width: `${percent}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}

                        {/* Add Budget Category Dynamic Form in Ledger */}
                        {!showAddLedgerForm ? (
                          <button
                            type="button"
                            onClick={() => setShowAddLedgerForm(true)}
                            className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-gray-300 hover:border-black rounded text-[10px] text-gray-400 hover:text-black transition-colors cursor-pointer font-sans"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{language === "zh" ? "+ 增加入账预算项目" : "+ Add Ledger Cost Category"}</span>
                          </button>
                        ) : (
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 space-y-2.5 animate-fadeIn select-none">
                            <div className="text-[9px] font-bold text-gray-500 uppercase tracking-wider leading-none">
                              {language === "zh" ? "配置新型理账核算科目" : "Specify New Financial Allocation Category"}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input 
                                type="text"
                                value={newLedgeCategory}
                                onChange={(e) => setNewLedgeCategory(e.target.value)}
                                placeholder={language === "zh" ? "项目科目类别名称 (如 宣发引流费用)..." : "Category name (e.g. Server hosting)..."}
                                className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-black outline-none font-sans"
                              />
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] text-gray-400 font-sans">Limit:</span>
                                <input 
                                  type="number"
                                  value={newLedgeLimit === 0 ? "" : newLedgeLimit}
                                  onChange={(e) => setNewLedgeLimit(Number(e.target.value))}
                                  className="w-full text-xs p-1.5 bg-white border border-gray-200 rounded focus:border-black outline-none font-sans"
                                  placeholder="5000"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end gap-1.5 text-[9px] font-sans">
                              <button 
                                type="button"
                                onClick={() => {
                                  setShowAddLedgerForm(false);
                                  setNewLedgeCategory("");
                                  setNewLedgeLimit(3000);
                                }}
                                className="px-2.5 py-1 text-gray-400 hover:text-black border border-gray-150 rounded cursor-pointer"
                              >
                                {language === "zh" ? "取消" : "Cancel"}
                              </button>
                              <button 
                                type="button"
                                onClick={() => {
                                  if (!newLedgeCategory.trim() || !newLedgeLimit || newLedgeLimit <= 0) return;
                                  setLedgerItems([
                                    ...ledgerItems,
                                    {
                                      id: "l" + (ledgerItems.length + 1),
                                      category: newLedgeCategory.trim(),
                                      spent: 0,
                                      limit: newLedgeLimit
                                    }
                                  ]);
                                  setShowAddLedgerForm(false);
                                  setNewLedgeCategory("");
                                  setNewLedgeLimit(3000);
                                  setDemoLog(language === "zh" 
                                    ? "多维账务科目及自动求和关系联动体系建立成功！" 
                                    : "Relation budget node successfully nested into ledger balance matrices.");
                                }}
                                className="px-2.5 py-1 bg-black text-white hover:bg-gray-800 font-bold rounded cursor-pointer"
                              >
                                {language === "zh" ? "登记出纳科" : "Add Entry"}
                              </button>
                            </div>
                          </div>
                        )}

                      </div>

                      {/* Cumulative analytics stats card */}
                      <div className="bg-gray-50 border border-gray-200/70 p-3 rounded flex justify-between items-center font-sans text-[10px]">
                        <span>ACCOUNT BALANCE ANALYTICS (FORMULA CORE)</span>
                        <span className="text-black font-bold">
                          Total Budget Spent: ${ledgerItems.reduce((a, b) => a + b.spent, 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* Shared workspace status footer bar */}
              <div className="mt-8 border-t border-gray-100 pt-3.5 font-sans text-[9px] text-[#B5B5B5] flex items-center justify-between select-none">
                <span>{t.autoSaved}</span>
                <span className="text-[#FF6B52] font-semibold flex items-center gap-1">
                  <span>{t.reactCanvas}</span>
                  <ArrowRight className="w-2.5 h-2.5 text-[#FF6B52]" />
                  <span className="text-black capitalize font-bold">{currentFile === "doc" ? "WIKI" : currentFile === "db" ? "DB" : currentFile === "flow" ? "FLOW" : "TEMPSTORE"} view</span>
                </span>
              </div>

            </div>
          </div>

          {/* Bottom Interactive Terminal Status bar */}
          <div className="bg-gray-50 border-t border-[#EEEEEE] px-4 py-2.5 text-[10px] font-sans text-[#555555] flex items-center justify-between gap-4 select-none">
            <span className="flex items-center gap-1.5 flex-1 min-w-0">
              <Terminal className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="shrink-0 font-bold text-gray-600">{t.statusLogLabel}</span>
              <strong className="text-black truncate">{demoLog || "Idle."}</strong>
            </span>
            <span className="text-gray-400 tracking-wider shrink-0 font-bold uppercase">{t.preSeedCoreSandbox}</span>
          </div>

        </div>

        {/* Captions */}
        <p id="demo-caption" className="font-serif italic text-xs md:text-sm text-center text-gray-500 max-w-3xl mx-auto mt-4 leading-relaxed select-none">
          {t.demoCaption}
        </p>

      </div>
    </section>
  );
}
