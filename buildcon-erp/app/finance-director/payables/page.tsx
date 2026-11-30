"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { ArrowDownToLine, Truck, AlertTriangle, RefreshCw, Plus, X, CheckSquare, CheckCircle2, Building2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function Payables() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [orgId, setOrgId] = useState<number>(1);
  const [payables, setPayables] = useState<any[]>([]);
  const [selectedTx, setSelectedTx] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"ALL" | "Pending" | "Approved" | "Paid">("ALL");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTx, setNewTx] = useState({
    party: "",
    amount: "",
    dueDate: "",
    status: "Pending"
  });

  const agingData = [
    { range: "0-15 Days", amount: 1.8 },
    { range: "16-30 Days", amount: 1.2 },
    { range: "31-45 Days", amount: 0.6 },
    { range: "45+ Days", amount: 0.3 },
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
      const res = await fetch(`http://localhost:8081/api/finance-director/transactions/org/${currentOrgId}?type=Payable`, { headers });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list)) {
          setPayables(list);
        }
      }
    } catch (e) {
      console.error("Error loading payables:", e);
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
        setPayables(prev => prev.map(t => t.id === txId ? { ...t, status } : t));
        if (selectedTx && selectedTx.id === txId) {
          setSelectedTx((prev: any) => ({ ...prev, status }));
        }
      }
    } catch (e) {
      console.error("Error updating payable status:", e);
    }
  };

  const handleCreatePayable = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const payload = {
      party: newTx.party,
      type: "Payable",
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
        setPayables(prev => [created, ...prev]);
        setShowAddModal(false);
        setNewTx({ party: "", amount: "", dueDate: "", status: "Pending" });
      }
    } catch (e) {
      console.error("Error creating payable:", e);
    }
  };

  const filtered = payables.filter(p => {
    if (filterStatus === "ALL") return true;
    return p.status === filterStatus;
  });

  const totalPayables = payables.filter(p => p.status !== "Paid").reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
  const activeVendorsCount = new Set(payables.map(p => p.party)).size;
  const urgentTotal = payables.filter(p => p.status === "Pending" || p.status === "Approved").reduce((acc, p) => acc + (Number(p.amount) || 0), 0);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-rose-400" />
        Loading Accounts Payables from MySQL...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <ArrowDownToLine className="h-5 w-5 text-rose-400" />
            PAYABLES (AP)
          </h2>
          <p className="text-xs text-slate-400">
            Track vendor obligations, subcontractor bill approvals, material payments, and payouts schedules • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/30 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Payable</span>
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
          onClick={() => setActiveKpiModal("Total Payables")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:scale-110 transition-transform">
              <ArrowDownToLine className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-rose-300 transition-colors">Total Payables</div>
              <div className="text-xl font-bold text-white mt-0.5">{formatAmount(totalPayables)}</div>
            </div>
          </div>
          <span className="text-[10px] text-rose-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("Active Vendors")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-blue-300 transition-colors">Active Vendors</div>
              <div className="text-xl font-bold text-white mt-0.5">{activeVendorsCount} Vendors</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("Urgent Obligations")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:scale-110 transition-transform">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-yellow-300 transition-colors">Pending Approval</div>
              <div className="text-xl font-bold text-amber-400 mt-0.5">{formatAmount(urgentTotal)}</div>
            </div>
          </div>
          <span className="text-[10px] text-amber-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Payables Aging */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-1 shadow-lg">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Payables Aging Analysis</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agingData} layout="vertical" margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <XAxis type="number" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis dataKey="range" type="category" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Bar dataKey="amount" fill="#F59E0B" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Outstanding Payables Table with Dynamic Filters */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Vendor Outstandings & Bills ({filtered.length})</h3>
              <p className="text-[11px] text-slate-400">Click any bill to inspect work order certification and authorize payout</p>
            </div>
            <div className="flex items-center gap-1.5">
              {(["ALL", "Pending", "Approved", "Paid"] as const).map(st => (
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
                  <th className="pb-2">Vendor Name</th>
                  <th className="pb-2">Amount Due</th>
                  <th className="pb-2">Due Date</th>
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
                    <td className="py-3 font-medium text-slate-200 group-hover:text-rose-400 transition">{r.party}</td>
                    <td className="text-rose-400 font-bold font-mono">{formatAmount(r.amount)}</td>
                    <td className="text-slate-400 font-semibold">{r.dueDate}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        r.status === "Paid" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                        r.status === "Approved" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                        "bg-amber-500/10 text-amber-400 border-amber-500/30"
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

      <AIAssistantBar suggestions={["Optimize payable terms", "When is the next bulk steel payment?", "Pending subcontractor bills"]} />

      {/* --- PAYABLE DOSSIER MODAL --- */}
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
                <ArrowDownToLine className="w-5 h-5 text-rose-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedTx.party}</h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Bill #{selectedTx.txId || selectedTx.id}</span>
                </div>
              </div>
              <button onClick={() => setSelectedTx(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Committed Bill Amount</span>
                <span className="text-rose-400 font-bold font-mono text-base block mt-0.5">{formatAmount(selectedTx.amount)}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Scheduled Payment Date</span>
                <span className="text-white font-mono block mt-1">{selectedTx.dueDate}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Trade Package:</span>
                <span className="text-slate-200 font-medium">Subcontractor Structural & Material Supply</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Authorization Status:</span>
                <span className="font-bold text-cyan-400">{selectedTx.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">TDS Deduction (2%):</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Reconciled & Deducted at Source
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              <div className="flex gap-2">
                {selectedTx.status === "Pending" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedTx.id, "Approved")}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>Authorize Payout</span>
                  </button>
                )}
                {selectedTx.status === "Approved" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedTx.id, "Paid")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Release RTGS</span>
                  </button>
                )}
                {selectedTx.status === "Paid" && (
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Payout Fully Settled
                  </span>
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

      {/* --- ADD PAYABLE MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0B132B] border border-rose-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create Accounts Payable</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreatePayable} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Vendor / Subcontractor Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UltraTech ReadyMix Corp"
                  value={newTx.party}
                  onChange={(e) => setNewTx({ ...newTx, party: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Amount Due (in ₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1850000"
                    value={newTx.amount}
                    onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Due Date</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 15 Jul 2026"
                    value={newTx.dueDate}
                    onChange={(e) => setNewTx({ ...newTx, dueDate: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Approval Status</label>
                <select
                  value={newTx.status}
                  onChange={(e) => setNewTx({ ...newTx, status: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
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
                  className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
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
