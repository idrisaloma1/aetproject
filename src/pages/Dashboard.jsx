import React, { useState } from "react";
import antrumLogoIcon from "../assets/antrum-logo-icon.jpeg";
import founderPhoto from "../assets/founder-photo.jpeg";
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
} from "recharts";
import {
  Zap, LayoutDashboard, FolderKanban, UploadCloud, Workflow, Sparkles,
  CheckCircle2, SlidersHorizontal, FileBarChart, BookOpen, LayoutTemplate,
  Database, Plug2, Users, Settings, ScrollText, Search, Bell, CircleHelp,
  Sun, Moon, Plus, ChevronDown, MoreVertical, TrendingUp, Leaf, CloudDrizzle,
  Wallet, Star, Gauge, PanelsTopLeft, FileCheck2,
} from "lucide-react";

/* ---------------------------------- data ---------------------------------- */

const nav = {
  workflow: [
    { icon: FolderKanban, label: "Projects", badge: null },
    { icon: UploadCloud, label: "Data Import", badge: null },
    { icon: Workflow, label: "Engineering Workflow", badge: null },
    { icon: Sparkles, label: "AI Analysis", badge: "AI" },
    { icon: CheckCircle2, label: "Validation", badge: null },
    { icon: SlidersHorizontal, label: "Optimisation", badge: null },
    { icon: FileBarChart, label: "Report Generator", badge: null },
  ],
  platform: [
    { icon: BookOpen, label: "Knowledge Base" },
    { icon: LayoutTemplate, label: "Templates" },
    { icon: Database, label: "Data Library" },
    { icon: Plug2, label: "Integrations" },
  ],
  admin: [
    { icon: Users, label: "Users & Teams" },
    { icon: Settings, label: "Settings" },
    { icon: ScrollText, label: "Audit Log" },
  ],
};

const portfolioMix = [
  { name: "BESS Optimisation", value: 5, color: "#3B82F6" },
  { name: "PV + BESS Design", value: 3, color: "#14B8A6" },
  { name: "Grid Connection", value: 2, color: "#8B5CF6" },
  { name: "Energy Optimisation", value: 1, color: "#F59E0B" },
  { name: "Feasibility Study", value: 1, color: "#10B981" },
];

const savingsByProject = [
  { name: "Fife College", kwh: 842000 },
  { name: "WMC Cardiff", kwh: 612000 },
  { name: "Voco Reading", kwh: 486000 },
  { name: "ECAM", kwh: 312000 },
  { name: "Thatchers", kwh: 208000 },
];

const savingsBreakdown = [
  { name: "Energy Arbitrage", value: 53.9, color: "#3B82F6" },
  { name: "Peak Shaving", value: 27.8, color: "#14B8A6" },
  { name: "PV Self-Consumption", value: 12.7, color: "#8B5CF6" },
  { name: "Others", value: 5.6, color: "#F59E0B" },
];

const projects = [
  { name: "Fife College BESS", status: "In Progress", progress: 75, due: "12 Aug 2026" },
  { name: "WMC Cardiff BESS + PV", status: "In Progress", progress: 60, due: "20 Aug 2026" },
  { name: "Voco Reading Hotel", status: "Validation", progress: 90, due: "05 Aug 2026" },
  { name: "ECAM EV Charging Hub", status: "In Progress", progress: 40, due: "18 Aug 2026" },
  { name: "Thatchers Cider BESS", status: "Completed", progress: 100, due: "Completed" },
  { name: "Knight Frank Audit", status: "Planning", progress: 10, due: "30 Sep 2026" },
];

const statusStyle = {
  "In Progress": "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  Validation: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Planning: "bg-slate-100 text-slate-600 ring-1 ring-slate-200",
};

const progressColor = {
  "In Progress": "bg-blue-500",
  Validation: "bg-amber-500",
  Completed: "bg-emerald-500",
  Planning: "bg-slate-400",
};

const activity = [
  { icon: Sparkles, color: "bg-blue-500", title: "AI analysis completed", sub: "WMC Cardiff BESS + PV", time: "2h ago" },
  { icon: CheckCircle2, color: "bg-emerald-500", title: "Optimisation run completed", sub: "Fife College BESS", time: "5h ago" },
  { icon: FileBarChart, color: "bg-rose-500", title: "Report generated", sub: "Voco Reading Hotel", time: "1d ago" },
  { icon: Database, color: "bg-cyan-500", title: "Data imported", sub: "ECAM EV Charging Hub", time: "2d ago" },
  { icon: FolderKanban, color: "bg-violet-500", title: "Project created", sub: "Industrial BESS Feasibility", time: "3d ago" },
];

