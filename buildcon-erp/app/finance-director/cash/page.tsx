"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from "recharts";
import {
  ArrowDownLeft, ArrowUpRight, ShieldCheck, Wallet, RefreshCw, Plus, X,
  Building2, TrendingUp, DollarSign, CheckCircle2, AlertCircle, Calendar
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function CashFlowCenter() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [orgId, setOrgId] = useState<number>(1);
  const [inflowMtd, setInflowMtd] = useState("₹14.8 Cr");
  const [outflowMtd, setOutflowMtd] = useState("₹9.2 Cr");
  const [netCashPosition, setNetCashPosition] = useState("₹12.1 Cr");
  const [cashFlowData, setCashFlowData] = useState<any[]>([]);

  // Detailed Modal states
  const [activeKpiModal, setActiveKpiModal] = useState<"INFLOW" | "OUTFLOW" | "NET_CASH" | null>(null);
  const [selectedProjection, setSelectedProjection] = useState<any | null>(null);
  const [projectionFilter, setProjectionFilter] = useState<"ALL" | "Optimal" | "Satisfactory">("ALL");
  const [showAddForecastModal, setShowAddForecastModal] = useState(false);
  const [newForecast, setNewForecast] = useState({
    month: "",
    inflow: "",
    outflow: ""
  });

  const [projectionsList, setProjectionsList] = useState([
    { id: 1, month: "June 2025", inflow: "₹15.2 Cr", outflow: "₹9.8 Cr", balance: "₹17.5 Cr", status: "Optimal", notes: "Slab casting milestone collections from Skyline Residences and Greenfield Towers." },
    { id: 2, month: "July 2025", inflow: "₹16.5 Cr", outflow: "₹10.5 Cr", balance: "₹23.5 Cr", status: "Optimal", notes: "Commercial handover advances and MEP certification payouts." },
    { id: 3, month: "August 2025", inflow: "₹14.0 Cr", outflow: "₹11.2 Cr", balance: "₹26.3 Cr", status: "Satisfactory", notes: "Heavy plant overhaul and structural steel procurement scheduled." },
    { id: 4, month: "September 2025", inflow: "₹18.0 Cr", outflow: "₹12.4 Cr", balance: "₹31.9 Cr", status: "Optimal", notes: "Institutional hospital project milestone payment release." }
  ]);

  const loadData = async () => {
    const s = getSession();
    const currentOrgId = s?.organizationId || 1;
    setOrgId(currentOrgId);
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const [dashRes, forecastRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/finance-director/dashboard/org/${currentOrgId}`, { headers }),
        fetch(`http://localhost:8081/api/finance-director/forecasts/org/${currentOrgId}`, { headers })
      ]);

      if (dashRes.status === "fulfilled" && dashRes.value.ok) {
        const d = await dashRes.value.json();
        if (d.cash_position) setNetCashPosition(d.cash_position);
      }

      if (forecastRes.status === "fulfilled" && forecastRes.value.ok) {
        const fList = await forecastRes.value.json();
        if (Array.isArray(fList) && fList.length > 0) {
          setCashFlowData(fList.map((f: any) => ({
            m: f.month,
            inflow: f.inflow,
            outflow: f.outflow,
            net: Math.round((f.inflow - f.outflow) * 10) / 10
          })));
        } else {
          setCashFlowData([
            { m: "Jan", inflow: 1.2, outflow: 0.9, net: 0.3 },
            { m: "Feb", inflow: 1.5, outflow: 1.1, net: 0.4 },
            { m: "Mar", inflow: 1.8, outflow: 1.2, net: 0.6 },
            { m: "Apr", inflow: 1.4, outflow: 1.3, net: 0.1 },
            { m: "May", inflow: 2.1, outflow: 1.4, net: 0.7 },
            { m: "Jun", inflow: 2.5, outflow: 1.6, net: 0.9 },
          ]);
        }
      }
    } catch (err) {
      console.error("Error loading cash flow center:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddForecast = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const payload = {
      month: newForecast.month,
      inflow: parseFloat(newForecast.inflow) || 0,
      outflow: parseFloat(newForecast.outflow) || 0,
      organizationId: orgId
    };

    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/forecasts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        setCashFlowData(prev => [...prev, {
          m: created.month,
          inflow: created.inflow,
          outflow: created.outflow,
          net: Math.round((created.inflow - created.outflow) * 10) / 10
        }]);
        setProjectionsList(prev => [
          ...prev,
          {
            id: prev.length + 1,
            month: created.month,
            inflow: `₹${created.inflow} Cr`,
            outflow: `₹${created.outflow} Cr`,
            balance: `₹${(parseFloat(netCashPosition.replace(/[^0.9.]/g, "")) + created.inflow - created.outflow).toFixed(1)} Cr`,
            status: created.inflow >= created.outflow ? "Optimal" : "Satisfactory",
            notes: "Forecast dynamically registered from Financial Director Console."
          }
        ]);
        setShowAddForecastModal(false);
        setNewForecast({ month: "", inflow: "", outflow: "" });
      }
    } catch (e) {
      console.error("Error creating forecast entry:", e);
    }
  };

  const filteredProjections = projectionsList.filter(p => {
    if (projectionFilter === "ALL") return true;
    return p.status === projectionFilter;
  });

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-emerald-400" />
        Loading Cash Flow Metrics from MySQL...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Wallet className="h-5 w-5 text-emerald-400" />
            CASH FLOW CENTER
          </h2>
          <p className="text-xs text-slate-400">
            Monitor corporate liquidity, operating cash inflows, capital outflows, and net reserve status • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddForecastModal(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Forecast</span>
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

      {/* KPI Cards — Clickable to open Detailed Breakdown Dossiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Inflow (MTD) */}
        <div 
          onClick={() => setActiveKpiModal("INFLOW")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-110 transition-transform">
              <ArrowUpRight className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-emerald-300 transition-colors">Total Inflow (MTD)</div>
              <div className="text-xl font-bold text-white mt-0.5">{inflowMtd}</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        {/* Total Outflow (MTD) */}
        <div 
          onClick={() => setActiveKpiModal("OUTFLOW")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:scale-110 transition-transform">
              <ArrowDownLeft className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-rose-300 transition-colors">Total Outflow (MTD)</div>
              <div className="text-xl font-bold text-white mt-0.5">{outflowMtd}</div>
            </div>
          </div>
          <span className="text-[10px] text-rose-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        {/* Net Cash Position */}
        <div 
          onClick={() => setActiveKpiModal("NET_CASH")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-blue-300 transition-colors">Net Cash Position</div>
              <div className="text-xl font-bold text-emerald-400 mt-0.5">{netCashPosition}</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>
      </div>

      {/* Cash Flow Chart */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Cash Inflow vs Outflow Trend (in Cr)</h3>
            <p className="text-[11px] text-slate-400">Real-time operational cash cycles and month-on-month liquidity delta</p>
          </div>
          <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Live MySQL Ledger
          </span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cashFlowData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
              <Area name="Inflow" type="monotone" dataKey="inflow" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#inflowGrad)" />
              <Area name="Outflow" type="monotone" dataKey="outflow" stroke="#EF4444" strokeWidth={1.5} fillOpacity={1} fill="url(#outflowGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forecast Ledger Table with Dynamic Filter & Row Click */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Liquidity Projection & Treasury Reserves</h3>
            <p className="text-[11px] text-slate-400">Click any forecast row to inspect project receipts schedule & committed disbursements</p>
          </div>
          <div className="flex items-center gap-1.5">
            {(["ALL", "Optimal", "Satisfactory"] as const).map(st => (
              <button
                key={st}
                onClick={() => setProjectionFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  projectionFilter === st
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
                <th className="pb-2">Month</th>
                <th className="pb-2">Forecast Inflow</th>
                <th className="pb-2">Forecast Outflow</th>
                <th className="pb-2">Estimated Balance</th>
                <th className="pb-2">Status</th>
                <th className="pb-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredProjections.map((row, idx) => (
                <tr 
                  key={row.id || idx}
                  onClick={() => setSelectedProjection(row)}
                  className="hover:bg-slate-800/40 cursor-pointer transition group"
                >
                  <td className="py-3 font-medium text-slate-200 group-hover:text-cyan-300 transition">{row.month}</td>
                  <td className="text-emerald-400 font-bold font-mono">{row.inflow}</td>
                  <td className="text-rose-400 font-bold font-mono">{row.outflow}</td>
                  <td className="text-blue-400 font-bold font-mono">{row.balance}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      row.status === "Optimal" 
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <span className="text-[10px] text-cyan-400 font-medium group-hover:underline">Inspect Dossier →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AIAssistantBar suggestions={["Check cash reserves projection", "Calculate operating cash flow", "Any upcoming heavy payment?"]} />

      {/* --- MONTHLY LIQUIDITY PROJECTION DOSSIER MODAL --- */}
      {selectedProjection && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProjection(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedProjection.month} — Liquidity Dossier</h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Treasury Forecast Model</span>
                </div>
              </div>
              <button onClick={() => setSelectedProjection(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Inflow Yield</span>
                <span className="text-emerald-400 font-bold font-mono text-base block mt-1">{selectedProjection.inflow}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Planned Outflow</span>
                <span className="text-rose-400 font-bold font-mono text-base block mt-1">{selectedProjection.outflow}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Buffer Balance</span>
                <span className="text-blue-400 font-bold font-mono text-base block mt-1">{selectedProjection.balance}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-2">
              <span className="text-slate-400 font-bold block text-[10px] uppercase">Cashflow Intelligence Notes</span>
              <p className="text-slate-300 leading-relaxed">{selectedProjection.notes}</p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button 
                onClick={() => setSelectedProjection(null)} 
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
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                  {activeKpiModal === "INFLOW" && <ArrowUpRight className="w-5 h-5" />}
                  {activeKpiModal === "OUTFLOW" && <ArrowDownLeft className="w-5 h-5" />}
                  {activeKpiModal === "NET_CASH" && <Wallet className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {activeKpiModal === "INFLOW" && "Total Inflow (MTD) Streams"}
                    {activeKpiModal === "OUTFLOW" && "Total Outflow (MTD) Disbursements"}
                    {activeKpiModal === "NET_CASH" && "Net Cash Position & Liquidity Buffer"}
                  </h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Live Organization Treasury Breakdown</span>
                </div>
              </div>
              <button onClick={() => setActiveKpiModal(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeKpiModal === "INFLOW" && (
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Client Milestone Progress Claims:</span>
                  <span className="font-mono font-bold text-emerald-400">₹ 10.5 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Mobilization Advance (Govt Flyover Project):</span>
                  <span className="font-mono font-bold text-emerald-400">₹ 3.2 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Retention Money Released (Phase-1 Handover):</span>
                  <span className="font-mono font-bold text-emerald-400">₹ 1.1 Cr</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                  <span>Total Realized Inflow:</span>
                  <span className="font-mono text-emerald-400">{inflowMtd}</span>
                </div>
              </div>
            )}

            {activeKpiModal === "OUTFLOW" && (
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Bulk Construction Materials (Steel & Cement):</span>
                  <span className="font-mono font-bold text-rose-400">₹ 4.8 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Subcontractor & Specialist Trade Payouts:</span>
                  <span className="font-mono font-bold text-rose-400">₹ 2.6 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Machinery Lease & Plant Diesel / Fuel:</span>
                  <span className="font-mono font-bold text-rose-400">₹ 1.1 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>Direct Site Labour Payroll & Wages:</span>
                  <span className="font-mono font-bold text-rose-400">₹ 70 L</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                  <span>Total Operational Outflow:</span>
                  <span className="font-mono text-rose-400">{outflowMtd}</span>
                </div>
              </div>
            )}

            {activeKpiModal === "NET_CASH" && (
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>HDFC Operating Current Account:</span>
                  <span className="font-mono font-bold text-emerald-400">₹ 6.2 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>SBI Designated RERA Escrow Pool:</span>
                  <span className="font-mono font-bold text-emerald-400">₹ 4.1 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex justify-between items-center">
                  <span>ICICI Bank Vendor Clearing Account:</span>
                  <span className="font-mono font-bold text-emerald-400">₹ 1.8 Cr</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                  <span>Consolidated Liquid Cash Reserves:</span>
                  <span className="font-mono text-cyan-400">{netCashPosition}</span>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button 
                onClick={() => setActiveKpiModal(null)} 
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- ADD CASH FORECAST MODAL --- */}
      {showAddForecastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Add Monthly Cashflow Forecast</h3>
              <button onClick={() => setShowAddForecastModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddForecast} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Month Period</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. October 2025"
                  value={newForecast.month}
                  onChange={(e) => setNewForecast({ ...newForecast, month: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Forecast Inflow (in ₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="e.g. 17.5"
                    value={newForecast.inflow}
                    onChange={(e) => setNewForecast({ ...newForecast, inflow: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Forecast Outflow (in ₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="e.g. 11.2"
                    value={newForecast.outflow}
                    onChange={(e) => setNewForecast({ ...newForecast, outflow: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddForecastModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold cursor-pointer"
                >
                  Save Forecast to MySQL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
