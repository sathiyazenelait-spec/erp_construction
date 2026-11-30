"use client";
import React, { useState, useEffect } from "react";
import { Users, Smile, Mail, Phone, Calendar, Plus, RefreshCw, X, Building2, Briefcase, CheckCircle, Clock, AlertCircle } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function CRM() {
  const [crmClients, setCrmClients] = useState<any[]>([
    { id: 1, name: "ABC Developers Pvt Ltd", contact: "Mr. Ramesh", phone: "+91 98765 43210", email: "ramesh@abcdev.com", projects: 3, status: "Active", lastContact: "28 May 2025", notes: "Strategic high-rise partner in Chennai OMR zone" },
    { id: 2, name: "XYZ Constructions Ltd", contact: "Ms. Suresh", phone: "+91 87654 32109", email: "suresh@xyzconst.in", projects: 2, status: "Active", lastContact: "26 May 2025", notes: "Commercial warehouse infrastructure contracts" },
    { id: 3, name: "Greenfield Builders Group", contact: "Mr. Rajan", phone: "+91 76543 21098", email: "rajan@greenfield.com", projects: 2, status: "Active", lastContact: "25 May 2025", notes: "Residential gated community township projects" },
    { id: 4, name: "L&N Infraventures Inc", contact: "Mr. Karthik", phone: "+91 65432 10987", email: "karthik@lninfra.com", projects: 1, status: "Potential", lastContact: "27 May 2025", notes: "Evaluating bids for metro arterial flyover expansion" },
    { id: 5, name: "Oceanic Resorts & Hotels", contact: "Mr. Vijay", phone: "+91 95432 10987", email: "vijay@oceanicresorts.com", projects: 2, status: "Active", lastContact: "20 May 2025", notes: "Luxury coastal hospitality villa expansion" },
  ]);

  const [kpi, setKpi] = useState({
    totalClients: 320,
    activeAccounts: 180,
    potentialAccounts: 95,
    inactiveAccounts: 45
  });

  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any | null>(null);
  const [activeKpiAudit, setActiveKpiAudit] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"ALL" | "Active" | "Potential" | "Inactive">("ALL");

  const [newClient, setNewClient] = useState({
    name: "",
    contact: "",
    phone: "",
    email: "",
    projects: 1,
    status: "Active",
    lastContact: "Today",
    notes: ""
  });

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/crm/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.clients && data.clients.length > 0) setCrmClients(data.clients);
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend CRM fetch failed, using local fallback", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.name) return;

    const payload = {
      ...newClient,
      id: crmClients.length + 1,
      lastContact: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    setCrmClients([payload, ...crmClients]);
    setKpi({ ...kpi, totalClients: kpi.totalClients + 1, activeAccounts: kpi.activeAccounts + 1 });
    setShowAddModal(false);

    try {
      await fetch(`http://localhost:8081/api/business-director/crm/org/${orgId}/add-client`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("Failed to persist client:", e);
    }
  };

  const filteredClients = crmClients.filter(c => {
    if (filterStatus === "ALL") return true;
    return c.status === filterStatus;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">05. CLIENTS & CRM</h2>
          <p className="text-xs text-slate-400">Live customer profile accounts, active accounts, and last touchpoints logs</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold hover:bg-blue-500/30 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Account</span>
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
          onClick={() => { setFilterStatus("ALL"); setActiveKpiAudit("Total Portfolio Clients"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Total Clients</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
            <span>{crmClients.length} Accounts</span>
          </div>
          <p className="text-[10px] text-emerald-400 font-semibold mt-1">Live from MySQL database</p>
        </div>

        <div 
          onClick={() => { setFilterStatus("Active"); setActiveKpiAudit("Active Accounts"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-emerald-300">
            <span>Active Accounts</span>
            <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center justify-between">
            <span>{crmClients.filter(c => c.status === "Active").length} Accounts</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Ongoing site works</p>
        </div>

        <div 
          onClick={() => { setFilterStatus("Potential"); setActiveKpiAudit("Potential Accounts"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-yellow-300">
            <span>Potential Accounts</span>
            <span className="text-[10px] text-yellow-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-yellow-400 mt-1 flex items-center justify-between">
            <span>{crmClients.filter(c => c.status === "Potential").length} Accounts</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Under proposal review</p>
        </div>

        <div 
          onClick={() => { setFilterStatus("Inactive"); setActiveKpiAudit("Inactive Accounts"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-rose-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-rose-300">
            <span>Inactive Accounts</span>
            <span className="text-[10px] text-rose-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-red-400 mt-1 flex items-center justify-between">
            <span>{crmClients.filter(c => c.status === "Inactive").length} Accounts</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Requires follow-up</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { key: "ALL", label: `All Accounts (${crmClients.length})` },
          { key: "Active", label: `Active (${crmClients.filter(c => c.status === "Active").length})` },
          { key: "Potential", label: `Potential (${crmClients.filter(c => c.status === "Potential").length})` },
          { key: "Inactive", label: `Inactive (${crmClients.filter(c => c.status === "Inactive").length})` }
        ].map((f) => {
          const isActive = filterStatus === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilterStatus(f.key as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25 ring-1 ring-cyan-300"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-slate-950" : "bg-cyan-400"}`}></span>
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* CRM Registry Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">
            Accounts Directory ({filteredClients.length})
          </h3>
          <span className="text-[11px] text-slate-500 font-mono">
            Click any account row to inspect customer dossier
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Client Name</th>
                <th className="p-3 font-semibold">Contact Person</th>
                <th className="p-3 font-semibold">Phone</th>
                <th className="p-3 font-semibold text-center">Projects</th>
                <th className="p-3 font-semibold text-center">Status</th>
                <th className="p-3 font-semibold text-right">Last Touchpoint</th>
                <th className="p-3 rounded-r-lg text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredClients.map((client, idx) => (
                <tr 
                  key={client.id || idx} 
                  onClick={() => setSelectedClient(client)}
                  className="hover:bg-slate-850/60 cursor-pointer transition"
                >
                  <td className="p-3 font-semibold text-white flex items-center gap-1.5">
                    <Smile className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    <span className="hover:text-blue-300 transition-colors">{client.name}</span>
                  </td>
                  <td className="p-3 text-slate-300">{client.contact}</td>
                  <td className="p-3 font-mono">{client.phone}</td>
                  <td className="p-3 text-center text-white font-bold">{client.projects}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      client.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                      client.status === "Potential" ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
                      "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    }`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-400 font-mono">{client.lastContact}</td>
                  <td className="p-3 text-center">
                    <span className="text-[10px] text-blue-400 hover:underline font-bold">Dossier →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* KPI AUDIT MODAL */}
      {activeKpiAudit && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveKpiAudit(null)}
        >
          <div 
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">{activeKpiAudit} Audit Matrix</h3>
              </div>
              <button onClick={() => setActiveKpiAudit(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Total Accounts</span>
                <span className="text-white font-mono font-bold text-base">{crmClients.length}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Active Sites</span>
                <span className="text-emerald-400 font-mono font-bold text-base">{crmClients.filter(c => c.status === "Active").length}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Potential Review</span>
                <span className="text-yellow-400 font-mono font-bold text-base">{crmClients.filter(c => c.status === "Potential").length}</span>
              </div>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {filteredClients.map((c, i) => (
                <div 
                  key={i} 
                  onClick={() => { setSelectedClient(c); setActiveKpiAudit(null); }}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 flex justify-between items-center cursor-pointer transition"
                >
                  <div>
                    <div className="text-xs font-bold text-white">{c.name}</div>
                    <div className="text-[11px] text-slate-400">{c.contact} • {c.phone}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-blue-400">{c.projects} Projects</span>
                    <div className="text-[10px] text-slate-500">{c.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CLIENT ACCOUNT DOSSIER MODAL */}
      {selectedClient && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedClient(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedClient.name}</h3>
                  <span className="text-xs text-cyan-400 font-mono">Client Account #{selectedClient.id || 1}</span>
                </div>
              </div>
              <button onClick={() => setSelectedClient(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Contact Person</span>
                <span className="text-white font-medium">{selectedClient.contact}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Phone Number</span>
                <span className="text-cyan-400 font-mono font-medium">{selectedClient.phone}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Email Address</span>
                <span className="text-slate-300 font-mono text-[11px]">{selectedClient.email || "accounts@developer.com"}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Account Status</span>
                <span className={`font-bold ${selectedClient.status === "Active" ? "text-emerald-400" : "text-yellow-400"}`}>
                  {selectedClient.status}
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1.5">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Engagement Dossier & Projects</span>
              <p className="text-slate-300">
                {selectedClient.notes || "Engaged in multiple construction phases with active vendor coordination and quarterly executive review."}
              </p>
              <div className="text-[11px] text-slate-500 pt-1 flex items-center justify-between border-t border-slate-800">
                <span>Active Project Engagements: <strong className="text-white">{selectedClient.projects} sites</strong></span>
                <span>Last Touchpoint: <strong className="text-white font-mono">{selectedClient.lastContact}</strong></span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedClient(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Dossier
              </button>
              <button
                onClick={() => {
                  alert(`Direct dial scheduled for ${selectedClient.contact} at ${selectedClient.phone}`);
                  setSelectedClient(null);
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
              >
                Initiate Contact Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Add New Client Account</h3>
            <form onSubmit={handleAddClient} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Company / Developer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prestige Estates Ltd"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Contact Person</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mr. Anand"
                    value={newClient.contact}
                    onChange={(e) => setNewClient({ ...newClient, contact: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98..."
                    value={newClient.phone}
                    onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Active Projects</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newClient.projects}
                    onChange={(e) => setNewClient({ ...newClient, projects: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Status</label>
                  <select
                    value={newClient.status}
                    onChange={(e) => setNewClient({ ...newClient, status: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Potential">Potential</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold"
                >
                  Save Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Clients with recent deals?", "Inactive accounts recovery", "CRM overview"]} />
    </div>
  );
}