const kpis = [
  { icon: FolderKanban, iconBg: "bg-blue-50 text-blue-600", label: "Active Projects", value: "12", sub: "+2 this month", subColor: "text-emerald-600" },
  { icon: TrendingUp, iconBg: "bg-sky-50 text-sky-600", label: "Total Analyses", value: "47", sub: "+18 this month", subColor: "text-emerald-600" },
  { icon: Leaf, iconBg: "bg-emerald-50 text-emerald-600", label: "Energy Savings Identified", value: "2.45", unit: "GWh/yr", sub: "Across all projects", subColor: "text-slate-400" },
  { icon: CloudDrizzle, iconBg: "bg-cyan-50 text-cyan-600", label: "CO\u2082 Reduction", value: "1,256", unit: "t/yr", sub: "Estimated", subColor: "text-slate-400" },
];

const footerStats = [
  { icon: Gauge, label: "Total Load Analysed", value: "28.4 GWh", sub: "This Year" },
  { icon: TrendingUp, label: "Peak Demand Analysed", value: "18.7 MW", sub: "This Year" },
  { icon: PanelsTopLeft, label: "Average Load Factor", value: "42.6%", sub: "This Year" },
  { icon: Zap, label: "BESS Capacity Designed", value: "11.25 MWh", sub: "Across all projects" },
  { icon: Sun, label: "PV Capacity Designed", value: "4.32 MWp", sub: "Across all projects" },
  { icon: FileCheck2, label: "Reports Generated", value: "23", sub: "This Year" },
];

/* --------------------------------- helpers --------------------------------- */

function fmtK(n) {
  return n >= 1000 ? `${Math.round(n / 1000)}k` : n;
}

/* --------------------------------- pieces ---------------------------------- */

