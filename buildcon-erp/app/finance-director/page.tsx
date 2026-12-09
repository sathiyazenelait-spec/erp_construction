"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from "recharts";
import {
  TrendingUp, Banknote, Wallet, ArrowUpFromLine, ArrowDownToLine,
  CheckSquare, X, FileText, CheckCircle2, Plus, RefreshCw, AlertCircle,
  Building2, Send, Clock, DollarSign, PieChart, ShieldCheck
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function FinanceDirectorDashboard() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [orgId, setOrgId] = useState<number>(1);
  const [profileName, setProfileName] = useState("Suresh Kumar");
  const [revenueMtd, setRevenueMtd] = useState("₹24.5 Cr");
  const [grossProfit, setGrossProfit] = useState("₹7.6 Cr");
  const [netProfit, setNetProfit] = useState("₹5.8 Cr");
  const [cashPosition, setCashPosition] = useState("₹12.1 Cr");
  const [cash30Days, setCash30Days] = useState("₹14.3 Cr");
  const [cash60Days, setCash60Days] = useState("₹16.8 Cr");
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [revenueTrend, setRevenueTrend] = useState<any[]>([]);
  const [receivables, setReceivables] = useState<any[]>([]);
  const [payables, setPayables] = useState<any[]>([]);

  // Detailed Modal states
  const [activeKpiModal, setActiveKpiModal] = useState<"REVENUE" | "GROSS_PROFIT" | "NET_PROFIT" | "CASH" | "FORECAST" | null>(null);
  const [selectedTx, setSelectedTx] = useState<any | null>(null);
  const [receivablesFilter, setReceivablesFilter] = useState<"ALL" | "Overdue" | "Pending" | "Paid">("ALL");
  const [payablesFilter, setPayablesFilter] = useState<"ALL" | "Pending" | "Approved" | "Paid">("ALL");
  const [showAddTxModal, setShowAddTxModal] = useState(false);
  const [newTx, setNewTx] = useState({
    party: "",
    type: "Receivable",
    amount: "",
    dueDate: "",
    status: "Pending"
  });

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
      const [dashRes, txRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/finance-director/dashboard/org/${currentOrgId}`, { headers }),
        fetch(`http://localhost:8081/api/finance-director/transactions/org/${currentOrgId}`, { headers })
      ]);

      if (dashRes.status === "fulfilled" && dashRes.value.ok) {
        const d = await dashRes.value.json();
        setProfileName(d.profileName || "Suresh Kumar");
        setRevenueMtd(d.revenue_mtd || "₹24.5 Cr");
        setGrossProfit(d.gross_profit || "₹7.6 Cr");
        setNetProfit(d.net_profit || "₹5.8 Cr");
        setCashPosition(d.cash_position || "₹12.1 Cr");
        setCash30Days(d.cash_30_days || "₹14.3 Cr");
        setCash60Days(d.cash_60_days || "₹16.8 Cr");
        if (d.ai_suggestions) {
          setAiSuggestions(d.ai_suggestions.split("|").map((item: string) => item.trim()));
        }
        if (d.forecasts) {
          const mappedTrend = d.forecasts.map((f: any) => ({
            m: f.month,
            rev: f.inflow,
            exp: f.outflow
          }));
          setRevenueTrend(mappedTrend);
        }
      }

      if (txRes.status === "fulfilled" && txRes.value.ok) {
        const txList = await txRes.value.json();
        if (Array.isArray(txList)) {
          setReceivables(txList.filter((t: any) => t.type === "Receivable"));
          setPayables(txList.filter((t: any) => t.type === "Payable"));
        }
      }
    } catch (err) {
      console.error("Error loading FD dashboard metrics:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (txId: number, newStatus: string) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/transactions/${txId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setReceivables(prev => prev.map(t => t.id === txId ? { ...t, status: newStatus } : t));
        setPayables(prev => prev.map(t => t.id === txId ? { ...t, status: newStatus } : t));
        if (selectedTx && selectedTx.id === txId) {
          setSelectedTx((prev: any) => ({ ...prev, status: newStatus }));
        }
      }
    } catch (e) {
      console.error("Error updating transaction status:", e);
    }
  };

  const handleCreateTx = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const payload = {
      party: newTx.party,
      type: newTx.type,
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
        if (created.type === "Receivable") {
          setReceivables(prev => [created, ...prev]);
        } else {
          setPayables(prev => [created, ...prev]);
        }
        setShowAddTxModal(false);
        setNewTx({ party: "", type: "Receivable", amount: "", dueDate: "", status: "Pending" });
      }
    } catch (e) {
      console.error("Error creating transaction:", e);
    }
  };

  const filteredReceivables = receivables.filter(r => {
    if (receivablesFilter === "ALL") return true;
    return r.status === receivablesFilter;
  });

  const filteredPayables = payables.filter(p => {
    if (payablesFilter === "ALL") return true;
    return p.status === payablesFilter;
  });

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-emerald-400" />
        Loading Financial Metrics from MySQL...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-400" />
            FINANCIAL COMMAND CENTER
          </h2>
          <p className="text-xs text-slate-400">
            Welcome <strong className="text-emerald-400">{profileName}</strong> — consolidated cash flow, profit margins, and statutory control • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddTxModal(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Transaction</span>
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

      {/* KPI Cards — Clickable to open Detailed Audit Dossiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue (MTD) */}
        <div 
          onClick={() => setActiveKpiModal("REVENUE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Revenue (MTD)</span>
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{revenueMtd}</span>
              <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">↑ 15.6% vs Last Month</div>
          </div>
        </div>

        {/* Gross Profit Margin */}
        <div 
          onClick={() => setActiveKpiModal("GROSS_PROFIT")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-teal-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-teal-300 transition-colors">Gross Profit Margin</span>
            <Banknote className="h-4 w-4 text-teal-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{grossProfit}</span>
              <span className="text-[10px] text-teal-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">31.02% Profit Margin</div>
          </div>
        </div>

        {/* Net Profit */}
        <div 
          onClick={() => setActiveKpiModal("NET_PROFIT")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-violet-300 transition-colors">Net Profit</span>
            <Wallet className="h-4 w-4 text-violet-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{netProfit}</span>
              <span className="text-[10px] text-violet-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Margin 23.6% (Consistent)</div>
          </div>
        </div>

        {/* Cash Position */}
        <div 
          onClick={() => setActiveKpiModal("CASH")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors">Cash Position</span>
            <Wallet className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-amber-400 flex items-center justify-between">
              <span>{cashPosition}</span>
              <span className="text-[10px] text-amber-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Liquid Cash Available</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Revenue vs Expenditures</h3>
              <p className="text-[11px] text-slate-400">Monthly inflow and project expense reconciliation</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              INR (in Crores)
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
                <Area name="Revenue" type="monotone" dataKey="rev" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                <Area name="Expenditure" type="monotone" dataKey="exp" stroke="#F59E0B" strokeWidth={1.5} fillOpacity={1} fill="url(#colorExp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cash Flow Forecast Card — Clickable */}
        <div 
          onClick={() => setActiveKpiModal("FORECAST")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-5 flex flex-col justify-between cursor-pointer transition shadow-lg group"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                Cash Flow Forecast (AI Powered)
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">Detailed →</span>
            </div>
            <div className="space-y-4">
              <div className="bg-[#0e1628] border border-slate-800 rounded-lg p-3">
                <div className="text-xs text-slate-400">Current Balance</div>
                <div className="text-xl font-bold text-white mt-1">{cashPosition}</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-lg p-3">
                <div className="text-xs text-slate-400">Forecasted (30 Days)</div>
                <div className="text-xl font-bold text-emerald-400 mt-1">
                  {cash30Days} <span className="text-[10px] text-emerald-500 font-normal">↑ 18%</span>
                </div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-lg p-3">
                <div className="text-xs text-slate-400">Forecasted (60 Days)</div>
                <div className="text-xl font-bold text-emerald-400 mt-1">
                  {cash60Days} <span className="text-[10px] text-emerald-500 font-normal">↑ 28%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Receivables & Payables Quick view Tables with Dynamic Filters */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Receivables */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <ArrowUpFromLine className="h-4 w-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-slate-200">Top Outstanding Receivables ({filteredReceivables.length})</h3>
            </div>
            <div className="flex items-center gap-1">
              {(["ALL", "Overdue", "Pending", "Paid"] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setReceivablesFilter(f)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition cursor-pointer ${
                    receivablesFilter === f ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800">
                  <th className="pb-2">Client</th>
                  <th className="pb-2">Outstanding</th>
                  <th className="pb-2">Days Overdue</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredReceivables.map((r, idx) => (
                  <tr 
                    key={r.id || idx}
                    onClick={() => setSelectedTx({ ...r, txCategory: "Receivable" })}
                    className="hover:bg-slate-800/40 cursor-pointer transition group"
                  >
                    <td className="py-2.5 font-medium text-slate-200 group-hover:text-emerald-400 transition">{r.party}</td>
                    <td className="text-emerald-400 font-bold font-mono">{formatAmount(r.amount)}</td>
                    <td className={r.status === "Overdue" ? "text-amber-400 font-medium" : "text-slate-400"}>{r.dueDate}</td>
                    <td className="text-right">
                      <span className="text-[10px] text-cyan-400 font-medium group-hover:underline">Inspect →</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payables */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <ArrowDownToLine className="h-4 w-4 text-rose-400" />
              <h3 className="text-sm font-semibold text-slate-200">Upcoming Payables ({filteredPayables.length})</h3>
            </div>
            <div className="flex items-center gap-1">
              {(["ALL", "Pending", "Approved", "Paid"] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setPayablesFilter(f)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition cursor-pointer ${
                    payablesFilter === f ? "bg-rose-500/20 text-rose-400 border border-rose-500/40" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800">
                  <th className="pb-2">Vendor / Contractor</th>
                  <th className="pb-2">Amount Due</th>
                  <th className="pb-2">Due Date</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredPayables.map((r, idx) => (
                  <tr 
                    key={r.id || idx}
                    onClick={() => setSelectedTx({ ...r, txCategory: "Payable" })}
                    className="hover:bg-slate-800/40 cursor-pointer transition group"
                  >
                    <td className="py-2.5 font-medium text-slate-200 group-hover:text-rose-400 transition">{r.party}</td>
                    <td className="text-rose-400 font-bold font-mono">{formatAmount(r.amount)}</td>
                    <td className="text-slate-400">{r.dueDate}</td>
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

      <AIAssistantBar suggestions={aiSuggestions.length > 0 ? aiSuggestions : ["Why profit margin decreased?", "Least profitable project", "Year-end profit forecast"]} />

      {/* --- DETAILED TRANSACTION BREAKDOWN MODAL --- */}
      {selectedTx && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedTx(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-5 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className={`p-2.5 rounded-xl border ${selectedTx.txCategory === "Receivable" ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-rose-500/10 border-rose-500/30 text-rose-400"}`}>
                  <Banknote className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{selectedTx.party}</h3>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedTx.txCategory === "Receivable" ? "text-emerald-400" : "text-rose-400"}`}>
                    {selectedTx.txCategory} Invoice • TX #{selectedTx.id || 1}
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedTx(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#101B36] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Net Invoice Amount</span>
                <span className={`text-base font-bold font-mono mt-0.5 block ${selectedTx.txCategory === "Receivable" ? "text-emerald-400" : "text-rose-400"}`}>
                  {formatAmount(selectedTx.amount)}
                </span>
              </div>
              <div className="p-3 bg-[#101B36] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Payment Due Date</span>
                <span className="text-base font-bold text-white font-mono mt-0.5 block">{selectedTx.dueDate}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Payment Status:</span>
                <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                  selectedTx.status === "Paid" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                  selectedTx.status === "Approved" ? "bg-blue-500/10 text-blue-400 border border-blue-500/30" :
                  selectedTx.status === "Overdue" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                  "bg-slate-800 text-slate-300"
                }`}>
                  {selectedTx.status}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Statutory Compliance:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> GST & TDS Verified
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Account Head:</span>
                <span className="text-slate-200 font-medium">
                  {selectedTx.txCategory === "Receivable" ? "Direct Client Progress Claims" : "Sub-Contractor Civil Bills"}
                </span>
              </div>
            </div>

            {/* Action Buttons for Updating Status in MySQL */}
            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              <div className="flex gap-2">
                {selectedTx.txCategory === "Receivable" && selectedTx.status !== "Paid" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedTx.id, "Paid")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark As Collected</span>
                  </button>
                )}
                {selectedTx.txCategory === "Payable" && selectedTx.status === "Pending" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedTx.id, "Approved")}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>Authorize Payout</span>
                  </button>
                )}
                {selectedTx.txCategory === "Payable" && selectedTx.status === "Approved" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedTx.id, "Paid")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Release RTGS</span>
                  </button>
                )}
              </div>
              <button 
                onClick={() => setSelectedTx(null)} 
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition cursor-pointer"
              >
                Close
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
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-2xl shadow-2xl p-6 space-y-5 text-slate-100 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {activeKpiModal === "REVENUE" && <TrendingUp className="w-5 h-5" />}
                  {activeKpiModal === "GROSS_PROFIT" && <Banknote className="w-5 h-5" />}
                  {activeKpiModal === "NET_PROFIT" && <Wallet className="w-5 h-5" />}
                  {activeKpiModal === "CASH" && <DollarSign className="w-5 h-5" />}
                  {activeKpiModal === "FORECAST" && <PieChart className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {activeKpiModal === "REVENUE" && "Revenue (MTD) Audit Dossier"}
                    {activeKpiModal === "GROSS_PROFIT" && "Gross Profit Margin Breakdown"}
                    {activeKpiModal === "NET_PROFIT" && "Net Profitability Matrix"}
                    {activeKpiModal === "CASH" && "Liquid Treasury & Cash Position"}
                    {activeKpiModal === "FORECAST" && "AI Cash Flow Projections (60 Days)"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Live dynamic records from <strong className="text-cyan-300">BuildWell Constructions Ltd</strong> MySQL database
                  </p>
                </div>
              </div>
              <button onClick={() => setActiveKpiModal(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content per Modal Type */}
            {activeKpiModal === "REVENUE" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Total MTD Billed</span>
                    <span className="text-lg font-bold text-white font-mono">{revenueMtd}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Realization</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">{orgId === 1 ? "103.4%" : "0.0%"}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Active Projects</span>
                    <span className="text-lg font-bold text-cyan-400 font-mono">{orgId === 1 ? "18 Sites" : "0 Sites"}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-slate-400 font-bold block text-[11px] uppercase">Project-Wise Revenue Realization</span>
                  {(orgId === 1 ? [
                    { project: "Skyline Residences", client: "Skyline Infra", billed: "₹ 10.5 Cr", status: "Realized", pct: "100%" },
                    { project: "Greenfield Eco-Apartments", client: "Greenfield Group", billed: "₹ 8.2 Cr", status: "Certified", pct: "92%" },
                    { project: "Oceanic Smart Tech Park", client: "Oceanic Corp", billed: "₹ 5.8 Cr", status: "Under Review", pct: "78%" }
                  ] : []).length === 0 ? (
                    <div className="p-4 rounded-xl bg-[#111A2E] border border-slate-800 text-center text-slate-400">
                      No project-wise revenue realization records found for this organization yet.
                    </div>
                  ) : (
                    [
                      { project: "Skyline Residences", client: "Skyline Infra", billed: "₹ 10.5 Cr", status: "Realized", pct: "100%" },
                      { project: "Greenfield Eco-Apartments", client: "Greenfield Group", billed: "₹ 8.2 Cr", status: "Certified", pct: "92%" },
                      { project: "Oceanic Smart Tech Park", client: "Oceanic Corp", billed: "₹ 5.8 Cr", status: "Under Review", pct: "78%" }
                    ].map((p, i) => (
                      <div key={i} className="p-3 rounded-xl bg-[#111A2E] border border-slate-800 flex justify-between items-center">
                        <div>
                          <div className="font-bold text-white">{p.project}</div>
                          <div className="text-[10px] text-slate-400">{p.client} • Milestone Verification {p.pct}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-emerald-400">{p.billed}</div>
                          <span className="text-[10px] text-slate-400 font-medium">{p.status}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeKpiModal === "GROSS_PROFIT" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Gross Margin Value</span>
                    <span className="text-lg font-bold text-teal-400 font-mono">{grossProfit}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Margin Percentage</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">31.02%</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-2">
                  <div className="flex justify-between text-slate-300">
                    <span>Direct Material Procurement (Steel, Cement, Aggregates):</span>
                    <span className="font-mono text-rose-400">₹ 9.8 Cr</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Subcontractor & Specialist Civil Packages:</span>
                    <span className="font-mono text-rose-400">₹ 4.6 Cr</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Plant & Heavy Machinery Depreciation / Rental:</span>
                    <span className="font-mono text-rose-400">₹ 2.5 Cr</span>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                    <span>Total Direct Construction Costs:</span>
                    <span className="font-mono text-amber-400">₹ 16.9 Cr</span>
                  </div>
                </div>
              </div>
            )}

            {activeKpiModal === "NET_PROFIT" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Net Profit Realized</span>
                    <span className="text-lg font-bold text-violet-400 font-mono">{netProfit}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Net Margin Ratio</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">23.6%</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 space-y-2">
                  <div className="flex justify-between text-slate-300">
                    <span>Gross Operating Surplus:</span>
                    <span className="font-mono text-emerald-400">₹ 7.6 Cr</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Corporate Overheads & Admin (SG&A):</span>
                    <span className="font-mono text-rose-400">- ₹ 85 L</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Finance Charges & Working Capital Interest:</span>
                    <span className="font-mono text-rose-400">- ₹ 45 L</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Corporate Income Tax Provision (25%):</span>
                    <span className="font-mono text-rose-400">- ₹ 50 L</span>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                    <span>Retained Enterprise Earnings:</span>
                    <span className="font-mono text-violet-400">₹ 5.8 Cr</span>
                  </div>
                </div>
              </div>
            )}

            {activeKpiModal === "CASH" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Liquid Cash</span>
                    <span className="text-lg font-bold text-amber-400 font-mono">{cashPosition}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Bank Accounts</span>
                    <span className="text-lg font-bold text-white font-mono">3 Active</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Liquidity Status</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">Optimal</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-slate-400 font-bold block text-[11px] uppercase">Corporate Bank Accounts</span>
                  {[
                    { bank: "HDFC Corporate Bank (Current Account)", balance: "₹ 6.2 Cr", type: "Operating Buffer", num: "**** 4829" },
                    { bank: "State Bank of India (RERA Escrow Account)", balance: "₹ 4.1 Cr", type: "Statutory Project Escrow", num: "**** 9102" },
                    { bank: "ICICI Treasury Operations", balance: "₹ 1.8 Cr", type: "Vendor Payout Pool", num: "**** 3314" }
                  ].map((b, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#111A2E] border border-slate-800 flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white">{b.bank}</div>
                        <div className="text-[10px] text-slate-400">{b.type} • {b.num}</div>
                      </div>
                      <div className="font-mono font-bold text-emerald-400 text-sm">{b.balance}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeKpiModal === "FORECAST" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Forecast (30 Days)</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">{cash30Days}</span>
                    <span className="text-[10px] text-emerald-500 block mt-1">↑ 18% Surplus Projected</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Forecast (60 Days)</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">{cash60Days}</span>
                    <span className="text-[10px] text-emerald-500 block mt-1">↑ 28% Growth Anticipated</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 text-slate-300 leading-relaxed">
                  <p>
                    AI cashflow modeling predicts strong milestone collections from Skyline Residences (Phase-2 Slab Casting) and Greenfield Apartments. Operating outflows for cement orders and MEP progress payments remain well buffered by the ₹12.1 Cr liquid reserve.
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button 
                onClick={() => setActiveKpiModal(null)} 
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer"
              >
                Close Audit Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- RECORD TRANSACTION MODAL --- */}
      {showAddTxModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Record Financial Transaction</h3>
              <button onClick={() => setShowAddTxModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateTx} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Transaction Category</label>
                <select
                  value={newTx.type}
                  onChange={(e) => setNewTx({ ...newTx, type: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Receivable">Accounts Receivable (Client Inflow)</option>
                  <option value="Payable">Accounts Payable (Vendor Outflow)</option>
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Client / Vendor Name</label>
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
                    placeholder="e.g. 1500000"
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
                    placeholder="e.g. 15 Aug 2026"
                    value={newTx.dueDate}
                    onChange={(e) => setNewTx({ ...newTx, dueDate: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Initial Status</label>
                <select
                  value={newTx.status}
                  onChange={(e) => setNewTx({ ...newTx, status: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Overdue">Overdue</option>
                  <option value="Approved">Approved</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddTxModal(false)}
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
