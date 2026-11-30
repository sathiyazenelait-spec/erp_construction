"use client";
import React, { useState, useEffect } from "react";
import { FileText, Trophy, Clock, CheckCircle2, AlertTriangle, Plus, RefreshCw, X, DollarSign, Calendar, ChevronRight, Award } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function TenderManagement() {
  const [tendersLog, setTendersLog] = useState<any[]>([
    { id: 1, name: "IT Park Phase - 2", value: "₹ 25.0 Cr", status: "Shortlisted", date: "15 June 2025", authority: "SIPCOT IT Directorate", location: "Siruseri IT Corridor", scope: "Grade-A IT park construction with underground stormwater retention." },
    { id: 2, name: "Govt School Building", value: "₹ 12.0 Cr", status: "Won", date: "28 May 2025", authority: "Public Works Department", location: "Trichy", scope: "Modern 4-storey educational facility with earthquake resistant RCC frame." },
    { id: 3, name: "Highway Rest Area - ECR", value: "₹ 8.0 Cr", status: "Participated", date: "25 May 2025", authority: "National Highways Authority", location: "ECR Scenic Highway", scope: "Service plaza amenities, fueling berths, and landscaping." },
    { id: 4, name: "Medical College - Madurai", value: "₹ 40.0 Cr", status: "Lost", date: "18 May 2025", authority: "Directorate of Medical Services", location: "Madurai South", scope: "Super-specialty medical campus and auditorium complex." },
    { id: 5, name: "Police Station - Coimbatore", value: "₹ 6.0 Cr", status: "Shortlisted", date: "02 June 2025", authority: "Police Housing Corporation", location: "Coimbatore North", scope: "Model police station building with armory and security monitoring cell." },
    { id: 6, name: "Bus Terminal - Salem", value: "₹ 16.0 Cr", status: "Won", date: "12 May 2025", authority: "Salem Municipal Corporation", location: "Salem Central", scope: "Multi-platform bus terminus with commercial concourse and passenger lounges." },
  ]);

  const [kpi, setKpi] = useState({
    totalTenders: 35,
    participated: "22 Bids",
    shortlisted: "8 Bids",
    won: "4 Won"
  });

  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedTender, setSelectedTender] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<"TOTAL" | "PARTICIPATED" | "SHORTLISTED" | "WON" | null>(null);
  const [modalFilter, setModalFilter] = useState<"ALL" | "Participated" | "Shortlisted" | "Won" | "Lost">("ALL");
  const [tableFilter, setTableFilter] = useState<string>("ALL");

  const [newTender, setNewTender] = useState({
    name: "",
    value: "₹ 15.0 Cr",
    status: "Participated",
    authority: "",
    location: "Chennai",
    scope: ""
  });

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/tenders/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.tenders && Array.isArray(data.tenders) && data.tenders.length > 0) {
          setTendersLog(data.tenders);
        }
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend tenders fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  const handleAddTender = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTender.name) return;

    const payload = {
      ...newTender,
      id: tendersLog.length + 1,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    setTendersLog([payload, ...tendersLog]);
    setKpi({ ...kpi, totalTenders: kpi.totalTenders + 1 });
    setShowAddModal(false);
    setNewTender({
      name: "",
      value: "₹ 15.0 Cr",
      status: "Participated",
      authority: "",
      location: "Chennai",
      scope: ""
    });

    try {
      await fetch(`http://localhost:8081/api/business-director/tenders/org/${orgId}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("Failed to persist tender:", e);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-400" />
            06. TENDERS & PROCUREMENT
          </h2>
          <p className="text-xs text-slate-400">Government & institutional e-procurement bids, technical evaluations, and contracts won • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong></p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold hover:bg-blue-500/30 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Tender Bid</span>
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
          onClick={() => { setModalFilter("ALL"); setActiveKpiModal("TOTAL"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-yellow-300 transition-colors">Total Tenders Tracked</div>
          <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
            <span>{tendersLog.length} Tenders</span>
            <span className="text-[10px] text-yellow-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Live e-procurement registry</div>
        </div>

        <div
          onClick={() => { setModalFilter("Participated"); setActiveKpiModal("PARTICIPATED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Bids Submitted</div>
          <div className="text-2xl font-bold text-blue-400 mt-1 flex items-center justify-between">
            <span>{tendersLog.filter(t => t.status === "Participated" || t.status === "Shortlisted" || t.status === "Won").length} Bids</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-blue-400/80 mt-1">{tendersLog.filter(t => t.status === "Participated").length} actively in bidding</div>
        </div>

        <div
          onClick={() => { setModalFilter("Shortlisted"); setActiveKpiModal("SHORTLISTED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors">Shortlisted L1 / L2</div>
          <div className="text-2xl font-bold text-amber-400 mt-1 flex items-center justify-between">
            <span>{tendersLog.filter(t => t.status === "Shortlisted").length} Bids</span>
            <span className="text-[10px] text-amber-400 font-normal opacity-0 group-hover:opacity-100 transition">Inspect →</span>
          </div>
          <div className="text-[10px] text-amber-400/80 mt-1">Commercial envelope stage</div>
        </div>

        <div
          onClick={() => { setModalFilter("Won"); setActiveKpiModal("WON"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Awarded Contracts</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center justify-between">
            <span>{tendersLog.filter(t => t.status === "Won").length} Won</span>
            <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">Wins →</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">LOA received & site work active</div>
        </div>
      </div>

      {/* Tenders Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Active Tender Bids ({tendersLog.length})</h3>
            <p className="text-[11px] text-slate-400">Click any tender bid to inspect EMD compliance, client authority, and valuation details</p>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { key: "ALL", label: `All (${tendersLog.length})` },
              { key: "Participated", label: `Participated (${tendersLog.filter(t => t.status === "Participated").length})` },
              { key: "Shortlisted", label: `Shortlisted (${tendersLog.filter(t => t.status === "Shortlisted").length})` },
              { key: "Won", label: `Won (${tendersLog.filter(t => t.status === "Won").length})` }
            ].map((f) => {
              const isActive = tableFilter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setTableFilter(f.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${isActive
                    ? "bg-yellow-500 text-slate-950 font-bold shadow-md shadow-yellow-500/25 ring-1 ring-yellow-300"
                    : "bg-[#0E1726] text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                    }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-slate-950" : "bg-yellow-400"}`}></span>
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
                <th className="p-3 font-semibold rounded-l-lg">Tender Name</th>
                <th className="p-3 font-semibold">Tendering Authority</th>
                <th className="p-3 font-semibold">Tender Value</th>
                <th className="p-3 font-semibold">Bid Status</th>
                <th className="p-3 font-semibold">Submission Date</th>
                <th className="p-3 font-semibold text-right rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {tendersLog
                .filter((t) => {
                  if (tableFilter === "ALL") return true;
                  return t.status === tableFilter;
                })
                .map((t, idx) => (
                  <tr
                    key={t.id || idx}
                    onClick={() => setSelectedTender(t)}
                    className="hover:bg-slate-800/60 transition cursor-pointer group"
                  >
                    <td className="p-3 font-semibold text-white flex items-center gap-1.5 group-hover:text-yellow-300 transition-colors">
                      <Trophy className="h-3.5 w-3.5 text-yellow-400 shrink-0" />
                      <span>{t.name}</span>
                    </td>
                    <td className="p-3 text-slate-300">{t.authority || "PWD / State Infrastructure"}</td>
                    <td className="p-3 font-bold font-mono text-emerald-400">{t.value}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${t.status === "Won" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                        t.status === "Shortlisted" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                          t.status === "Participated" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                            "bg-red-500/10 text-red-400 border-red-500/30"
                        }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400 font-mono text-[11px]">{t.date}</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-300 border border-yellow-500/30 text-[10px] font-bold group-hover:bg-yellow-500 group-hover:text-slate-950 transition">
                        Inspect Dossier →
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- TENDER DOSSIER MODAL --- */}
      {selectedTender && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedTender(null)}
        >
          <div
            className="bg-[#0B132B] border border-yellow-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-yellow-950/60 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">{selectedTender.name}</h3>
                  <p className="text-xs text-slate-400">Authority: {selectedTender.authority || "Government Infrastructure Directorate"}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTender(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Contract Valuation</span>
                  <span className="font-mono text-emerald-400 text-base font-bold">{selectedTender.value}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Evaluation Status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border inline-block ${selectedTender.status === "Won" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                    selectedTender.status === "Shortlisted" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                      selectedTender.status === "Participated" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                        "bg-red-500/10 text-red-400 border-red-500/30"
                    }`}>
                    {selectedTender.status}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#090E1A] border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Tender Scope & BoQ Compliance</span>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {selectedTender.scope || "Institutional government civil works contract with structural RCC framing and electrical installations."}
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setSelectedTender(null)}
                  className="px-4 py-2 rounded-xl bg-yellow-600 hover:bg-yellow-500 text-slate-950 font-bold transition cursor-pointer"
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
            className="bg-[#0B132B] border border-yellow-500/30 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl shadow-yellow-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "TOTAL" && "All Tracked Tenders Registry"}
                    {activeKpiModal === "PARTICIPATED" && "Submitted Bids Ledger — EMD & Technical Clearance"}
                    {activeKpiModal === "SHORTLISTED" && "Shortlisted Bids — Commercial Bid Evaluation"}
                    {activeKpiModal === "WON" && "Awarded Tenders & Contracts Won"}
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
              {tendersLog
                .filter(t => modalFilter === "ALL" ? true : t.status === modalFilter)
                .map((t, idx) => (
                  <div
                    key={t.id || idx}
                    onClick={() => setSelectedTender(t)}
                    className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-yellow-500/50 hover:bg-[#14233e] transition cursor-pointer group flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-yellow-300 transition-colors">{t.name}</div>
                        <div className="text-[10px] text-slate-500">Authority: {t.authority} • Date: {t.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-emerald-400 block">{t.value}</span>
                      <span className="text-[10px] text-slate-400 font-medium">Status: {t.status}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Tender Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B132B] border border-yellow-500/30 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create Tender Bid</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddTender} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Tender Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Highway Flyover Phase 3"
                  value={newTender.name}
                  onChange={(e) => setNewTender({ ...newTender, name: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Tendering Authority</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. NHAI / PWD"
                    value={newTender.authority}
                    onChange={(e) => setNewTender({ ...newTender, authority: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Tender Value (₹)</label>
                  <input
                    type="text"
                    required
                    placeholder="₹ 15.0 Cr"
                    value={newTender.value}
                    onChange={(e) => setNewTender({ ...newTender, value: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Status</label>
                <select
                  value={newTender.status}
                  onChange={(e) => setNewTender({ ...newTender, status: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Participated">Participated</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Won">Won</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Scope Description</label>
                <textarea
                  rows={2}
                  value={newTender.scope}
                  onChange={(e) => setNewTender({ ...newTender, scope: e.target.value })}
                  placeholder="Government civil engineering works..."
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
                  className="px-4 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-500 text-slate-950 font-bold cursor-pointer"
                >
                  Save Bid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Tenders pending submission", "Win probability by authority", "EMD capital requirements"]} />
    </div>
  );
}
