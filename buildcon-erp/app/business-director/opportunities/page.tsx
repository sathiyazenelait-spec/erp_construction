"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { FolderKanban, Star, Award, Plus, RefreshCw, X, DollarSign, Target, TrendingUp, CheckCircle2, ChevronRight, Building2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

export default function OpportunitiesOverview() {
  const [opportunitiesData, setOpportunitiesData] = useState<any[]>([
    { id: 1, p: "IT Park Project - Chennai", v: 20.0, w: 70, stage: "Proposal", client: "ABC Developers Pvt Ltd", location: "Chennai OMR", notes: "12-storey corporate IT office tower with green building IGBC Gold rating specifications." },
    { id: 2, p: "Villa Community - ECR", v: 8.0, w: 60, stage: "Negotiation", client: "Oceanic Resorts & Hotels", location: "ECR Coastal Scenic", notes: "24-unit luxury gated villa cluster with club house and seaside stormwater drainage system." },
    { id: 3, p: "Government School - Trichy", v: 15.0, w: 65, stage: "Proposal", client: "Tamil Nadu Education Infra", location: "Trichy Central", notes: "Public tender infrastructure with modern laboratory blocks and sports complex." },
    { id: 4, p: "Hospital Building - Madurai", v: 12.0, w: 40, stage: "Inquiry", client: "MedDesign Global", location: "Madurai Medical Hub", notes: "250-bed multi-specialty wing with HVAC isolation rooms and radiation therapy bunkers." },
  ]);

  const [kpi, setKpi] = useState({
    pipelineValue: "₹ 55.0 Cr",
    weightedValue: "₹ 35.8 Cr",
    avgWinRate: "58.7%"
  });

  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedOpp, setSelectedOpp] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<"PIPELINE" | "WEIGHTED" | "WIN_RATE" | null>(null);
  const [modalFilter, setModalFilter] = useState<"ALL" | "PROPOSAL" | "NEGOTIATION" | "INQUIRY">("ALL");
  const [tableFilter, setTableFilter] = useState<"ALL" | "Proposal" | "Negotiation" | "HighProb">("ALL");

  const [newOpp, setNewOpp] = useState({
    p: "",
    v: 10.0,
    w: 60,
    stage: "Proposal",
    client: "",
    location: "Chennai",
    notes: ""
  });

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/opportunities/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.opportunities && Array.isArray(data.opportunities) && data.opportunities.length > 0) {
          setOpportunitiesData(data.opportunities);
        }
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend opportunities fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  const handleAddOpp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOpp.p) return;

    const payload = { ...newOpp, id: opportunitiesData.length + 1 };
    setOpportunitiesData([payload, ...opportunitiesData]);
    setShowAddModal(false);
    setNewOpp({
      p: "",
      v: 10.0,
      w: 60,
      stage: "Proposal",
      client: "",
      location: "Chennai",
      notes: ""
    });

    try {
      await fetch(`http://localhost:8081/api/business-director/opportunities/org/${orgId}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("Failed to persist opportunity:", e);
    }
  };

  const dynPipelineVal = opportunitiesData.length > 0 
    ? `₹ ${opportunitiesData.reduce((acc, o) => acc + (parseFloat(o.v) || 0), 0).toFixed(1)} Cr`
    : kpi.pipelineValue;
  const dynWeightedVal = opportunitiesData.length > 0
    ? `₹ ${opportunitiesData.reduce((acc, o) => acc + ((parseFloat(o.v) || 0) * (parseFloat(o.w) || 0) / 100), 0).toFixed(1)} Cr`
    : kpi.weightedValue;
  const dynWinRate = opportunitiesData.length > 0
    ? `${(opportunitiesData.reduce((acc, o) => acc + (parseFloat(o.w) || 0), 0) / opportunitiesData.length).toFixed(1)}%`
    : kpi.avgWinRate;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-blue-400" />
            03. OPPORTUNITIES
          </h2>
          <p className="text-xs text-slate-400">
            Track incoming client deals, estimates, and win probability matrices • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold hover:bg-blue-500/30 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Deal</span>
          </button>
          <button
            onClick={fetchData}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* KPI Stats — Dynamic with MySQL by Organization */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => { setModalFilter("ALL"); setActiveKpiModal("PIPELINE"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Pipeline Opportunities</div>
          <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
            <span>{dynPipelineVal}</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">{opportunitiesData.length} Live deals in organization</div>
        </div>

        <div 
          onClick={() => { setModalFilter("ALL"); setActiveKpiModal("WEIGHTED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">Weighted Value</div>
          <div className="text-2xl font-bold text-blue-400 mt-1 flex items-center justify-between">
            <span>{dynWeightedVal}</span>
            <span className="text-[10px] text-cyan-400 font-normal opacity-0 group-hover:opacity-100 transition">Inspect →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Probability-adjusted revenue yield</div>
        </div>

        <div 
          onClick={() => { setModalFilter("ALL"); setActiveKpiModal("WIN_RATE"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Average Win Rate</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center justify-between">
            <span>{dynWinRate}</span>
            <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">Class-A Commercial conversion</div>
        </div>
      </div>

      {/* Opportunities List — Click row to open Dossier */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Pipeline Registry ({opportunitiesData.length})</h3>
            <p className="text-[11px] text-slate-400">Click any deal row to inspect full probability matrix and contract scope</p>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { key: "ALL", label: `All Deals (${opportunitiesData.length})` },
              { key: "Proposal", label: `Proposal (${opportunitiesData.filter(o => o.stage === "Proposal").length})` },
              { key: "Negotiation", label: `Negotiation (${opportunitiesData.filter(o => o.stage === "Negotiation").length})` },
              { key: "HighProb", label: `High Prob >60% (${opportunitiesData.filter(o => Number(o.w) >= 65).length})` }
            ].map((f) => {
              const isActive = tableFilter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setTableFilter(f.key as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    isActive 
                      ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25 ring-1 ring-cyan-300" 
                      : "bg-[#0E1726] text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-slate-950" : "bg-cyan-400"}`}></span>
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/80 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Opportunity Project</th>
                <th className="p-3 font-semibold">Stage</th>
                <th className="p-3 font-semibold text-right">Value (₹ Cr)</th>
                <th className="p-3 font-semibold text-center">Probability</th>
                <th className="p-3 font-semibold text-right">Weighted (₹ Cr)</th>
                <th className="p-3 font-semibold text-right rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {opportunitiesData
                .filter((op) => {
                  if (tableFilter === "ALL") return true;
                  if (tableFilter === "Proposal") return op.stage === "Proposal";
                  if (tableFilter === "Negotiation") return op.stage === "Negotiation";
                  if (tableFilter === "HighProb") return Number(op.w) >= 65;
                  return true;
                })
                .map((op, idx) => (
                <tr 
                  key={op.id || idx} 
                  onClick={() => setSelectedOpp(op)}
                  className="hover:bg-slate-800/60 transition cursor-pointer group"
                >
                  <td className="p-3 font-semibold text-white flex items-center gap-1.5 group-hover:text-cyan-300 transition-colors">
                    <FolderKanban className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    <span>{op.p}</span>
                  </td>
                  <td className="p-3 text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                      {op.stage}
                    </span>
                  </td>
                  <td className="p-3 font-bold text-right font-mono text-emerald-400">₹ {Number(op.v).toFixed(1)} Cr</td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold font-mono">
                      {op.w}%
                    </span>
                  </td>
                  <td className="p-3 font-bold text-right font-mono text-blue-400">
                    ₹ {((Number(op.v) * Number(op.w)) / 100).toFixed(1)} Cr
                  </td>
                  <td className="p-3 text-right">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                      Inspect Deal →
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- OPPORTUNITY DEAL DOSSIER MODAL --- */}
      {selectedOpp && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedOpp(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-cyan-950/60 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">{selectedOpp.p}</h3>
                  <p className="text-xs text-slate-400">Commercial Pipeline Opportunity • Stage: {selectedOpp.stage}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedOpp(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Details */}
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Contract Value</span>
                  <span className="font-mono text-emerald-400 text-base font-bold">
                    ₹ {Number(selectedOpp.v).toFixed(1)} Cr
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Weighted Close Value</span>
                  <span className="font-mono text-blue-400 text-base font-bold">
                    ₹ {((Number(selectedOpp.v) * Number(selectedOpp.w)) / 100).toFixed(1)} Cr
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Win Probability</span>
                  <span className="font-mono text-emerald-400 font-bold">{selectedOpp.w}%</span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Current Stage</span>
                  <span className="font-bold text-white">{selectedOpp.stage}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Location</span>
                  <span className="text-slate-300 font-medium">{selectedOpp.location || "Tamil Nadu"}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#090E1A] border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Deal Intelligence & Scope</span>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {selectedOpp.notes || "Commercial project bid in review. Client committee evaluating architectural and engineering compliance."}
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setSelectedOpp(null)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- KPI AUDIT MODAL DIALOG --- */}
      {activeKpiModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveKpiModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl shadow-cyan-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "PIPELINE" && "Pipeline Opportunities — Deal Valuation Matrix"}
                    {activeKpiModal === "WEIGHTED" && "Probability-Weighted Pipeline Audit"}
                    {activeKpiModal === "WIN_RATE" && "Win Probability & Conversion Analytics"}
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

            {/* Quick Metrics */}
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-3 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Pipeline Total</span>
                <span className="text-white font-bold font-mono">{dynPipelineVal}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Weighted Yield</span>
                <span className="text-blue-400 font-bold font-mono">{dynWeightedVal}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Average Win Rate</span>
                <span className="text-emerald-400 font-bold font-mono">{dynWinRate}</span>
              </div>
            </div>

            {/* List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {opportunitiesData.map((op, idx) => (
                <div
                  key={op.id || idx}
                  onClick={() => setSelectedOpp(op)}
                  className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition cursor-pointer group flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{op.p}</div>
                      <div className="text-[10px] text-slate-500">Stage: {op.stage} • Close Probability: {op.w}%</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400 block">₹ {Number(op.v).toFixed(1)} Cr</span>
                    <span className="text-[10px] text-blue-400 font-mono">Weighted: ₹ {((Number(op.v) * Number(op.w)) / 100).toFixed(1)} Cr</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Opportunity Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create New Opportunity</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddOpp} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Metro Extension Line B"
                  value={newOpp.p}
                  onChange={(e) => setNewOpp({ ...newOpp, p: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Value (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    required
                    value={newOpp.v}
                    onChange={(e) => setNewOpp({ ...newOpp, v: Number(e.target.value) })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Win Probability (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    required
                    value={newOpp.w}
                    onChange={(e) => setNewOpp({ ...newOpp, w: Number(e.target.value) })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Deal Stage</label>
                <select
                  value={newOpp.stage}
                  onChange={(e) => setNewOpp({ ...newOpp, stage: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Inquiry">Inquiry</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Contract Finalization">Contract Finalization</option>
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Location</label>
                <input
                  type="text"
                  value={newOpp.location}
                  onChange={(e) => setNewOpp({ ...newOpp, location: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer"
                >
                  Save Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Opportunities with high win probability", "Follow-up suggestions", "Pipeline overview"]} />
    </div>
  );
}
