"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { ArrowUpFromLine, Users, BellRing, RefreshCw, Plus, X, CheckCircle2, Send, Building2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function Receivables() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [orgId, setOrgId] = useState<number>(1);
  const [receivables, setReceivables] = useState<any[]>([]);
  const [selectedTx, setSelectedTx] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"ALL" | "Overdue" | "Pending" | "Paid">("ALL");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTx, setNewTx] = useState({
    party: "",
    amount: "",
    dueDate: "",
    status: "Pending"
  });

  const agingData = [
    { range: "0-30 Days", amount: 2.8 },
    { range: "31-60 Days", amount: 1.5 },
    { range: "61-90 Days", amount: 0.9 },
    { range: "90+ Days", amount: 0.4 },
  ];

  const formatAmount = (val: any) => {
    const amount = Number(val);
    if (isNaN(amount)) return val;
    if (amount >= 10000000) {
      return "₹" + (amount / 10000000).toFixed(1) + " Cr";
    }
    if (amount >= 100000) {
      return "₹" + (amount / 100000).toFixed(0) + " L";
    }
    return "₹" + amount.toLocaleString();
  };

  const loadData = async () => {
    const s = getSession();
    const currentOrgId = s?.organizationId || 1;
    setOrgId(currentOrgId);
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/transactions/org/${currentOrgId}?type=Receivable`, { headers });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list)) {
          setReceivables(list);
        }
      }
    } catch (e) {
      console.error("Error loading receivables:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (txId: number, status: string) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/transactions/${txId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setReceivables(prev => prev.map(t => t.id === txId ? { ...t, status } : t));
        if (selectedTx && selectedTx.id === txId) {
          setSelectedTx((prev: any) => ({ ...prev, status }));
        }
      }
    } catch (e) {
      console.error("Error updating receivable status:", e);
    }
  };

  const handleCreateReceivable = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const payload = {
      party: newTx.party,
      type: "Receivable",
      amount: parseFloat(newTx.amount) || 0,
      dueDate: newTx.dueDate,
      status: newTx.status,
      organizationId: orgId
    };

    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        setReceivables(prev => [created, ...prev]);
        setShowAddModal(false);
        setNewTx({ party: "", amount: "", dueDate: "", status: "Pending" });
      }
    } catch (e) {
      console.error("Error creating receivable:", e);
    }
  };

  const filtered = receivables.filter(r => {
    if (filterStatus === "ALL") return true;
    return r.status === filterStatus;
  });

  const totalOutstanding = receivables.filter(r => r.status !== "Paid").reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
  const activeClientsCount = new Set(receivables.map(r => r.party)).size;
  const overdueTotal = receivables.filter(r => r.status === "Overdue").reduce((acc, r) => acc + (Number(r.amount) || 0), 0);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-emerald-400" />
        Loading Accounts Receivables from MySQL...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <ArrowUpFromLine className="h-5 w-5 text-emerald-400" />
            RECEIVABLES (AR)
          </h2>
          <p className="text-xs text-slate-400">
            Manage pending client receipts, invoice payment progress, aging accounts, and collections • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Receivable</span>
          </button>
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

      {/* Dynamic KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setActiveKpiModal("Total Outstanding")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-110 transition-transform">
              <ArrowUpFromLine className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-emerald-300 transition-colors">Total Outstanding</div>
              <div className="text-xl font-bold text-white mt-0.5">{formatAmount(totalOutstanding)}</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("Active Debtors")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-blue-300 transition-colors">Active Debtors</div>
              <div className="text-xl font-bold text-white mt-0.5">{activeClientsCount} Clients</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("Overdue Receivables")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 text-amber-400 grid place-items-center group-hover:scale-110 transition-transform">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-amber-300 transition-colors">Overdue (60+ Days)</div>
              <div className="text-xl font-bold text-amber-400 mt-0.5">{formatAmount(overdueTotal)}</div>
            </div>
          </div>
          <span className="text-[10px] text-amber-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Receivables Aging Analysis */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-1 shadow-lg">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Receivables Aging Analysis</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agingData} layout="vertical" margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <XAxis type="number" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis dataKey="range" type="category" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Bar dataKey="amount" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Outstanding Table with Dynamic Filters */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Client Wise Outstanding Details ({filtered.length})</h3>
              <p className="text-[11px] text-slate-400">Click any receivable to inspect contract milestone and trigger settlement</p>
            </div>
            <div className="flex items-center gap-1.5">
              {(["ALL", "Overdue", "Pending", "Paid"] as const).map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    filterStatus === st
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
                  <th className="pb-2">Client Name</th>
                  <th className="pb-2">Outstanding</th>
                  <th className="pb-2">Due Date / Aging</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filtered.map((r, idx) => (
                  <tr 
                    key={r.id || idx}
                    onClick={() => setSelectedTx(r)}
                    className="hover:bg-slate-800/40 cursor-pointer transition group"
                  >
                    <td className="py-3 font-medium text-slate-200 group-hover:text-cyan-300 transition">{r.party}</td>
                    <td className="text-emerald-400 font-bold font-mono">{formatAmount(r.amount)}</td>
                    <td className={r.status === "Overdue" ? "text-amber-400 font-medium" : "text-slate-400"}>{r.dueDate}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        r.status === "Paid" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                        r.status === "Overdue" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                        "bg-blue-500/10 text-blue-400 border-blue-500/30"
                      }`}>
                        {r.status}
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
      </div>

      <AIAssistantBar suggestions={["Create collection reminder letter template", "Who has the longest outstanding balance?", "Forecast incoming AR for June"]} />

      {/* --- RECEIVABLE DOSSIER MODAL --- */}
      {selectedTx && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedTx(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <ArrowUpFromLine className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedTx.party}</h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Invoice #{selectedTx.txId || selectedTx.id}</span>
                </div>
              </div>
              <button onClick={() => setSelectedTx(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Outstanding Claim</span>
                <span className="text-emerald-400 font-bold font-mono text-base block mt-0.5">{formatAmount(selectedTx.amount)}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Payment Due Date</span>
                <span className="text-white font-mono block mt-1">{selectedTx.dueDate}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Account Classification:</span>
                <span className="text-slate-200 font-medium">Certified Progress Billing</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Payment Status:</span>
                <span className="font-bold text-cyan-400">{selectedTx.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Statutory GST & TDS:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Reconciled
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              <div className="flex gap-2">
                {selectedTx.status !== "Paid" ? (
                  <button
                    onClick={() => handleUpdateStatus(selectedTx.id, "Paid")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark As Collected</span>
                  </button>
                ) : (
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Collected & Deposited
                  </span>
                )}
                {selectedTx.status !== "Paid" && (
                  <button
                    onClick={() => alert(`Official Payment Demand Notice sent to ${selectedTx.party}`)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Reminder</span>
                  </button>
                )}
              </div>
              <button 
                onClick={() => setSelectedTx(null)} 
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- ADD RECEIVABLE MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create Accounts Receivable</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateReceivable} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Client Developer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prestige Estates Ltd"
                  value={newTx.party}
                  onChange={(e) => setNewTx({ ...newTx, party: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Amount (in ₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 2500000"
                    value={newTx.amount}
                    onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Due Date</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 30 Jun 2026"
                    value={newTx.dueDate}
                    onChange={(e) => setNewTx({ ...newTx, dueDate: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Status</label>
                <select
                  value={newTx.status}
                  onChange={(e) => setNewTx({ ...newTx, status: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Overdue">Overdue</option>
                  <option value="Paid">Paid</option>
                </select>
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
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold cursor-pointer"
                >
                  Save to MySQL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
