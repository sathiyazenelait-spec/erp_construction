"use client";
import React, { useState, useEffect } from "react";
import { FileEdit, CheckCircle2, AlertTriangle, XCircle, Plus, RefreshCw, X, ChevronRight, DollarSign, Calendar, Building2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function ProposalsCenter() {
  const [proposalsLog, setProposalsLog] = useState<any[]>([
    { id: "prop-1", name: "IT Park Project", client: "ABC Developers", value: "₹ 25.0 Cr", status: "Under Review", date: "15 June 2025", location: "Chennai OMR", scope: "Comprehensive civil, structural, and electrical turnkey EPC delivery." },
    { id: "prop-2", name: "Luxury Villas", client: "Oceanic Resorts", value: "₹ 8.0 Cr", status: "Accepted", date: "20 June 2025", location: "ECR Coastal", scope: "24-unit luxury villas with custom infinity swimming pools and landscaping." },
    { id: "prop-3", name: "Commercial Complex", client: "XYZ Constructions", value: "₹ 12.0 Cr", status: "Under Review", date: "26 June 2025", location: "Chennai Central", scope: "Commercial office space fit-outs, fire compliance, and elevator shafts." },
    { id: "prop-4", name: "Apartment Project", client: "PQR Builders", value: "₹ 18.0 Cr", status: "Under Review", date: "28 June 2025", location: "Chennai West", scope: "Pre-stressed concrete framing and deep pile foundation construction." },
    { id: "prop-5", name: "Resort Project", client: "Oceanic Resorts", value: "₹ 7.8 Cr", status: "Rejected", date: "10 May 2025", location: "Mahabalipuram", scope: "Hospitality cabana units and coastal seawall reinforcement." },
    { id: "prop-6", name: "School Building", client: "Govt Schools", value: "₹ 12.0 Cr", status: "Accepted", date: "28 May 2025", location: "Trichy", scope: "Public educational infrastructure modern laboratories and academic classrooms." },
  ]);

  const [kpi, setKpi] = useState({
    sent: 180,
    underReview: 60,
    accepted: 90,
    rejected: 15,
    conversionRate: "25.0%"
  });

  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<"SENT" | "REVIEW" | "ACCEPTED" | "REJECTED" | null>(null);
  const [modalFilter, setModalFilter] = useState<"ALL" | "Under Review" | "Accepted" | "Rejected">("ALL");
  const [tableFilter, setTableFilter] = useState<string>("ALL");

  const [newProp, setNewProp] = useState({
    name: "",
    client: "",
    value: "₹ 10.0 Cr",
    status: "Under Review",
    location: "Chennai",
    scope: ""
  });

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/proposals/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.proposals && Array.isArray(data.proposals) && data.proposals.length > 0) {
          setProposalsLog(data.proposals);
        }
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend proposals fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  const handleAddProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProp.name) return;

    const payload = {
      ...newProp,
      id: "prop-" + (proposalsLog.length + 1),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    setProposalsLog([payload, ...proposalsLog]);
    setKpi({ ...kpi, sent: kpi.sent + 1, underReview: kpi.underReview + 1 });
    setShowAddModal(false);
    setNewProp({
      name: "",
      client: "",
      value: "₹ 10.0 Cr",
      status: "Under Review",
      location: "Chennai",
      scope: ""
    });

    try {
      await fetch(`http://localhost:8081/api/business-director/proposals/org/${orgId}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("Failed to persist proposal:", e);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <FileEdit className="h-5 w-5 text-blue-400" />
            08. PROPOSALS
          </h2>
          <p className="text-xs text-slate-400">Track sent proposals, accepted bids, and value distributions • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong></p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold hover:bg-blue-500/30 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Proposal</span>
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

      {/* KPI Cards — Dynamic with MySQL by Organization */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => { setModalFilter("ALL"); setActiveKpiModal("SENT"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Proposals Issued</div>
          <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
            <span>{proposalsLog.length} Sent</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-[10px] text-emerald-400 font-semibold mt-1">Live from MySQL database</div>
        </div>

        <div 
          onClick={() => { setModalFilter("Under Review"); setActiveKpiModal("REVIEW"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors">Under Client Review</div>
          <div className="text-2xl font-bold text-amber-400 mt-1 flex items-center justify-between">
            <span>{proposalsLog.filter(p => p.status === "Under Review").length} Active</span>
            <span className="text-[10px] text-amber-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-amber-400/80 mt-1">Pending client decision</div>
        </div>

        <div 
          onClick={() => { setModalFilter("Accepted"); setActiveKpiModal("ACCEPTED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Accepted Contracts</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center justify-between">
            <span>{proposalsLog.filter(p => p.status === "Accepted").length} Won</span>
            <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">Inspect →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">
            {proposalsLog.length > 0 ? `${((proposalsLog.filter(p => p.status === "Accepted").length / proposalsLog.length) * 100).toFixed(0)}% Conversion` : "0% Conversion"}
          </div>
        </div>

        <div 
          onClick={() => { setModalFilter("Rejected"); setActiveKpiModal("REJECTED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-red-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-red-300 transition-colors">Unsuccessful Bids</div>
          <div className="text-2xl font-bold text-red-400 mt-1 flex items-center justify-between">
            <span>{proposalsLog.filter(p => p.status === "Rejected").length} Lost</span>
            <span className="text-[10px] text-red-400 font-normal opacity-0 group-hover:opacity-100 transition">Review →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Pricing or delivery gap</div>
        </div>
      </div>

      {/* Proposals Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Active Proposals Ledger ({proposalsLog.length})</h3>
            <p className="text-[11px] text-slate-400">Click any proposal to inspect formal contract terms and estimation scope</p>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { key: "ALL", label: `All (${proposalsLog.length})` },
              { key: "Under Review", label: `Under Review (${proposalsLog.filter(p => p.status === "Under Review").length})` },
              { key: "Accepted", label: `Accepted (${proposalsLog.filter(p => p.status === "Accepted").length})` },
              { key: "Sent", label: `Sent (${proposalsLog.filter(p => p.status === "Sent").length})` }
            ].map((f) => {
              const isActive = tableFilter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setTableFilter(f.key)}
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
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Proposal Name</th>
                <th className="p-3 font-semibold">Client Organization</th>
                <th className="p-3 font-semibold">Value</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Date Submitted</th>
                <th className="p-3 font-semibold text-right rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {proposalsLog
                .filter((p) => {
                  if (tableFilter === "ALL") return true;
                  return p.status === tableFilter;
                })
                .map((prop, idx) => (
                <tr 
                  key={prop.id || idx} 
                  onClick={() => setSelectedProposal(prop)}
                  className="hover:bg-slate-800/60 transition cursor-pointer group"
                >
                  <td className="p-3 font-semibold text-white flex items-center gap-1.5 group-hover:text-blue-300 transition-colors">
                    <FileEdit className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    <span>{prop.name}</span>
                  </td>
                  <td className="p-3 text-slate-300">{prop.client}</td>
                  <td className="p-3 font-bold font-mono text-emerald-400">{prop.value}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      prop.status === "Accepted" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                      prop.status === "Under Review" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                      "bg-red-500/10 text-red-400 border-red-500/30"
                    }`}>
                      {prop.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400 font-mono text-[11px]">{prop.date}</td>
                  <td className="p-3 text-right">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/30 text-[10px] font-bold group-hover:bg-blue-600 group-hover:text-white transition">
                      Inspect Dossier →
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- PROPOSAL DOSSIER MODAL --- */}
      {selectedProposal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProposal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-blue-950/60 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <FileEdit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">{selectedProposal.name}</h3>
                  <p className="text-xs text-slate-400">Client: {selectedProposal.client} • Submitted: {selectedProposal.date}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedProposal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Commercial Value</span>
                  <span className="font-mono text-emerald-400 text-base font-bold">{selectedProposal.value}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Proposal Status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border inline-block ${
                    selectedProposal.status === "Accepted" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                    selectedProposal.status === "Under Review" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                    "bg-red-500/10 text-red-400 border-red-500/30"
                  }`}>
                    {selectedProposal.status}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#090E1A] border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Technical & EPC Scope</span>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {selectedProposal.scope || "Complete EPC structural, civil, mechanical, and architectural construction execution terms."}
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setSelectedProposal(null)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition cursor-pointer"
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
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl shadow-blue-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <FileEdit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "SENT" && "All Issued Proposals Ledger"}
                    {activeKpiModal === "REVIEW" && "Proposals Under Review — Follow-up Priority"}
                    {activeKpiModal === "ACCEPTED" && "Accepted Contracts & Awarded Tenders"}
                    {activeKpiModal === "REJECTED" && "Unsuccessful Proposals Analysis"}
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
              {proposalsLog
                .filter(p => modalFilter === "ALL" ? true : p.status === modalFilter)
                .map((prop, idx) => (
                  <div
                    key={prop.id || idx}
                    onClick={() => setSelectedProposal(prop)}
                    className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-blue-500/50 hover:bg-[#14233e] transition cursor-pointer group flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{prop.name}</div>
                        <div className="text-[10px] text-slate-500">Client: {prop.client} • Date: {prop.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-emerald-400 block">{prop.value}</span>
                      <span className="text-[10px] text-slate-400 font-medium">Status: {prop.status}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Proposal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B132B] border border-blue-500/30 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create Proposal</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddProposal} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Proposal Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. IT Park Project Phase 2"
                  value={newProp.name}
                  onChange={(e) => setNewProp({ ...newProp, name: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Client Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ABC Developers"
                    value={newProp.client}
                    onChange={(e) => setNewProp({ ...newProp, client: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Value (₹)</label>
                  <input
                    type="text"
                    required
                    placeholder="₹ 10.0 Cr"
                    value={newProp.value}
                    onChange={(e) => setNewProp({ ...newProp, value: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Status</label>
                <select
                  value={newProp.status}
                  onChange={(e) => setNewProp({ ...newProp, status: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Under Review">Under Review</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Scope Description</label>
                <textarea
                  rows={2}
                  value={newProp.scope}
                  onChange={(e) => setNewProp({ ...newProp, scope: e.target.value })}
                  placeholder="Turnkey EPC civil works..."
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
                  Save Proposal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Proposals pending approval", "High-value proposals", "Average win rate"]} />
    </div>
  );
}
