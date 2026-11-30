"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { TrendingUp, DollarSign, Award, Target, RefreshCw, X, ChevronRight, User, Building2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function SalesPipeline() {
  const [pipelineData, setPipelineData] = useState<any[]>([
    { id: 1, name: "IT Park Project", value: 25.0, stage: "Proposal", prob: "70%", owner: "Arun Kumar", location: "Chennai OMR", notes: "Corporate IT office development with LEED certified specifications." },
    { id: 2, name: "Commercial Complex", value: 12.0, stage: "Negotiation", prob: "80%", owner: "Priya Sharma", location: "Chennai Central", notes: "Multi-tenant shopping & office hub with basement parking." },
    { id: 3, name: "Apartment Project", value: 18.0, stage: "Qualification", prob: "50%", owner: "Vijay Prakash", location: "Chennai West", notes: "Twin residential towers with clubhouse and recreational facilities." },
    { id: 4, name: "Hospital Extension", value: 13.5, stage: "Proposal", prob: "65%", owner: "Karthik S", location: "Guindy", notes: "Specialty surgical block expansion tender." }
  ]);

  const [byOwner, setByOwner] = useState<any[]>([
    { owner: "Arun Kumar", value: "₹22.5 Cr", deals: 12, won: 4 },
    { owner: "Priya Sharma", value: "₹18.0 Cr", deals: 9, won: 3 },
    { owner: "Vijay Prakash", value: "₹15.5 Cr", deals: 8, won: 2 },
    { owner: "Karthik S", value: "₹12.5 Cr", deals: 7, won: 2 },
  ]);

  const [kpi, setKpi] = useState({
    totalPipeline: "₹ 68.5 Cr",
    weightedValue: "₹ 28.4 Cr",
    activeDeals: 42,
    targetValue: "₹ 15.0 Cr"
  });

  const [loading, setLoading] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<"PIPELINE" | "WEIGHTED" | "ACTIVE" | "TARGET" | null>(null);
  const [filterStage, setFilterStage] = useState<string>("ALL");

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/pipeline/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.deals && Array.isArray(data.deals) && data.deals.length > 0) {
          setPipelineData(data.deals);
        }
        if (data.byOwner && Array.isArray(data.byOwner) && data.byOwner.length > 0) {
          setByOwner(data.byOwner);
        }
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend pipeline fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-violet-400" />
            07. SALES PIPELINE
          </h2>
          <p className="text-xs text-slate-400">Live stages analysis, deals in pipeline, and weighted forecasts • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong></p>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* KPI Cards — Clickable to trigger audit modals */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveKpiModal("PIPELINE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-violet-300 transition-colors">Total Pipeline</div>
          <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
            <span>{kpi.totalPipeline}</span>
            <span className="text-[10px] text-violet-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">Across 42 active opportunities</div>
        </div>

        <div 
          onClick={() => setActiveKpiModal("WEIGHTED")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Weighted Value</div>
          <div className="text-2xl font-bold text-blue-400 mt-1 flex items-center justify-between">
            <span>{kpi.weightedValue}</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Inspect →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Probability-adjusted revenue yield</div>
        </div>

        <div 
          onClick={() => setActiveKpiModal("ACTIVE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Active Deals</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center justify-between">
            <span>{kpi.activeDeals} Deals</span>
            <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">4 owners leading proposals</div>
        </div>

        <div 
          onClick={() => setActiveKpiModal("TARGET")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-yellow-300 transition-colors">Target Value</div>
          <div className="text-2xl font-bold text-yellow-400 mt-1 flex items-center justify-between">
            <span>{kpi.targetValue}</span>
            <span className="text-[10px] text-yellow-400 font-normal opacity-0 group-hover:opacity-100 transition">Target →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Q2 2026 bookings target</div>
        </div>
      </div>

      {/* Pipeline Stages Funnel & Key Deals */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Pipeline by Account Executive</h3>
            <span className="text-xs font-mono text-cyan-400">4 Active Reps</span>
          </div>
          <div className="space-y-3 text-xs">
            {byOwner.map((o, idx) => (
              <div 
                key={idx} 
                onClick={() => setActiveKpiModal("ACTIVE")}
                className="flex justify-between items-center p-3 rounded-xl bg-[#0e1628] border border-slate-800 hover:border-cyan-500/40 hover:bg-[#14233e] transition cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <User className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-white font-semibold group-hover:text-cyan-300 transition-colors block">{o.owner}</span>
                    <span className="text-[10px] text-slate-500">{o.deals || 8} Active Deals • {o.won || 3} Closed Wins</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-bold font-mono text-xs block">{o.value}</span>
                  <span className="text-[10px] text-cyan-400 font-medium">Inspect rep pipeline →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Forecast Win Probability & Filtered Deals */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-slate-200">Key Deals in Flight</h3>
            <div className="flex items-center gap-1 overflow-x-auto text-[11px]">
              {[
                { key: "ALL", label: `All (${pipelineData.length})` },
                { key: "Proposal", label: `Proposal (${pipelineData.filter(d => d.stage?.includes("Proposal")).length})` },
                { key: "Negotiation", label: `Negotiation (${pipelineData.filter(d => d.stage?.includes("Negotiation")).length})` },
                { key: "HighConfidence", label: `>60% (${pipelineData.filter(d => parseInt(d.prob) >= 60).length})` }
              ].map((f) => {
                const isActive = filterStage === f.key;
                return (
                  <button
                    key={f.key}
                    onClick={() => setFilterStage(f.key)}
                    className={`px-2 py-0.5 rounded-md font-semibold transition cursor-pointer flex items-center gap-1 ${
                      isActive 
                        ? "bg-cyan-500 text-slate-950 font-bold shadow-sm ring-1 ring-cyan-300" 
                        : "bg-[#0e1628] text-slate-400 hover:text-white border border-slate-800"
                    }`}
                  >
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="space-y-2.5 text-xs">
            {pipelineData
              .filter((d) => {
                if (filterStage === "ALL") return true;
                if (filterStage === "Proposal") return d.stage?.includes("Proposal");
                if (filterStage === "Negotiation") return d.stage?.includes("Negotiation");
                if (filterStage === "HighConfidence") return parseInt(d.prob) >= 60;
                return true;
              })
              .map((d, idx) => (
              <div 
                key={d.id || idx} 
                onClick={() => setSelectedDeal(d)}
                className="p-3 bg-[#0e1628] rounded-xl border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition cursor-pointer group space-y-1.5 shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white group-hover:text-cyan-300 transition-colors">{d.name}</span>
                  <span className="text-emerald-400 font-bold font-mono">₹ {d.value} Cr</span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
                  <span>Stage: <strong className="text-slate-200">{d.stage}</strong></span>
                  <span className="text-blue-400 font-bold">{d.prob} close prob</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- DEAL DOSSIER MODAL --- */}
      {selectedDeal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedDeal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-cyan-950/60 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">{selectedDeal.name}</h3>
                  <p className="text-xs text-slate-400">Owner: {selectedDeal.owner || "Arun Kumar"} • Location: {selectedDeal.location || "Tamil Nadu"}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedDeal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Contract Value</span>
                  <span className="font-mono text-emerald-400 text-base font-bold">₹ {selectedDeal.value} Cr</span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Win Probability</span>
                  <span className="font-mono text-blue-400 text-base font-bold">{selectedDeal.prob}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#090E1A] border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Scope & Commercial Intel</span>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {selectedDeal.notes || "Commercial project bid in final negotiation. Client has approved BoQ structural estimates."}
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setSelectedDeal(null)}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold transition cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- KPI AUDIT MODAL --- */}
      {activeKpiModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveKpiModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-violet-500/30 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl shadow-violet-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "PIPELINE" && "Total Pipeline Deals Audit"}
                    {activeKpiModal === "WEIGHTED" && "Weighted Value Valuation Audit"}
                    {activeKpiModal === "ACTIVE" && "Active Commercial Deals Register"}
                    {activeKpiModal === "TARGET" && "Quarterly Revenue Target Ledger"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">BuildWell Constructions Ltd</strong> MySQL database
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveKpiModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {pipelineData.map((d, idx) => (
                <div
                  key={d.id || idx}
                  onClick={() => setSelectedDeal(d)}
                  className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-violet-500/50 hover:bg-[#14233e] transition cursor-pointer group flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{d.name}</div>
                      <div className="text-[10px] text-slate-500">Owner: {d.owner || "Arun Kumar"} • Stage: {d.stage}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400 block">₹ {d.value} Cr</span>
                    <span className="text-[10px] text-blue-400 font-mono">Win Probability: {d.prob}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Deals likely to close this month", "Owner performance forecast", "Target gap analysis"]} />
    </div>
  );
}
