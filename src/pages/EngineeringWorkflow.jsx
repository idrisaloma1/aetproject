import React, { useState } from "react";
import {
  Zap, MapPin, UploadCloud, SunMedium, BatteryCharging, Plug, CheckCircle2,
  ChevronLeft, ChevronRight, ChevronDown, FileText, Check, AlertCircle,
  Search, Bell, CircleHelp, Sun, Save, ArrowRight,
} from "lucide-react";

/* --------------------------------- steps ---------------------------------- */

const steps = [
  { id: "site", label: "Site Details", icon: MapPin },
  { id: "data", label: "Load & Irradiance Data", icon: UploadCloud },
  { id: "pv", label: "PV Array", icon: SunMedium },
  { id: "bess", label: "BESS Configuration", icon: BatteryCharging },
  { id: "grid", label: "Grid Connection", icon: Plug },
  { id: "review", label: "Review & Submit", icon: CheckCircle2 },
];

const initialForm = {
  site: {
    projectName: "",
    address: "",
    country: "Nigeria",
    gridVoltage: "11 kV",
    siteType: "Commercial",
  },
  data: {
    loadProfileFile: null,
    loadProfileSource: "Upload CSV",
    irradianceSource: "PVGIS (auto-fetch)",
    tariffStructure: "Time-of-Use",
  },
  pv: {
    include: true,
    capacityKwp: "500",
    tilt: "15",
    azimuth: "180",
    moduleType: "Monocrystalline PERC",
  },
  bess: {
    include: true,
    powerKw: "250",
    durationHrs: "2",
    chemistry: "LFP",
    dispatchStrategy: "Peak Shaving + Arbitrage",
  },
  grid: {
    connectionType: "Grid-Tied",
    maxImportKw: "800",
    maxExportKw: "200",
    protectionScheme: "IEEE 1547 compliant",
  },
};

const countries = ["Nigeria", "United Kingdom", "South Africa", "Kenya", "Ghana", "Other"];
const siteTypes = ["Commercial", "Industrial", "Educational", "Hospitality", "Residential", "Utility-Scale"];
const loadSources = ["Upload CSV", "Manual Entry", "Utility API"];
const irradianceSources = ["PVGIS (auto-fetch)", "NASA POWER (auto-fetch)", "Upload TMY File"];
const tariffs = ["Flat Rate", "Time-of-Use", "Tiered / Block", "Demand Charge + Energy"];
const moduleTypes = ["Monocrystalline PERC", "Polycrystalline", "Bifacial", "Thin-Film"];
const chemistries = ["LFP", "NMC", "Second-Life EV"];
const dispatchStrategies = ["Peak Shaving + Arbitrage", "Backup / Resilience Priority", "Self-Consumption Maximization", "Frequency Response"];
const connectionTypes = ["Grid-Tied", "Grid-Tied with Backup", "Off-Grid / Islanded"];

/* --------------------------------- pieces ---------------------------------- */

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-700">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-slate-400 mt-1">{hint}</span>}
    </label>
  );
}

function TextInput(props) {
  return (
    <input
      {...props}
      className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 placeholder:text-slate-300"
    />
  );
}

function Select({ value, onChange, options }) {
  return (
    <div className="relative mt-1.5">
      <select
        value={value}
        onChange={onChange}
        className="w-full appearance-none rounded-lg border border-slate-200 px-3 py-2 pr-8 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 bg-white"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  );
}

