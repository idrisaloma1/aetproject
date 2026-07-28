import React from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ExecutiveDashboard from "./pages/ExecutiveDashboard";
import EngineeringWorkflow from "./pages/EngineeringWorkflow";

function DevNav() {
  const { pathname } = useLocation();
  const linkClass = (path) =>
    `px-3 py-1.5 rounded-md text-xs font-medium ${
      pathname === path ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100"
    }`;
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-white border-b border-slate-200">
      <span className="text-[10px] uppercase tracking-wide text-slate-300 mr-2">dev preview</span>
      <Link to="/" className={linkClass("/")}>Dashboard v2.0.0</Link>
      <Link to="/v1" className={linkClass("/v1")}>Dashboard v1.0.0 (old)</Link>
      <Link to="/engineering-workflow" className={linkClass("/engineering-workflow")}>Engineering Workflow</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DevNav />
      <Routes>
        <Route path="/" element={<ExecutiveDashboard />} />
        <Route path="/v1" element={<Dashboard />} />
        <Route path="/engineering-workflow" element={<EngineeringWorkflow />} />
      </Routes>
    </BrowserRouter>
  );
}
