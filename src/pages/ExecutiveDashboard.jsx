import React, { useState } from "react";
import antrumLogoIcon from "../assets/antrum-logo-icon.jpeg";
import founderPhoto from "../assets/founder-photo.jpeg";
import {
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import {
  Zap, LayoutDashboard, FolderKanban, UploadCloud, Activity, Boxes, ScanEye,
  Briefcase, SlidersHorizontal, GitCompareArrows, Wallet, ShieldCheck, BookMarked,
  ClipboardCheck, FileCheck2, Sparkles, CheckCircle2, GitBranch, FileBarChart,
  BookOpen, LayoutTemplate, Database, Plug2, Users, Settings, ScrollText,
  Search, Bell, CircleHelp, Sun, Plus, ChevronDown, ArrowRight, Star,
  TrendingUp, AlertTriangle, PlayCircle, FileText, Lightbulb, Compass,
  BatteryCharging, SunMedium, Plug, Building2, Box, PanelsTopLeft,
} from "lucide-react";

/* ---------------------------------- nav ------------------------------------ */

const navGroups = [
  {
    title: "Engineering",
    items: [
      { icon: Briefcase, label: "Project Workspace" },
      { icon: UploadCloud, label: "Data Import" },
      { icon: Activity, label: "Engineering Analysis" },
      { icon: Boxes, label: "System Architecture" },
      { icon: ScanEye, label: "Digital Twin" },
    ],
  },
  {
    title: "Commercial",
    items: [
      { icon: TrendingUp, label: "Commercial Intelligence" },
      { icon: SlidersHorizontal, label: "Tariff Optimisation" },
      { icon: GitCompareArrows, label: "Scenario Comparison" },
      { icon: Wallet, label: "CAPEX & Financials" },
    ],
  },
  {
    title: "Compliance",
    items: [
      { icon: ShieldCheck, label: "Compliance Intelligence" },
      { icon: BookMarked, label: "Standards Library" },
      { icon: ClipboardCheck, label: "Regulatory Assessment" },
      { icon: FileCheck2, label: "Submission Readiness" },
    ],
  },
  {
    title: "Decision & Delivery",
    items: [
      { icon: Sparkles, label: "AI Decision Support", badge: "AI" },
      { icon: CheckCircle2, label: "Engineering Validation" },
      { icon: GitBranch, label: "Decision Traceability" },
      { icon: FileBarChart, label: "Report Generator" },
    ],
  },
  {
    title: "Platform",
    items: [
      { icon: BookOpen, label: "Knowledge Base" },
      { icon: LayoutTemplate, label: "Templates" },
      { icon: Database, label: "Data Library" },
      { icon: Plug2, label: "Integrations" },
    ],
  },
  {
    title: "Admin",
    items: [
      { icon: Users, label: "Users & Teams" },
      { icon: Settings, label: "Settings" },
      { icon: ScrollText, label: "Audit Log" },
    ],
  },
];

/* --------------------------------- data ------------------------------------ */

const readinessKpis = [
  { label: "Engineering Readiness", value: 93, display: "93%", sub: "Technical feasibility", link: "View analysis", color: "#3B82F6", track: "#DBEAFE" },
  { label: "Commercial Value", value: 82, display: "£184K", unit: "/yr", sub: "Estimated annual savings", link: "View financials", color: "#10B981", track: "#D1FAE5" },
  { label: "Compliance Readiness", value: 98, display: "98%", sub: "Regulatory & standards", link: "View compliance", color: "#8B5CF6", track: "#EDE9FE" },
  { label: "Decision Confidence", value: 91, display: "91%", sub: "AI-validated recommendation", link: "View decision", color: "#F59E0B", track: "#FEF3C7" },
];

const portfolioMix = [
  { name: "BESS Projects", value: 5, pct: 41.7, color: "#3B82F6" },
  { name: "PV + BESS", value: 3, pct: 25.0, color: "#14B8A6" },
  { name: "PV Projects", value: 2, pct: 16.7, color: "#8B5CF6" },
  { name: "EV Charging", value: 1, pct: 8.3, color: "#F59E0B" },
  { name: "Energy Audits", value: 1, pct: 8.3, color: "#10B981" },
];

const trend = [
  { m: "Feb", kwh: 60000, gbp: 8000 },
  { m: "Mar", kwh: 95000, gbp: 15000 },
  { m: "Apr", kwh: 130000, gbp: 24000 },
  { m: "May", kwh: 170000, gbp: 40000 },
  { m: "Jun", kwh: 260000, gbp: 90000 },
  { m: "Jul", kwh: 340000, gbp: 130000 },
  { m: "Aug", kwh: 470000, gbp: 165000 },
  { m: "Sep", kwh: 590000, gbp: 175000 },
  { m: "Oct", kwh: 700000, gbp: 185000 },
  { m: "Nov", kwh: 842000, gbp: 200000 },
];

const optimalConfig = [
  ["PV Capacity", "435 kWp"],
  ["Battery Size", "1.8 MW / 3.6 MWh"],
  ["PCS / Inverter", "Sungrow SC1800UD-MV"],
  ["Transformer", "1.25 MVA 11/0.4kV"],
  ["Round Trip Eff.", "89%"],
  ["Lifetime", "15 years"],
];

const keyBenefits = [
  ["Energy Cost Savings", "£184,250"],
  ["Peak Demand Reduction", "28%"],
  ["CO\u2082 Reduction", "1,256 tCO\u2082e"],
  ["Self-Consumption", "72%"],
  ["Payback Period", "4.1 Years"],
];

const scenarios = [
  { name: "Base Case (No BESS)", pv: 435, bess: "\u2014", npv: "£0", irr: "\u2014", payback: "\u2014", score: null, rec: false },
  { name: "Scenario A", pv: 435, bess: "1.0 / 2.0", npv: "£256K", irr: "14.2%", payback: "5.6", score: 72, rec: false },
  { name: "Scenario B", pv: 435, bess: "1.8 / 3.6", npv: "£412K", irr: "19.8%", payback: "4.1", score: 91, rec: true },
  { name: "Scenario C", pv: 435, bess: "2.5 / 5.0", npv: "£428K", irr: "18.7%", payback: "4.6", score: 86, rec: false },
];

const compliance = [
  { name: "G99 / G100 Compliance", pct: 100 },
  { name: "BS 7671 (Electrical)", pct: 100 },
  { name: "IEC 62933 (Battery Safety)", pct: 100 },
  { name: "ENA Engineering Rec. G99", pct: 96 },
  { name: "Fire Safety (BS EN 62619)", pct: 100 },
  { name: "DNO Specific Requirements", pct: 95 },
  { name: "Planning & Permits", pct: 100 },
];

const traceability = [
  { step: "Data imported & validated", time: "22 Apr 2026, 09:15" },
  { step: "Engineering analysis completed", time: "22 Apr 2026, 11:42" },
  { step: "Commercial analysis completed", time: "22 Apr 2026, 13:05" },
  { step: "Compliance assessment completed", time: "22 Apr 2026, 14:20" },
  { step: "AI recommendation generated", time: "22 Apr 2026, 14:35" },
  { step: "Decision reviewed & approved", time: "22 Apr 2026, 15:02" },
];

const architecture = [
  { icon: Zap, label: "Grid", sub: "11kV" },
  { icon: Box, label: "Transformer", sub: "1.25 MVA" },
  { icon: PanelsTopLeft, label: "Main LV Board", sub: "400V" },
  { icon: BatteryCharging, label: "BESS", sub: "1.8MW / 3.6MWh" },
  { icon: SunMedium, label: "PV Array", sub: "435 kWp" },
  { icon: Plug, label: "EV Chargers", sub: "7 x 22kW" },
  { icon: Building2, label: "Building Loads", sub: "1.2MW" },
];

const kpiStrip = [
  { label: "Total Energy Analysed", value: "28.4 GWh", change: "+18% vs last year" },
  { label: "Peak Demand Analysed", value: "18.7 MW", change: "+12% vs last year" },
  { label: "Avg Load Factor", value: "42.6%", change: "+5% vs last year" },
  { label: "BESS Capacity Designed", value: "11.25 MWh", change: "Across all projects" },
  { label: "PV Capacity Designed", value: "4.32 MWp", change: "Across all projects" },
  { label: "Reports Generated", value: "23", change: "+21% vs last year" },
];

const alerts = [
  { color: "bg-rose-500", text: "WMC Cardiff: DNO approval documents pending upload" },
  { color: "bg-amber-500", text: "Fife College: Tariff update recommended" },
];

const recentActivity = [
  { icon: Sparkles, color: "bg-blue-500", title: "Analysis completed", sub: "WMC Cardiff BESS + PV", time: "2h ago" },
  { icon: GitCompareArrows, color: "bg-emerald-500", title: "Scenario compared", sub: "WMC Cardiff BESS + PV", time: "5h ago" },
  { icon: FileBarChart, color: "bg-rose-500", title: "Report generated", sub: "Voco Reading Hotel", time: "1d ago" },
  { icon: ShieldCheck, color: "bg-violet-500", title: "Compliance updated", sub: "ECAM EV Charging Hub", time: "2d ago" },
  { icon: Database, color: "bg-cyan-500", title: "Data imported", sub: "Fife College BESS", time: "3d ago" },
];

const quickActions = [
  { icon: UploadCloud, label: "Import Data" },
  { icon: PlayCircle, label: "Run Analysis" },
  { icon: GitCompareArrows, label: "Compare Scenarios" },
  { icon: FileText, label: "Generate Report" },
];

/* --------------------------------- pieces ----------------------------------- */

function NavGroup({ title, items, active, setActive, notify }) {
  return (
    <div className="mb-5">
      <p className="px-3 mb-1.5 text-[10px] font-semibold tracking-widest text-slate-500 uppercase">{title}</p>
      <div className="space-y-0.5">
        {items.map((item) => {
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => { setActive(item.label); notify(); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-colors group ${
                isActive ? "bg-blue-600/15 text-white ring-1 ring-blue-500/40" : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon size={15} className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-slate-200"} />
              <span className="flex-1 text-left truncate">{item.label}</span>
              {item.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gradient-to-r from-blue-500 to-cyan-400 text-white">{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RadialKpi({ label, value, display, unit, sub, link, color, track, notify }) {
  const r = 26, c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-4 flex items-center gap-4">
      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">
          {display}<span className="text-sm font-medium text-slate-400 ml-0.5">{unit}</span>
        </p>
        <p className="text-[11px] text-slate-400 mt-1">{sub}</p>
        <button onClick={notify} className="text-[11px] font-medium mt-1.5 flex items-center gap-1" style={{ color }}>
          {link} <ArrowRight size={10} />
        </button>
      </div>
      <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke={track} strokeWidth="6" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
    </div>
  );
}

function ScoreStars({ score }) {
  if (score === null) return <span className="text-slate-300 text-xs">\u2014</span>;
  const filled = Math.round(score / 20);
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={11} className={i < filled ? "text-amber-400" : "text-slate-200"} fill={i < filled ? "currentColor" : "none"} />
        ))}
      </div>
      <span className="text-[11px] text-slate-500 font-medium">{score}%</span>
    </div>
  );
}

function Toast({ show }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-2 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg">
        <AlertTriangle size={13} className="text-amber-400" />
        Module under development
      </div>
    </div>
  );
}

/* ---------------------------------- app ------------------------------------- */

export default function ExecutiveDashboard() {
  const [active, setActive] = useState("Executive Dashboard");
  const [toast, setToast] = useState(false);
  const notify = () => {
    setToast(true);
    clearTimeout(notify._t);
    notify._t = setTimeout(() => setToast(false), 2200);
  };

  return (
    <div className="w-full h-full min-h-[900px] bg-slate-50 flex text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-[240px] shrink-0 bg-[#0B1526] flex flex-col">
        <div className="px-5 py-5 flex items-center gap-3 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-white shrink-0 ring-1 ring-white/10">
            <img src={antrumLogoIcon} alt="Antrum Energy" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight tracking-tight">IESDP</p>
            <p className="text-[10px] text-slate-400 leading-tight">Intelligent Energy Systems<br />Design Platform</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="mb-5">
            <button
              onClick={() => setActive("Executive Dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium ${
                active === "Executive Dashboard" ? "bg-blue-600/15 text-white ring-1 ring-blue-500/40" : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <LayoutDashboard size={15} className="text-blue-400" />
              Executive Dashboard
            </button>
          </div>
          {navGroups.map((g) => (
            <NavGroup key={g.title} title={g.title} items={g.items} active={active} setActive={setActive} notify={notify} />
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-white/5 flex items-center gap-2">
          <div className="w-5 h-5 rounded overflow-hidden shrink-0">
            <img src={antrumLogoIcon} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-300 leading-tight">Antrum Energy</p>
            <p className="text-[9px] text-slate-500 leading-tight">Trilemma &middot; v2.0.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-[76px] shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">Welcome back, Lawal <span className="text-lg">👋</span></h1>
            <p className="text-xs text-slate-500 mt-0.5">Design smarter. Optimise deeper. Deliver impact.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 w-72">
              <Search size={14} className="text-slate-400" />
              <input placeholder="Search projects, analysis, reports..." className="bg-transparent text-xs outline-none placeholder:text-slate-400 w-full" />
            </div>
            <button onClick={notify} className="relative w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
              <Bell size={16} className="text-slate-500" />
              <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">3</span>
            </button>
            <button onClick={notify} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center"><CircleHelp size={16} className="text-slate-500" /></button>
            <button onClick={notify} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center"><Sun size={16} className="text-slate-500" /></button>
            <div className="w-px h-6 bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 ring-2 ring-slate-100">
                <img src={founderPhoto} alt="Lawal Abdulganiyu" className="w-full h-full object-cover object-top" />
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-semibold text-slate-800 leading-tight">Lawal Abdulganiyu</p>
                <p className="text-[10px] text-slate-400 leading-tight">Founder &amp; Engineer</p>
              </div>
            </div>
            <button onClick={notify} className="ml-1 flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 transition-colors text-white text-xs font-semibold px-3.5 py-2.5 rounded-lg">
              <Plus size={14} /> New Project <ChevronDown size={12} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Readiness KPIs + Alerts */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {readinessKpis.map((k) => <RadialKpi key={k.label} {...k} notify={notify} />)}
            </div>
            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                  Alerts & Actions
                  <span className="text-[9px] font-bold bg-rose-500 text-white rounded-full w-4 h-4 flex items-center justify-center">{alerts.length}</span>
                </h3>
              </div>
              <div className="space-y-2.5">
                {alerts.map((a, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${a.color}`} />
                    <p className="text-[11px] text-slate-600 leading-snug">{a.text}</p>
                  </div>
                ))}
              </div>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-3">View all alerts &rarr;</button>
            </div>
          </div>

          {/* Project overview / Recommended solution / Trend */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">Project Overview</h3>
                <button onClick={notify} className="text-[11px] text-slate-400 flex items-center gap-1">This Year <ChevronDown size={12} /></button>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div><p className="text-lg font-bold text-slate-900">12</p><p className="text-[10px] text-slate-400">Active Projects</p></div>
                <div><p className="text-lg font-bold text-slate-900">47</p><p className="text-[10px] text-slate-400">Analyses Run</p></div>
                <div><p className="text-lg font-bold text-slate-900">£3.72M</p><p className="text-[10px] text-slate-400">Total CAPEX</p></div>
                <div><p className="text-lg font-bold text-slate-900">2.45 GWh/yr</p><p className="text-[10px] text-slate-400">Energy Savings</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative w-[110px] h-[110px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={portfolioMix} dataKey="value" innerRadius={34} outerRadius={52} paddingAngle={2} stroke="none">
                        {portfolioMix.map((d, i) => <Cell key={i} fill={d.color} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-base font-bold text-slate-900">12</span>
                    <span className="text-[9px] text-slate-400">Projects</span>
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {portfolioMix.map((d) => (
                    <div key={d.name} className="flex items-center gap-1.5 text-[10px]">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: d.color }} />
                      <span className="text-slate-600 truncate">{d.name}</span>
                      <span className="ml-auto text-slate-400 font-medium shrink-0">{d.value} ({d.pct}%)</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-4">View all projects &rarr;</button>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-sm text-slate-900">Recommended Solution</h3>
                <span className="text-[10px] text-slate-400">(Top Project)</span>
              </div>
              <p className="text-[11px] text-blue-600 font-medium mb-3">WMC Cardiff BESS + PV</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-3">
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Optimal Config</p>
                  {optimalConfig.map(([k, v]) => (
                    <div key={k} className="flex justify-between text-[10.5px] py-0.5"><span className="text-slate-500">{k}</span><span className="text-slate-800 font-medium text-right ml-1">{v}</span></div>
                  ))}
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Key Benefits (Annual)</p>
                  {keyBenefits.map(([k, v]) => (
                    <div key={k} className="flex justify-between text-[10.5px] py-0.5"><span className="text-slate-500">{k}</span><span className="text-emerald-600 font-semibold text-right ml-1">{v}</span></div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={notify} className="flex-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2">View full analysis</button>
                <button onClick={notify} className="flex-1 text-[11px] font-semibold border border-slate-200 text-slate-600 rounded-lg py-2 flex items-center justify-center gap-1">
                  <Lightbulb size={12} /> Why this recommendation?
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">Savings & Performance Trend</h3>
                <button onClick={notify} className="text-[11px] text-slate-400 flex items-center gap-1">This Year <ChevronDown size={12} /></button>
              </div>
              <ResponsiveContainer width="100%" height={190}>
                <LineChart data={trend}>
                  <CartesianGrid vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="m" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #E2E8F0" }} />
                  <Line type="monotone" dataKey="kwh" name="Energy Savings (kWh)" stroke="#3B82F6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="gbp" name="Cost Savings (£)" stroke="#10B981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-1">View performance analytics &rarr;</button>
            </div>
          </div>

          {/* Scenario / Compliance / Traceability */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="xl:col-span-1 bg-white rounded-2xl ring-1 ring-slate-200/70 p-5 overflow-x-auto">
              <h3 className="font-semibold text-sm text-slate-900 mb-1">Scenario Comparison</h3>
              <p className="text-[10px] text-slate-400 mb-3">WMC Cardiff BESS + PV</p>
              <table className="w-full text-[10.5px] min-w-[420px]">
                <thead>
                  <tr className="text-slate-400 text-left">
                    <th className="font-medium pb-1.5">Scenario</th>
                    <th className="font-medium pb-1.5">PV/BESS</th>
                    <th className="font-medium pb-1.5">NPV</th>
                    <th className="font-medium pb-1.5">IRR</th>
                    <th className="font-medium pb-1.5">Payback</th>
                    <th className="font-medium pb-1.5">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {scenarios.map((s) => (
                    <tr key={s.name} className={`border-t border-slate-100 ${s.rec ? "bg-blue-50/60" : ""}`}>
                      <td className="py-2 pr-2 font-medium text-slate-800">
                        {s.name}{s.rec && <span className="ml-1 text-[8px] font-bold text-blue-600">RECOMMENDED</span>}
                      </td>
                      <td className="py-2 text-slate-500">{s.pv}/{s.bess}</td>
                      <td className="py-2 text-slate-700">{s.npv}</td>
                      <td className="py-2 text-slate-700">{s.irr}</td>
                      <td className="py-2 text-slate-700">{s.payback}</td>
                      <td className="py-2"><ScoreStars score={s.score} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-3">Compare all scenarios &rarr;</button>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <h3 className="font-semibold text-sm text-slate-900 mb-1">Compliance Summary</h3>
              <p className="text-[10px] text-slate-400 mb-3">WMC Cardiff</p>
              <div className="flex items-center gap-3">
                <div className="relative w-[86px] h-[86px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={[{ v: 98 }, { v: 2 }]} dataKey="v" innerRadius={30} outerRadius={42} startAngle={90} endAngle={-270} stroke="none">
                        <Cell fill="#8B5CF6" /><Cell fill="#EDE9FE" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-sm font-bold text-slate-900">98%</span>
                    <span className="text-[8px] text-slate-400">Compliant</span>
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  {compliance.map((c) => (
                    <div key={c.name} className="flex items-center gap-1.5 text-[10px]">
                      <CheckCircle2 size={10} className={c.pct === 100 ? "text-emerald-500" : "text-amber-500"} />
                      <span className="text-slate-600 truncate flex-1">{c.name}</span>
                      <span className="text-slate-400 font-medium shrink-0">{c.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-3">View compliance dashboard &rarr;</button>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <h3 className="font-semibold text-sm text-slate-900 mb-3">Decision Traceability</h3>
              <div className="space-y-2.5">
                {traceability.map((t, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                    <span className="text-[10.5px] text-slate-600 flex-1 truncate">{t.step}</span>
                    <span className="text-[9.5px] text-slate-400 shrink-0">{t.time}</span>
                  </div>
                ))}
              </div>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-3">View full audit trail &rarr;</button>
            </div>
          </div>

          {/* Architecture + Recent Activity + Quick Actions/Knowledge */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="xl:col-span-2 bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <h3 className="font-semibold text-sm text-slate-900 mb-1">System Architecture</h3>
              <p className="text-[10px] text-slate-400 mb-4">WMC Cardiff</p>
              <div className="flex items-center overflow-x-auto pb-2">
                {architecture.map((n, i) => (
                  <React.Fragment key={n.label}>
                    <div className="flex flex-col items-center shrink-0 w-[92px]">
                      <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                        <n.icon size={18} />
                      </div>
                      <p className="text-[10px] font-medium text-slate-700 mt-1.5 text-center">{n.label}</p>
                      <p className="text-[9px] text-slate-400 text-center">{n.sub}</p>
                    </div>
                    {i < architecture.length - 1 && <ArrowRight size={14} className="text-slate-300 shrink-0 mx-1" />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <h3 className="font-semibold text-sm text-slate-900 mb-3">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex gap-2.5">
                    <div className={`w-6 h-6 rounded-lg ${a.color} flex items-center justify-center shrink-0`}>
                      <a.icon size={11} className="text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-slate-800">{a.title}</p>
                      <p className="text-[10px] text-slate-400 truncate">{a.sub}</p>
                    </div>
                    <span className="text-[9px] text-slate-400 shrink-0">{a.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="xl:col-span-2 bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <h3 className="font-semibold text-sm text-slate-900 mb-4">Key Performance Indicators <span className="text-[10px] text-slate-400 font-normal">(This Year)</span></h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {kpiStrip.map((k) => (
                  <div key={k.label}>
                    <p className="text-[10px] text-slate-400">{k.label}</p>
                    <p className="text-base font-bold text-slate-900 mt-0.5">{k.value}</p>
                    <p className="text-[10px] text-emerald-600 mt-0.5">{k.change.startsWith("+") ? "↑ " : ""}{k.change}</p>
                  </div>
                ))}
              </div>
              <button onClick={notify} className="text-[11px] text-blue-600 font-medium mt-4">View digital twin &rarr;</button>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5 flex flex-col gap-4">
              <div>
                <h3 className="font-semibold text-sm text-slate-900 mb-3">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((a) => (
                    <button key={a.label} onClick={notify} className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-200 py-3 hover:bg-slate-50 transition-colors">
                      <a.icon size={16} className="text-blue-600" />
                      <span className="text-[10px] font-medium text-slate-600 text-center leading-tight">{a.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="text-[11px] font-semibold text-slate-700 mb-1.5">Knowledge Spotlight</p>
                <div className="flex gap-2 items-start">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                    <BookMarked size={14} />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-slate-800 leading-tight">New Guideline Added</p>
                    <p className="text-[10px] text-slate-400 leading-snug mt-0.5">ENA Engineering Recommendation G99 Issue 1 (Amendment 3) — key changes summary.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="shrink-0 border-t border-slate-200 bg-white px-6 py-3">
          <p className="text-[10.5px] text-black font-medium text-center leading-relaxed">
            © 2026 Antrum Energy Trilemma Ltd. All rights reserved. The IESDP and its underlying methodologies, software and engineering workflows are proprietary.
          </p>
        </footer>
      </div>

      <Toast show={toast} />
    </div>
  );
}