function Toggle({ checked, onChange, label, desc }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-full flex items-center justify-between rounded-xl border p-4 text-left transition-colors ${
        checked ? "border-blue-300 bg-blue-50/50" : "border-slate-200 bg-white"
      }`}
    >
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="text-[11px] text-slate-400 mt-0.5">{desc}</p>
      </div>
      <span
        className={`w-10 h-[22px] rounded-full relative shrink-0 transition-colors ${
          checked ? "bg-blue-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-[3px] w-4 h-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-[19px]" : "translate-x-[3px]"
          }`}
        />
      </span>
    </button>
  );
}

function StepIndicator({ current, furthest, onJump }) {
  return (
    <div className="flex items-center w-full overflow-x-auto pb-1">
      {steps.map((s, i) => {
        const state = i < current ? "done" : i === current ? "active" : "todo";
        const reachable = i <= furthest;
        return (
          <React.Fragment key={s.id}>
            <button
              onClick={() => reachable && onJump(i)}
              disabled={!reachable}
              className={`flex items-center gap-2 shrink-0 ${reachable ? "cursor-pointer" : "cursor-not-allowed"}`}
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 transition-colors ${
                  state === "done"
                    ? "bg-blue-600 border-blue-600 text-white"
                    : state === "active"
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-slate-200 text-slate-300 bg-white"
                }`}
              >
                {state === "done" ? <Check size={14} /> : <s.icon size={14} />}
              </span>
              <span
                className={`text-xs font-medium whitespace-nowrap hidden md:inline ${
                  state === "active" ? "text-slate-900" : state === "done" ? "text-slate-600" : "text-slate-300"
                }`}
              >
                {s.label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span className={`h-px flex-1 min-w-[16px] mx-2 ${i < current ? "bg-blue-600" : "bg-slate-200"}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-xs font-medium text-slate-800">{value || "\u2014"}</span>
    </div>
  );
}

/* ---------------------------------- app ------------------------------------ */

export default function EngineeringWorkflowWizard() {
  const [current, setCurrent] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(false);
  const notify = () => {
    setToast(true);
    clearTimeout(notify._t);
    notify._t = setTimeout(() => setToast(false), 2200);
  };

  const update = (section, key, value) =>
    setForm((f) => ({ ...f, [section]: { ...f[section], [key]: value } }));

  const goTo = (i) => setCurrent(i);
  const next = () => {
    const n = Math.min(current + 1, steps.length - 1);
    setCurrent(n);
    setFurthest((f) => Math.max(f, n));
  };
  const back = () => setCurrent((c) => Math.max(c - 1, 0));

  const stepId = steps[current].id;

  return (
    <div className="w-full h-full min-h-[820px] bg-slate-50 flex flex-col text-slate-900 font-sans">
      {/* Topbar */}
      <header className="h-[72px] shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-900 leading-tight">Engineering Workflow</h1>
            <p className="text-[11px] text-slate-400 leading-tight">New system design &middot; draft autosaved</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={notify} className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-100">
            <Save size={14} /> Save Draft
          </button>
          <button onClick={notify} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
            <Bell size={16} className="text-slate-500" />
          </button>
          <button onClick={notify} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
            <CircleHelp size={16} className="text-slate-500" />
          </button>
        </div>
      </header>

      {/* Step indicator */}
      <div className="bg-white border-b border-slate-200 px-8 py-4">
        <StepIndicator current={current} furthest={furthest} onJump={goTo} />
      </div>

      {/* Body */}
      <main className="flex-1 overflow-y-auto px-8 py-8">
        <div className="max-w-3xl mx-auto">
          {submitted ? (
            <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={26} />
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-1">Design submitted to AI Analysis</h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                {form.site.projectName || "This project"} has moved to the AI Analysis queue. You'll get a notification
                once the simulation run completes &mdash; typically within a few minutes.
              </p>
              <button
                onClick={() => { setSubmitted(false); setCurrent(0); setFurthest(0); setForm(initialForm); }}
                className="mt-6 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Start another project &rarr;
              </button>
            </div>
          ) : (
            <>
              {/* SITE */}
              {stepId === "site" && (
                <StepCard title="Site Details" desc="Where is this system being installed?">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Field label="Project Name">
                        <TextInput
                          placeholder="e.g. Fife College BESS"
                          value={form.site.projectName}
                          onChange={(e) => update("site", "projectName", e.target.value)}
                        />
                      </Field>
                    </div>
                    <div className="col-span-2">
                      <Field label="Site Address">
                        <TextInput
                          placeholder="Street, city, postcode"
                          value={form.site.address}
                          onChange={(e) => update("site", "address", e.target.value)}
                        />
                      </Field>
                    </div>
                    <Field label="Country">
                      <Select value={form.site.country} onChange={(e) => update("site", "country", e.target.value)} options={countries} />
                    </Field>
                    <Field label="Site Type">
                      <Select value={form.site.siteType} onChange={(e) => update("site", "siteType", e.target.value)} options={siteTypes} />
                    </Field>
                    <Field label="Grid Connection Voltage" hint="Used to pre-select applicable grid code checks in Validation">
                      <TextInput
                        value={form.site.gridVoltage}
                        onChange={(e) => update("site", "gridVoltage", e.target.value)}
                      />
                    </Field>
                  </div>
                </StepCard>
              )}

              {/* DATA */}
              {stepId === "data" && (
                <StepCard title="Load & Irradiance Data" desc="Feed the engine the numbers it needs to simulate this site.">
                  <div className="space-y-5">
                    <Field label="Load Profile Source" hint="Hourly (8760) demand data drives every downstream calculation">
                      <Select value={form.data.loadProfileSource} onChange={(e) => update("data", "loadProfileSource", e.target.value)} options={loadSources} />
                    </Field>
                    {form.data.loadProfileSource === "Upload CSV" && (
                      <div className="rounded-xl border-2 border-dashed border-slate-200 p-6 text-center hover:border-blue-300 transition-colors cursor-pointer">
                        <UploadCloud size={22} className="text-slate-300 mx-auto mb-2" />
                        <p className="text-xs text-slate-500">
                          <span className="text-blue-600 font-medium">Click to upload</span> or drag a CSV &middot; expects hourly kWh, one year
                        </p>
                        <p className="text-[10px] text-slate-300 mt-1">.csv up to 10MB</p>
                      </div>
                    )}
                    <Field label="Irradiance / Weather Data">
                      <Select value={form.data.irradianceSource} onChange={(e) => update("data", "irradianceSource", e.target.value)} options={irradianceSources} />
                    </Field>
                    <Field label="Tariff Structure" hint="Needed to model arbitrage and peak-shaving savings accurately">
                      <Select value={form.data.tariffStructure} onChange={(e) => update("data", "tariffStructure", e.target.value)} options={tariffs} />
                    </Field>
                  </div>
                </StepCard>
              )}

              {/* PV */}
              {stepId === "pv" && (
                <StepCard title="PV Array" desc="Configure the solar generation component, if any.">
                  <div className="space-y-5">
                    <Toggle
                      checked={form.pv.include}
                      onChange={(v) => update("pv", "include", v)}
                      label="Include PV array in this design"
                      desc="Turn off for BESS-only or grid-connection-only projects"
                    />
                    {form.pv.include && (
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="DC Capacity" hint="kWp">
                          <TextInput type="number" value={form.pv.capacityKwp} onChange={(e) => update("pv", "capacityKwp", e.target.value)} />
                        </Field>
                        <Field label="Module Type">
                          <Select value={form.pv.moduleType} onChange={(e) => update("pv", "moduleType", e.target.value)} options={moduleTypes} />
                        </Field>
                        <Field label="Tilt Angle" hint="degrees">
                          <TextInput type="number" value={form.pv.tilt} onChange={(e) => update("pv", "tilt", e.target.value)} />
                        </Field>
                        <Field label="Azimuth" hint="degrees, 180 = due south">
                          <TextInput type="number" value={form.pv.azimuth} onChange={(e) => update("pv", "azimuth", e.target.value)} />
                        </Field>
                      </div>
                    )}
                  </div>
                </StepCard>
              )}

              {/* BESS */}
              {stepId === "bess" && (
                <StepCard title="BESS Configuration" desc="Configure the battery storage component, if any.">
                  <div className="space-y-5">
                    <Toggle
                      checked={form.bess.include}
                      onChange={(v) => update("bess", "include", v)}
                      label="Include battery storage in this design"
                      desc="Turn off for PV-only projects"
                    />
                    {form.bess.include && (
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Power Rating" hint="kW">
                          <TextInput type="number" value={form.bess.powerKw} onChange={(e) => update("bess", "powerKw", e.target.value)} />
                        </Field>
                        <Field label="Duration" hint="hours &mdash; sets usable energy = power × duration">
                          <TextInput type="number" value={form.bess.durationHrs} onChange={(e) => update("bess", "durationHrs", e.target.value)} />
                        </Field>
                        <Field label="Chemistry">
                          <Select value={form.bess.chemistry} onChange={(e) => update("bess", "chemistry", e.target.value)} options={chemistries} />
                        </Field>
                        <Field label="Dispatch Strategy" hint="Optimisation will refine this, this is your starting objective">
                          <Select value={form.bess.dispatchStrategy} onChange={(e) => update("bess", "dispatchStrategy", e.target.value)} options={dispatchStrategies} />
                        </Field>
                      </div>
                    )}
                    {form.bess.include && (
                      <div className="rounded-lg bg-blue-50/60 ring-1 ring-blue-100 px-4 py-3 flex gap-2 items-start">
                        <AlertCircle size={14} className="text-blue-500 mt-0.5 shrink-0" />
                        <p className="text-[11px] text-blue-700 leading-relaxed">
                          These values seed the Optimisation module &mdash; it will search around this starting point
                          to recommend the size/duration combination with the best ROI.
                        </p>
                      </div>
                    )}
                  </div>
                </StepCard>
              )}

              {/* GRID */}
              {stepId === "grid" && (
                <StepCard title="Grid Connection" desc="Define the interconnection constraints for compliance checks.">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Field label="Connection Type">
                        <Select value={form.grid.connectionType} onChange={(e) => update("grid", "connectionType", e.target.value)} options={connectionTypes} />
                      </Field>
                    </div>
                    <Field label="Max Import" hint="kW">
                      <TextInput type="number" value={form.grid.maxImportKw} onChange={(e) => update("grid", "maxImportKw", e.target.value)} />
                    </Field>
                    <Field label="Max Export" hint="kW">
                      <TextInput type="number" value={form.grid.maxExportKw} onChange={(e) => update("grid", "maxExportKw", e.target.value)} />
                    </Field>
                    <div className="col-span-2">
                      <Field label="Protection Scheme" hint="Checked automatically in the Validation step">
                        <TextInput value={form.grid.protectionScheme} onChange={(e) => update("grid", "protectionScheme", e.target.value)} />
                      </Field>
                    </div>
                  </div>
                </StepCard>
              )}

              {/* REVIEW */}
              {stepId === "review" && (
                <StepCard title="Review & Submit" desc="Confirm the configuration before sending it to AI Analysis.">
                  <div className="space-y-4">
                    <div className="rounded-xl border border-slate-200 p-4">
                      <p className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <MapPin size={13} className="text-blue-500" /> Site
                      </p>
                      <SummaryRow label="Project" value={form.site.projectName} />
                      <SummaryRow label="Address" value={form.site.address} />
                      <SummaryRow label="Type" value={`${form.site.siteType}, ${form.site.country}`} />
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4">
                      <p className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <UploadCloud size={13} className="text-blue-500" /> Data
                      </p>
                      <SummaryRow label="Load profile" value={form.data.loadProfileSource} />
                      <SummaryRow label="Irradiance" value={form.data.irradianceSource} />
                      <SummaryRow label="Tariff" value={form.data.tariffStructure} />
                    </div>
                    {form.pv.include && (
                      <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                          <SunMedium size={13} className="text-amber-500" /> PV Array
                        </p>
                        <SummaryRow label="Capacity" value={`${form.pv.capacityKwp} kWp`} />
                        <SummaryRow label="Module" value={form.pv.moduleType} />
                        <SummaryRow label="Tilt / Azimuth" value={`${form.pv.tilt}° / ${form.pv.azimuth}°`} />
                      </div>
                    )}
                    {form.bess.include && (
                      <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                          <BatteryCharging size={13} className="text-emerald-500" /> BESS
                        </p>
                        <SummaryRow label="Power / Duration" value={`${form.bess.powerKw} kW / ${form.bess.durationHrs} hr`} />
                        <SummaryRow label="Chemistry" value={form.bess.chemistry} />
                        <SummaryRow label="Dispatch strategy" value={form.bess.dispatchStrategy} />
                      </div>
                    )}
                    <div className="rounded-xl border border-slate-200 p-4">
                      <p className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <Plug size={13} className="text-violet-500" /> Grid Connection
                      </p>
                      <SummaryRow label="Type" value={form.grid.connectionType} />
                      <SummaryRow label="Import / Export limits" value={`${form.grid.maxImportKw} kW / ${form.grid.maxExportKw} kW`} />
                    </div>
                  </div>
                </StepCard>
              )}
            </>
          )}
        </div>
      </main>

      {/* Footer nav */}
      {!submitted && (
        <footer className="shrink-0 bg-white border-t border-slate-200 px-8 py-4 flex items-center justify-between">
          <button
            onClick={back}
            disabled={current === 0}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed px-3 py-2"
          >
            <ChevronLeft size={14} /> Back
          </button>
          <p className="text-[11px] text-slate-400">Step {current + 1} of {steps.length}</p>
          {stepId === "review" ? (
            <button
              onClick={() => setSubmitted(true)}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 transition-colors text-white text-xs font-semibold px-4 py-2.5 rounded-lg"
            >
              Submit to AI Analysis <ArrowRight size={14} />
            </button>
          ) : (
            <button
              onClick={next}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 transition-colors text-white text-xs font-semibold px-4 py-2.5 rounded-lg"
            >
              Continue <ChevronRight size={14} />
            </button>
          )}
        </footer>
      )}

      <footer className="shrink-0 border-t border-slate-200 bg-white px-6 py-3">
        <p className="text-[10.5px] text-black font-medium text-center leading-relaxed">
          © 2026 Antrum Energy Trilemma Ltd. All rights reserved. The IESDP and its underlying methodologies, software and engineering workflows are proprietary.
        </p>
      </footer>

      <Toast show={toast} />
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
        Module under development
      </div>
    </div>
  );
}

function StepCard({ title, desc, children }) {
  return (
    <div className="bg-white rounded-2xl ring-1 ring-slate-200/70 p-6">
      <div className="mb-6">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
      </div>
      {children}
    </div>
  );
}