function NavGroup({ title, items, active, setActive, notify }) {
  return (
    <div className="mb-6">
      {title && (
        <p className="px-3 mb-2 text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
          {title}
        </p>
      )}
      <div className="space-y-0.5">
        {items.map((item) => {
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => { setActive(item.label); notify(); }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors group ${
                isActive
                  ? "bg-blue-600/15 text-white ring-1 ring-blue-500/40"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon
                size={16}
                className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-slate-200"}
              />
              <span className="flex-1 text-left truncate">{item.label}</span>
              {item.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function KpiCard({ icon: Icon, iconBg, label, value, unit, sub, subColor }) {
  return (
    <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-4 flex flex-col gap-3 hover:shadow-sm transition-shadow">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
        <Icon size={17} />
      </div>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-2xl font-semibold text-slate-900 tracking-tight">
          {value}
          {unit && <span className="text-sm font-medium text-slate-400 ml-1">{unit}</span>}
        </p>
      </div>
      <p className={`text-xs font-medium ${subColor}`}>{sub}</p>
    </div>
  );
}

function DonutLegend({ data, centerValue, centerLabel }) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative w-[140px] h-[140px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={44}
              outerRadius={66}
              paddingAngle={2}
              stroke="none"
            >
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-bold text-slate-900 leading-none">{centerValue}</span>
          <span className="text-[10px] text-slate-400 mt-1">{centerLabel}</span>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
            <span className="text-slate-600 truncate">{d.name}</span>
            <span className="ml-auto text-slate-400 font-medium shrink-0">
              {typeof d.value === "number" && d.value < 10 && d.value % 1 !== 0
                ? `${d.value}%`
                : d.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- app ------------------------------------ */

function Toast({ show }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-2 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg">
        Module under development
      </div>
    </div>
  );
}

export default function IESDPDashboard() {
  const [active, setActive] = useState("Dashboard");
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState(false);
  const notify = () => {
    setToast(true);
    clearTimeout(notify._t);
    notify._t = setTimeout(() => setToast(false), 2200);
  };

  return (
    <div className="w-full h-full min-h-[820px] bg-slate-50 flex text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-[236px] shrink-0 bg-[#0B1526] flex flex-col">
        <div className="px-5 py-5 flex items-center gap-3 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-white shrink-0 ring-1 ring-white/10">
            <img src={antrumLogoIcon} alt="Antrum Energy" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight tracking-tight">IESDP</p>
            <p className="text-[10px] text-slate-400 leading-tight">
              Intelligent Energy Systems
              <br />
              Design Platform
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <NavGroup items={[{ icon: LayoutDashboard, label: "Dashboard" }]} active={active} setActive={setActive} notify={notify} />
          <NavGroup title="Project Workflow" items={nav.workflow} active={active} setActive={setActive} notify={notify} />
          <NavGroup title="Platform" items={nav.platform} active={active} setActive={setActive} notify={notify} />
          <NavGroup title="Admin" items={nav.admin} active={active} setActive={setActive} notify={notify} />
        </nav>

        <div className="px-5 py-4 border-t border-white/5 flex items-center gap-2">
          <div className="w-5 h-5 rounded overflow-hidden shrink-0">
            <img src={antrumLogoIcon} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-300 leading-tight">Antrum Energy</p>
            <p className="text-[9px] text-slate-500 leading-tight">Trilemma &middot; v1.0.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-[76px] shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Welcome back, Lawal <span className="text-lg">👋</span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">Design smarter. Optimise deeper. Deliver impact.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 w-64">
              <Search size={14} className="text-slate-400" />
              <input
                placeholder="Search projects..."
                className="bg-transparent text-xs outline-none placeholder:text-slate-400 w-full"
              />
            </div>
            <button onClick={notify} className="relative w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
              <Bell size={16} className="text-slate-500" />
              <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">3</span>
            </button>
            <button onClick={notify} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
              <CircleHelp size={16} className="text-slate-500" />
            </button>
            <button onClick={() => setDark((d) => !d)} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
              {dark ? <Moon size={16} className="text-slate-500" /> : <Sun size={16} className="text-slate-500" />}
            </button>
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

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {kpis.map((k) => (
              <KpiCard key={k.label} {...k} />
            ))}
            <div className="bg-slate-900 rounded-2xl p-4 flex flex-col justify-between text-white">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Wallet size={14} /> Portfolio Value
              </div>
              <p className="text-2xl font-bold tracking-tight">£3.72M</p>
              <p className="text-[11px] text-slate-400">Estimated CAPEX</p>
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-sm text-slate-900">Portfolio Overview</h3>
                <button onClick={notify} className="text-[11px] text-slate-400 flex items-center gap-1">This Year <ChevronDown size={12} /></button>
              </div>
              <p className="text-[11px] text-slate-400 mb-4">Total Projects by Type</p>
              <DonutLegend data={portfolioMix} centerValue="12" centerLabel="Projects" />
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">Energy Savings (kWh/yr)</h3>
                <button onClick={notify} className="text-[11px] text-slate-400 flex items-center gap-1">This Year <ChevronDown size={12} /></button>
              </div>
              <ResponsiveContainer width="100%" height={190}>
                <BarChart data={savingsByProject} barCategoryGap="28%">
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    cursor={{ fill: "#F1F5F9" }}
                    formatter={(v) => [`${v.toLocaleString()} kWh`, "Savings"]}
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}
                  />
                  <Bar dataKey="kwh" radius={[6, 6, 0, 0]}>
                    {savingsByProject.map((_, i) => (
                      <Cell key={i} fill={["#3B82F6", "#14B8A6", "#8B5CF6", "#F59E0B", "#94A3B8"][i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-between mt-1">
                {savingsByProject.map((s) => (
                  <span key={s.name} className="text-[10px] text-slate-400">{fmtK(s.kwh)}</span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">Savings Breakdown</h3>
                <button onClick={notify} className="text-[11px] text-slate-400 flex items-center gap-1">This Year <ChevronDown size={12} /></button>
              </div>
              <DonutLegend data={savingsBreakdown} centerValue="2.45" centerLabel="GWh/yr" />
            </div>
          </div>

          {/* Status + activity + insights */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="xl:col-span-1 bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">Project Status</h3>
                <button onClick={notify} className="text-[11px] text-blue-600 font-medium">View All</button>
              </div>
              <div className="space-y-4">
                {projects.map((p) => (
                  <div key={p.name} className="pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-xs font-medium text-slate-800 truncate pr-2">{p.name}</p>
                      <button onClick={notify} className="shrink-0"><MoreVertical size={13} className="text-slate-300" /></button>
                    </div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusStyle[p.status]}`}>
                        {p.status}
                      </span>
                      <span className="text-[10px] text-slate-400 ml-auto">{p.due}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${progressColor[p.status]}`}
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-1 bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">Recent Activity</h3>
                <button onClick={notify} className="text-[11px] text-blue-600 font-medium">View All</button>
              </div>
              <div className="space-y-4">
                {activity.map((a, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`w-7 h-7 rounded-lg ${a.color} flex items-center justify-center shrink-0`}>
                      <a.icon size={13} className="text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-800">{a.title}</p>
                      <p className="text-[11px] text-slate-400 truncate">{a.sub}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0">{a.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-1 bg-white rounded-2xl ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-slate-900">AI Insights</h3>
                <button onClick={notify} className="text-[11px] text-blue-600 font-medium">View All</button>
              </div>
              <div className="space-y-3">
                <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 ring-1 ring-blue-100 p-4">
                  <div className="flex items-center gap-1.5 text-blue-700 text-xs font-semibold mb-2">
                    <Sparkles size={13} /> Peak Demand Insight
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed mb-2">
                    Your portfolio shows an average peak demand reduction potential of
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mb-1">28%</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    through optimal BESS sizing and intelligent control strategies.
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 ring-1 ring-amber-100 p-4">
                  <div className="flex items-center gap-1.5 text-amber-700 text-xs font-semibold mb-2">
                    <Star size={13} fill="currentColor" /> Top Recommendation
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Consider 2-hr battery duration for most commercial projects for optimal ROI and grid benefits.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer stat strip */}
          <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 px-6 py-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
            {footerStats.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                  <s.icon size={14} className="text-slate-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 leading-tight truncate">{s.value}</p>
                  <p className="text-[10px] text-slate-400 leading-tight truncate">{s.label}</p>
                  <p className="text-[9px] text-slate-300 leading-tight">{s.sub}</p>
                </div>
              </div>
            ))}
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
