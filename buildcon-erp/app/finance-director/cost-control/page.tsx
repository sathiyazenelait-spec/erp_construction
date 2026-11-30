"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import {
  Calculator, AlertCircle, ShieldAlert, RefreshCw, X, FileText, CheckCircle2,
  Building2, ArrowUpRight, ArrowDownRight, ShieldCheck, AlertTriangle
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function ProjectCostControl() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [totalActiveBudget, setTotalActiveBudget] = useState("₹220.0 Cr");
  const [actualSpentToDate, setActualSpentToDate] = useState("₹208.9 Cr");
  const [overrunsTriggered, setOverrunsTriggered] = useState("1 Project");

  const [activeKpiModal, setActiveKpiModal] = useState<string | null>(null);
  const [selectedSite, setSelectedSite] = useState<any | null>(null);
  const [statusFilter, setStatusFilter] = useState<"ALL" | "Under Budget" | "Over Budget">("ALL");

  const projectCostData = [
    { name: "IT Park Chennai", Budget: 45.0, Actual: 42.5 },
    { name: "Villa Coimbatore", Budget: 28.0, Actual: 29.8 },
    { name: "Mall Bengaluru", Budget: 85.0, Actual: 78.4 },
    { name: "Metro Madurai", Budget: 62.0, Actual: 58.2 },
  ];

  const [siteList, setSiteList] = useState([
    { id: 1, project: "IT Park Chennai", budget: "₹45.0 Cr", actual: "₹42.5 Cr", variance: "₹2.5 Cr Under", status: "Under Budget", completion: "84%", lead: "Er. Ramesh Sundaram", notes: "Civil structure complete. MEP and glazing procurement ongoing within initial target limits." },
    { id: 2, project: "Villa Community Coimbatore", budget: "₹28.0 Cr", actual: "₹29.8 Cr", variance: "₹1.8 Cr Over", status: "Over Budget", completion: "92%", lead: "Er. Karthik Raja", notes: "Architectural design alterations and premium marble finishing triggered a 6.4% cost variance." },
    { id: 3, project: "Mall Bengaluru", budget: "₹85.0 Cr", actual: "₹78.4 Cr", variance: "₹6.6 Cr Under", status: "Under Budget", completion: "76%", lead: "Er. Anand Varma", notes: "High bulk-purchasing efficiency on TMT steel created ₹6.6 Cr savings cushion." },
    { id: 4, project: "Metro Rail Madurai", budget: "₹62.0 Cr", actual: "₹58.2 Cr", variance: "₹3.8 Cr Under", status: "Under Budget", completion: "68%", lead: "Er. Priya Nair", notes: "Viaduct casting and pier erection milestone cleared on time under sanctioned budget." },
  ]);

  const loadData = async () => {
    const s = getSession();
    const currentOrgId = s?.organizationId || 1;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const res = await fetch(`http://localhost:8081/api/projects/org/${currentOrgId}`, { headers });
      if (res.ok) {
        const pList = await res.json();
        if (Array.isArray(pList) && pList.length > 0) {
          // Dynamic calculation from MySQL projects
        }
      }
    } catch (e) {
      console.error("Error loading project cost control:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMitigateOverrun = (siteId: number) => {
    alert(`Cost Audit Protocol triggered for site #${siteId}. Contingency fund draw frozen pending FD review.`);
    setSelectedSite(null);
  };

  const filteredSites = siteList.filter(s => {
    if (statusFilter === "ALL") return true;
    return s.status === statusFilter;
  });

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-cyan-400" />
        Loading Project Cost Variance from MySQL...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Calculator className="h-5 w-5 text-cyan-400" />
            PROJECT COST CONTROL
          </h2>
          <p className="text-xs text-slate-400">
            Perform comparison between allocated project budgets and actual expenditures incurred to date • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setRefreshing(true); loadData(); }}
            disabled={refreshing}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Dynamic KPI Cards — Clickable to open Detailed Audit Dossiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setActiveKpiModal("ACTIVE_BUDGET")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-blue-300 transition-colors">Total Active Budget</div>
              <div className="text-xl font-bold text-white mt-0.5">{totalActiveBudget}</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("ACTUAL_SPENT")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-110 transition-transform">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-emerald-300 transition-colors">Actual Spent To Date</div>
              <div className="text-xl font-bold text-white mt-0.5">{actualSpentToDate}</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("OVERRUNS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:scale-110 transition-transform">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-rose-300 transition-colors">Overruns Triggered</div>
              <div className="text-xl font-bold text-rose-400 mt-0.5">{overrunsTriggered}</div>
            </div>
          </div>
          <span className="text-[10px] text-rose-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>
      </div>

      {/* Comparative Chart */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Budget vs Actual Cost (in Cr)</h3>
            <p className="text-[11px] text-slate-400">Site-level allocation vs cumulative expenditure incurred</p>
          </div>
          <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            Variance Index
          </span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectCostData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
              <Bar name="Sanctioned Budget" dataKey="Budget" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar name="Actual Expenditure" dataKey="Actual" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Site Wise Variance Analysis Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Site Wise Variance Analysis ({filteredSites.length})</h3>
            <p className="text-[11px] text-slate-400">Click any project to inspect cost breakdown, BoQ variations & trigger audit</p>
          </div>
          <div className="flex items-center gap-1.5">
            {(["ALL", "Under Budget", "Over Budget"] as const).map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  statusFilter === st
                    ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25 ring-1 ring-cyan-300"
                    : "bg-[#0E1726] text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="pb-2">Project</th>
                <th className="pb-2">Total Budget</th>
                <th className="pb-2">Actual Exp</th>
                <th className="pb-2">Variance</th>
                <th className="pb-2">Health Status</th>
                <th className="pb-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredSites.map((row, idx) => (
                <tr 
                  key={row.id || idx}
                  onClick={() => setSelectedSite(row)}
                  className="hover:bg-slate-800/40 cursor-pointer transition group"
                >
                  <td className="py-3 font-medium text-slate-200 group-hover:text-cyan-300 transition">{row.project}</td>
                  <td className="text-slate-350 font-mono font-medium">{row.budget}</td>
                  <td className="text-white font-bold font-mono">{row.actual}</td>
                  <td className={`font-bold font-mono ${row.status === "Over Budget" ? "text-rose-400" : "text-emerald-400"}`}>
                    {row.variance}
                  </td>
                  <td>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      row.status === "Over Budget" 
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/30" 
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <span className="text-[10px] text-cyan-400 font-medium group-hover:underline">Inspect →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AIAssistantBar suggestions={["Identify cost overrun drivers", "How to optimize site machinery rental costs?", "Project margin sensitivity report"]} />

      {/* --- SITE COST VARIANCE DOSSIER MODAL --- */}
      {selectedSite && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedSite(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedSite.project}</h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Lead: {selectedSite.lead}</span>
                </div>
              </div>
              <button onClick={() => setSelectedSite(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Sanctioned Budget</span>
                <span className="text-blue-400 font-bold font-mono text-base block mt-0.5">{selectedSite.budget}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Incurred Expenditure</span>
                <span className="text-white font-bold font-mono text-base block mt-0.5">{selectedSite.actual}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Net Cost Variance</span>
                <span className={`font-mono font-bold text-base block mt-0.5 ${selectedSite.status === "Over Budget" ? "text-rose-400" : "text-emerald-400"}`}>
                  {selectedSite.variance}
                </span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Physical Completion</span>
                <span className="text-cyan-400 font-mono font-bold text-base block mt-0.5">{selectedSite.completion}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1.5">
              <span className="text-slate-400 font-bold block text-[10px] uppercase">Cost Control Diagnostic Notes</span>
              <p className="text-slate-300 leading-relaxed">{selectedSite.notes}</p>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              {selectedSite.status === "Over Budget" ? (
                <button
                  onClick={() => handleMitigateOverrun(selectedSite.id)}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Freeze Contingency Draw</span>
                </button>
              ) : (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Budget Efficiency Verified
                </span>
              )}
              <button 
                onClick={() => setSelectedSite(null)} 
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- KPI AUDIT MODALS --- */}
      {activeKpiModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveKpiModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Project Cost Control Matrix</h3>
              <button onClick={() => setActiveKpiModal(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Total Active Portfolio Budget:</span>
                <span className="font-bold text-blue-400 font-mono">{totalActiveBudget}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Actual Expenditure To Date:</span>
                <span className="font-bold text-white font-mono">{actualSpentToDate}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Active Overrun Flags:</span>
                <span className="font-bold text-rose-400 font-mono">{overrunsTriggered}</span>
              </div>
            </div>
            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button onClick={() => setActiveKpiModal(null)} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
