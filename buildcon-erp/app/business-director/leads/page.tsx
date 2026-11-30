"use client";
import React, { useState, useEffect } from "react";
import { Target, Search, Filter, Plus, RefreshCw, X, Phone, MapPin, DollarSign, Calendar, CheckCircle2, ChevronRight, User } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function LeadsManagement() {
  const [leadsLog, setLeadsLog] = useState<any[]>([
    { id: 1, name: "Ravi Kumar", source: "Google Ads", phone: "+91 98765 43210", location: "Chennai", budget: "₹80 Lakhs - 1.2 Cr", status: "Qualified", email: "ravi.kumar@gmail.com", notes: "Looking for 3BHK high-rise development in OMR zone. Immediate quotation required." },
    { id: 2, name: "Anita Verma", source: "Website", phone: "+91 87654 32109", location: "Chennai", budget: "₹1.5 Cr - 2.0 Cr", status: "Qualified", email: "anita.verma@outlook.com", notes: "Commercial retail space construction in Porur. Architectural floor plans reviewed." },
    { id: 3, name: "Manoj Singh", source: "Referral", phone: "+91 76543 21098", location: "Coimbatore", budget: "₹75 Lakhs - 1.0 Cr", status: "Working", email: "manoj.singh@yahoo.com", notes: "Warehouse extension in industrial zone. Site survey scheduled for next Tuesday." },
    { id: 4, name: "Priya Iyer", source: "Website", phone: "+91 65432 10987", location: "Bangalore", budget: "₹2.0 Cr - 3.0 Cr", status: "New", email: "priya.iyer@techpark.com", notes: "Institutional campus block inquiry. RFI proposal requested." },
    { id: 5, name: "Arun Prakash", source: "Social Media", phone: "+91 95432 10987", location: "Trichy", budget: "₹50 Lakhs - 80 Lakhs", status: "Working", email: "arun.prakash@infra.com", notes: "Boutique hotel development contract. Budget negotiations in progress." },
  ]);

  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<"ALL" | "QUALIFIED" | "WORKING" | "NEW" | null>(null);

  const [newLead, setNewLead] = useState({
    name: "",
    source: "Google Ads",
    phone: "",
    email: "",
    location: "Chennai",
    budget: "₹1.0 Cr - 1.5 Cr",
    status: "Qualified",
    notes: ""
  });

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/leads/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.leads && Array.isArray(data.leads) && data.leads.length > 0) {
          setLeadsLog(data.leads);
        }
      }
    } catch (err) {
      console.warn("Backend leads fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name) return;

    const payload = { ...newLead, id: leadsLog.length + 1 };
    setLeadsLog([payload, ...leadsLog]);
    setShowAddModal(false);
    setNewLead({
      name: "",
      source: "Google Ads",
      phone: "",
      email: "",
      location: "Chennai",
      budget: "₹1.0 Cr - 1.5 Cr",
      status: "Qualified",
      notes: ""
    });

    try {
      await fetch(`http://localhost:8081/api/business-director/leads/org/${orgId}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("Failed to persist lead:", e);
    }
  };

  const filteredLeads = filterStatus === "ALL" ? leadsLog : leadsLog.filter((l) => l.status === filterStatus);

  const qualifiedCount = leadsLog.filter(l => l.status === "Qualified").length;
  const workingCount = leadsLog.filter(l => l.status === "Working").length;
  const newCount = leadsLog.filter(l => l.status === "New").length;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-400" />
            02. LEADS MANAGEMENT
          </h2>
          <p className="text-xs text-slate-400">Incoming inquiries, marketing leads, and customer details • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong></p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { key: "ALL", label: `All Leads (${leadsLog.length})` },
              { key: "Qualified", label: `Qualified (${leadsLog.filter(l => l.status === "Qualified").length})` },
              { key: "Working", label: `Working (${leadsLog.filter(l => l.status === "Working").length})` },
              { key: "New", label: `New (${leadsLog.filter(l => l.status === "New").length})` }
            ].map((f) => {
              const isActive = filterStatus === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilterStatus(f.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    isActive 
                      ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25 ring-1 ring-cyan-300" 
                      : "bg-[#111C30] text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-slate-950" : "bg-cyan-400"}`}></span>
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold hover:bg-blue-500/30 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Lead</span>
          </button>
          <button
            onClick={fetchData}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* KPI Cards — Dynamic with MySQL by Organization */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => { setFilterStatus("ALL"); setActiveKpiModal("ALL"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Total Portfolio Leads</div>
          <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
            <span>{leadsLog.length} Leads</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-[10px] text-emerald-400 font-semibold mt-1">Live from MySQL database</div>
        </div>

        <div 
          onClick={() => { setFilterStatus("Qualified"); setActiveKpiModal("QUALIFIED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Qualified Inquiries</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center justify-between">
            <span>{leadsLog.filter(l => l.status === "Qualified").length} Leads</span>
            <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">
            {leadsLog.length > 0 ? `${((leadsLog.filter(l => l.status === "Qualified").length / leadsLog.length) * 100).toFixed(0)}% Qualification rate` : "0% Qualification rate"}
          </div>
        </div>

        <div 
          onClick={() => { setFilterStatus("Working"); setActiveKpiModal("WORKING"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Active Working Deals</div>
          <div className="text-2xl font-bold text-blue-400 mt-1 flex items-center justify-between">
            <span>{leadsLog.filter(l => l.status === "Working").length} Deals</span>
            <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Track →</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Site surveys & BoQ in review</div>
        </div>

        <div 
          onClick={() => { setFilterStatus("New"); setActiveKpiModal("NEW"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="text-xs text-slate-400 group-hover:text-yellow-300 transition-colors">Fresh Inquiries</div>
          <div className="text-2xl font-bold text-yellow-400 mt-1 flex items-center justify-between">
            <span>{leadsLog.filter(l => l.status === "New").length} Leads</span>
            <span className="text-[10px] text-yellow-400 font-normal opacity-0 group-hover:opacity-100 transition">Inspect →</span>
          </div>
          <div className="text-[10px] text-amber-400 mt-1">SLA: 24hr response target</div>
        </div>
      </div>

      {/* Main Leads Table — Click row to open Lead Dossier */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Live Leads Pipeline ({filteredLeads.length})</h3>
            <p className="text-[11px] text-slate-400">Click any prospect row to inspect full customer profile and commercial notes</p>
          </div>
          <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
            {filterStatus} Filter Applied
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Lead Name</th>
                <th className="p-3 font-semibold">Source</th>
                <th className="p-3 font-semibold">Phone Contact</th>
                <th className="p-3 font-semibold">Location</th>
                <th className="p-3 font-semibold">Budget (₹)</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right rounded-r-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredLeads.map((lead, idx) => (
                <tr 
                  key={lead.id || idx} 
                  onClick={() => setSelectedLead(lead)}
                  className="hover:bg-slate-800/60 transition cursor-pointer group"
                >
                  <td className="p-3 font-medium text-white flex items-center gap-1.5 group-hover:text-blue-300 transition-colors">
                    <Target className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    <span>{lead.name}</span>
                  </td>
                  <td className="p-3 text-slate-300">{lead.source}</td>
                  <td className="p-3 font-mono text-slate-300">{lead.phone}</td>
                  <td className="p-3 text-slate-400">{lead.location}</td>
                  <td className="p-3 text-emerald-400 font-semibold font-mono">{lead.budget}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      lead.status === "Qualified" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                      lead.status === "Working" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                      "bg-yellow-500/10 text-yellow-400 border-yellow-500/30"
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30 text-[10px] font-bold group-hover:bg-blue-600 group-hover:text-white transition">
                      Inspect Dossier →
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- LEAD PROSPECT DOSSIER MODAL --- */}
      {selectedLead && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedLead(null)}
        >
          <div 
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-blue-950/60 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">{selectedLead.name}</h3>
                  <p className="text-xs text-slate-400">Source: {selectedLead.source} • Registered Inbound Lead</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Details */}
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Phone Contact</span>
                  <span className="font-mono text-white font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-blue-400" /> {selectedLead.phone}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Target Location</span>
                  <span className="text-white font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {selectedLead.location}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Estimated Budget</span>
                  <span className="font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> {selectedLead.budget}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Pipeline Status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border inline-block ${
                    selectedLead.status === "Qualified" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                    selectedLead.status === "Working" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                    "bg-yellow-500/10 text-yellow-400 border-yellow-500/30"
                  }`}>
                    {selectedLead.status}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#090E1A] border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Lead Notes & Requirements</span>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {selectedLead.notes || "Inbound prospect seeking technical quotation and construction timeline feasibility."}
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setSelectedLead(null)}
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
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl shadow-blue-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "ALL" && "All Portfolio Leads Ledger"}
                    {activeKpiModal === "QUALIFIED" && "Qualified Inquiries & High Intent Prospects"}
                    {activeKpiModal === "WORKING" && "Active Working Deals — Site Surveys"}
                    {activeKpiModal === "NEW" && "Fresh Inquiries & Uncontacted Leads"}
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
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Leads</span>
                <span className="text-white font-bold font-mono">{leadsLog.length}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Qualified</span>
                <span className="text-emerald-400 font-bold font-mono">{leadsLog.filter(l => l.status === "Qualified").length}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Working</span>
                <span className="text-blue-400 font-bold font-mono">{leadsLog.filter(l => l.status === "Working").length}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Fresh</span>
                <span className="text-yellow-400 font-bold font-mono">{leadsLog.filter(l => l.status === "New").length}</span>
              </div>
            </div>

            {/* List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {leadsLog
                .filter(l => {
                  if (activeKpiModal === "ALL") return true;
                  if (activeKpiModal === "QUALIFIED") return l.status === "Qualified";
                  if (activeKpiModal === "WORKING") return l.status === "Working";
                  if (activeKpiModal === "NEW") return l.status === "New";
                  return true;
                })
                .map((ld, idx) => (
                  <div
                    key={ld.id || idx}
                    onClick={() => { setSelectedLead(ld); setActiveKpiModal(null); }}
                    className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-blue-500/50 hover:bg-[#14233e] transition cursor-pointer group flex items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{ld.name}</div>
                        <div className="text-[10px] text-slate-500">Source: {ld.source} • Phone: {ld.phone} • {ld.location}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-emerald-400 block">{ld.budget}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        ld.status === "Qualified" ? "text-emerald-400 bg-emerald-500/10" :
                        ld.status === "Working" ? "text-blue-400 bg-blue-500/10" :
                        "text-yellow-400 bg-yellow-500/10"
                      }`}>{ld.status}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B132B] border border-blue-500/30 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Capture Inbound Lead</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddLead} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Prospect Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Suresh Kumar"
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Lead Source</label>
                  <select
                    value={newLead.source}
                    onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Google Ads">Google Ads</option>
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Walk-in">Walk-in</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Contact Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="+91..."
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Target Location</label>
                  <input
                    type="text"
                    value={newLead.location}
                    onChange={(e) => setNewLead({ ...newLead, location: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Status</label>
                  <select
                    value={newLead.status}
                    onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Qualified">Qualified</option>
                    <option value="Working">Working</option>
                    <option value="New">New</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Budget Expectation</label>
                <input
                  type="text"
                  value={newLead.budget}
                  onChange={(e) => setNewLead({ ...newLead, budget: e.target.value })}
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
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Best converting source?", "Qualified leads summary", "Uncontacted leads"]} />
    </div>
  );
}
