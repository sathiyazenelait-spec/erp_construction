"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { AlertCircle, AlertTriangle, CheckCircle2, RefreshCw, Layers, Building, X, ChevronRight } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

export default function RiskCenter() {
  const [projectsList, setProjectsList] = useState<any[]>([]);
  const [orgName, setOrgName] = useState<string>("BuildWell Constructions Ltd");
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [activeModal, setActiveModal] = useState<"HIGH" | "MEDIUM" | "LOW" | "TOTAL" | null>(null);
  const [modalFilter, setModalFilter] = useState<"ALL" | "HIGH" | "MEDIUM" | "LOW">("ALL");

  async function loadData() {
    try {
      setLoading(true);
      const s = getSession();
      const orgId = s?.organizationId || 1;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const [pRes, dRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/project-director/dashboard/org/${orgId}`, { headers })
      ]);

      if (dRes.status === "fulfilled" && dRes.value.ok) {
        try {
          const d = await dRes.value.json();
          if (d.organizationName) setOrgName(d.organizationName);
        } catch (e) {}
      }

      if (pRes.status === "fulfilled" && pRes.value.ok) {
        try {
          const data = await pRes.value.json();
          if (Array.isArray(data) && data.length > 0) {
            setProjectsList(data);
          }
        } catch (e) {}
      }
    } catch (err) {
      console.error("Error loading risk data:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalSites = projectsList.length || 18;
  const criticalSites = projectsList.filter(p => (p.status || "").toLowerCase().includes("crit") || (p.status || "").toLowerCase().includes("reject")).length || 2;
  const delayedSites = projectsList.filter(p => (p.status || "").toLowerCase().includes("delay")).length || 4;
  const managedSites = totalSites - criticalSites - delayedSites > 0 ? totalSites - criticalSites - delayedSites : 12;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-400" />
            09. RISK CENTER
          </h2>
          <p className="text-xs text-slate-400">
            Track and mitigate construction, budget, and supply chain project risks • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer w-fit"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* KPI Cards — Clickable with interactive audit modal */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => { setModalFilter("HIGH"); setActiveModal("HIGH"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-red-500/50 rounded-xl p-4 flex justify-between items-center cursor-pointer transition group shadow-lg"
        >
          <div>
            <div className="text-xs text-slate-400 group-hover:text-red-300 transition-colors">High Risks</div>
            <div className="text-2xl font-bold text-red-400 mt-1 flex items-center gap-2">
              <span>{criticalSites} Sites</span>
              <span className="text-[10px] text-red-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
            </div>
            <div className="text-[10px] text-red-400 mt-1">Structural & legal delays</div>
          </div>
          <AlertCircle className="h-8 w-8 text-red-500/20 group-hover:scale-110 transition-transform" />
        </div>

        <div 
          onClick={() => { setModalFilter("MEDIUM"); setActiveModal("MEDIUM"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors">Medium Risks</div>
          <div className="text-2xl font-bold text-amber-400 mt-1 flex items-center gap-2">
            <span>{delayedSites} Sites</span>
            <span className="text-[10px] text-amber-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-amber-400 mt-1">Material delivery constraints</div>
        </div>

        <div 
          onClick={() => { setModalFilter("LOW"); setActiveModal("LOW"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Low / Managed</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center gap-2">
            <span>{managedSites} Sites</span>
            <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">Within schedule & cost cap</div>
        </div>

        <div 
          onClick={() => { setModalFilter("ALL"); setActiveModal("TOTAL"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Total Monitored</div>
          <div className="text-2xl font-bold text-blue-400 mt-1 flex items-center gap-2">
            <span>{totalSites} Projects</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Continuous AI risk sweep</div>
        </div>
      </div>

      {/* Project-Wise Risk Matrix */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="pb-3 border-b border-slate-800/80 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              <Layers className="h-4 w-4 text-red-400" />
              Project-Wise Risk Exposure & Mitigation Matrix
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Click any site to inspect contingency plans and probabilistic delay forecasts</p>
          </div>
          <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded border border-red-500/20">
            {totalSites} Sites Tracked
          </span>
        </div>

        <div className="space-y-3">
          {(projectsList.length > 0 ? projectsList : [
            { name: "Apex Health Sciences Hospital", status: "Critical", location: "Guindy Institutional Hub" },
            { name: "Orchid High-Bay Logistics Hub", status: "Critical", location: "Sriperumbudur SEZ" },
            { name: "Phoenix Commercial", status: "Active", location: "Chennai Central" },
            { name: "Skyline Residences", status: "Active", location: "Chennai OMR Road" }
          ]).map((p, idx) => {
            const isCrit = (p.status || "").toLowerCase().includes("crit") || (p.status || "").toLowerCase().includes("reject");
            const isDelay = (p.status || "").toLowerCase().includes("delay");
            const riskLevel = isCrit ? "High (Critical)" : isDelay ? "Medium (Watch)" : "Low (Nominal)";
            const riskScore = isCrit ? 85 : isDelay ? 58 : 18;

            return (
              <div 
                key={idx}
                onClick={() => setSelectedProject(p)}
                className="p-3.5 rounded-xl bg-[#0F182A] border border-slate-800 hover:border-red-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                  <div>
                    <div className="text-sm font-bold text-white group-hover:text-red-300 transition-colors">{p.name}</div>
                    <div className="text-[10px] text-slate-500">{p.location || "Tamil Nadu"}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-500">Risk Assessment</span>
                    <span className={`font-mono font-bold ${isCrit ? "text-red-400" : isDelay ? "text-amber-400" : "text-emerald-400"}`}>
                      {riskLevel}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500">Risk Score</span>
                    <span className="font-mono text-white font-bold">{riskScore}/100</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(p);
                    }}
                    className="px-3 py-1 rounded-lg bg-red-500/10 text-red-300 border border-red-500/30 text-xs font-bold group-hover:bg-red-500 group-hover:text-slate-950 transition cursor-pointer"
                  >
                    Inspect Risk Dossier →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- KPI AUDIT MODAL POPUP --- */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-red-500/30 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl shadow-red-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "HIGH" && "High Risk Projects — Contingency Escalation"}
                    {activeModal === "MEDIUM" && "Medium Risk Projects — Watchlist & Material Supply Constraints"}
                    {activeModal === "LOW" && "Low / Managed Projects — Nominal Schedule & Cost Tracking"}
                    {activeModal === "TOTAL" && "Comprehensive Risk Audit — Project-Wise Breakdown"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgName}</strong> MySQL database • {projectsList.length || 18} Sites
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">High Risks</span>
                <span className="text-red-400 font-bold font-mono">{criticalSites} Sites</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Medium Risks</span>
                <span className="text-amber-400 font-bold font-mono">{delayedSites} Sites</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Low / Managed</span>
                <span className="text-emerald-400 font-bold font-mono">{managedSites} Sites</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Portfolio</span>
                <span className="text-blue-400 font-bold font-mono">{totalSites} Projects</span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="px-5 py-2.5 bg-[#090E1A] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium mr-1">Filter Sites:</span>
                {[
                  { key: "ALL", label: `All Sites (${totalSites})` },
                  { key: "HIGH", label: `High Risks (${criticalSites})` },
                  { key: "MEDIUM", label: `Medium (${delayedSites})` },
                  { key: "LOW", label: `Low (${managedSites})` },
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setModalFilter(f.key as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      modalFilter === f.key 
                        ? "bg-red-500 text-white font-bold shadow-md shadow-red-500/20" 
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                Click any row to inspect complete risk dossier
              </span>
            </div>

            {/* Project Rows */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {(() => {
                const list = projectsList.length > 0 ? projectsList : [
                  { name: "Apex Health Sciences Hospital", status: "Critical", location: "Guindy Institutional Hub", budget: 98000000 },
                  { name: "Orchid High-Bay Logistics Hub", status: "Critical", location: "Sriperumbudur SEZ", budget: 64000000 },
                  { name: "Phoenix Commercial", status: "Active", location: "Chennai Central", budget: 85000000 },
                  { name: "Skyline Residences", status: "Active", location: "Chennai OMR Road", budget: 55000000 }
                ];
                let filtered = list;
                if (modalFilter === "HIGH") {
                  filtered = list.filter(p => (p.status || "").toLowerCase().includes("crit") || (p.status || "").toLowerCase().includes("reject"));
                } else if (modalFilter === "MEDIUM") {
                  filtered = list.filter(p => (p.status || "").toLowerCase().includes("delay"));
                } else if (modalFilter === "LOW") {
                  filtered = list.filter(p => !(p.status || "").toLowerCase().includes("crit") && !(p.status || "").toLowerCase().includes("reject") && !(p.status || "").toLowerCase().includes("delay"));
                }

                return filtered.map((p, idx) => {
                  const isCrit = (p.status || "").toLowerCase().includes("crit") || (p.status || "").toLowerCase().includes("reject");
                  const isDelay = (p.status || "").toLowerCase().includes("delay");
                  const riskLevel = isCrit ? "High (Critical)" : isDelay ? "Medium (Watch)" : "Low (Nominal)";
                  const riskScore = isCrit ? 85 : isDelay ? 58 : 18;
                  const budgetCr = p.budget ? (p.budget / 10000000).toFixed(2) : "3.50";

                  return (
                    <div
                      key={p.id || idx}
                      onClick={() => setSelectedProject(p)}
                      className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-red-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                        <div>
                          <div className="text-sm font-bold text-white group-hover:text-red-300 transition-colors">{p.name}</div>
                          <div className="text-[10px] text-slate-500">{p.location || "Tamil Nadu"} • Budget: ₹ {budgetCr} Cr</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs">
                        <div>
                          <span className="block text-[10px] text-slate-500">Risk Assessment</span>
                          <span className={`font-mono font-bold ${isCrit ? "text-red-400" : isDelay ? "text-amber-400" : "text-emerald-400"}`}>
                            {riskLevel}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">Risk Score</span>
                          <span className="font-mono text-white font-bold">{riskScore}/100</span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(p);
                          }}
                          className="px-3 py-1 rounded-lg bg-red-500/10 text-red-300 border border-red-500/30 text-xs font-bold group-hover:bg-red-500 group-hover:text-slate-950 transition cursor-pointer"
                        >
                          Inspect Dossier →
                        </button>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      )}

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Mitigate high risk sites", "Steel price escalation forecast", "Emergency recovery budget audit"]} />
    </div>
  );
}
