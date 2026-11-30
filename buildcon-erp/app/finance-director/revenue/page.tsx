"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";
import {
  TrendingUp, Award, Layers, RefreshCw, X, FileText, CheckCircle2,
  Building2, Calendar, DollarSign, Filter, ArrowUpRight
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function RevenueManagement() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [revenueMtd, setRevenueMtd] = useState("₹24.5 Cr");
  const [targetAchievement, setTargetAchievement] = useState("103.4%");
  const [contractsBacklog, setContractsBacklog] = useState("₹182 Cr");

  // Detailed Modal states
  const [activeKpiModal, setActiveKpiModal] = useState<"REVENUE_MTD" | "TARGET" | "BACKLOG" | null>(null);
  const [selectedSegment, setSelectedSegment] = useState<any | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);
  const [billingFilter, setBillingFilter] = useState<"ALL" | "Realized" | "Certified" | "Pending">("ALL");

  const revenueData = [
    { segment: "Residential", value: 12.5, color: "#10B981", projects: ["Skyline Residences (₹ 7.2 Cr)", "Greenfield Apartments (₹ 5.3 Cr)"] },
    { segment: "Commercial", value: 8.2, color: "#3B82F6", projects: ["Phoenix Commercial Hub (₹ 5.0 Cr)", "IT Park Phase-1 (₹ 3.2 Cr)"] },
    { segment: "Infrastructure", value: 3.8, color: "#F59E0B", projects: ["State Highway Bridge (₹ 2.4 Cr)", "Metro Station Piers (₹ 1.4 Cr)"] },
  ];

  const revenueVsTarget = [
    { m: "Q1 FY25", Actual: 68.2, Target: 65.0 },
    { m: "Q2 FY25", Actual: 72.4, Target: 70.0 },
    { m: "Q3 FY25", Actual: 78.5, Target: 80.0 },
    { m: "Q4 FY25", Actual: 85.0, Target: 85.0 },
  ];

  const [invoicesList, setInvoicesList] = useState([
    { id: "INV-8491", project: "Skyline Residences", client: "Skyline Infra Developers", amount: "₹ 4.8 Cr", milestone: "18th Floor Slab Casting", status: "Realized", date: "15 May 2025" },
    { id: "INV-8492", project: "Greenfield Apartments", client: "Greenfield Group", amount: "₹ 3.2 Cr", milestone: "Brickwork & External Plaster", status: "Certified", date: "22 May 2025" },
    { id: "INV-8493", project: "Phoenix Commercial Complex", client: "Phoenix Realty Inc", amount: "₹ 5.0 Cr", milestone: "Basement RFT & Retaining Wall", status: "Realized", date: "10 May 2025" },
    { id: "INV-8494", project: "IT Park Phase - 1", client: "Apex Tech Corridor", amount: "₹ 3.2 Cr", milestone: "HVAC & Firefighting MEP 1st Fix", status: "Pending", date: "28 May 2025" },
    { id: "INV-8495", project: "Hospital Building Complex", client: "Healthline Trust", amount: "₹ 2.1 Cr", milestone: "Structural Foundation Grid", status: "Certified", date: "26 May 2025" }
  ]);

  const loadData = async () => {
    const s = getSession();
    const currentOrgId = s?.organizationId || 1;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/dashboard/org/${currentOrgId}`, { headers });
      if (res.ok) {
        const d = await res.json();
        if (d.revenue_mtd) setRevenueMtd(d.revenue_mtd);
      }
    } catch (err) {
      console.error("Error loading revenue management data:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMarkRealized = (invId: string) => {
    setInvoicesList(prev => prev.map(inv => inv.id === invId ? { ...inv, status: "Realized" } : inv));
    if (selectedInvoice && selectedInvoice.id === invId) {
      setSelectedInvoice((prev: any) => ({ ...prev, status: "Realized" }));
    }
  };

  const filteredInvoices = invoicesList.filter(inv => {
    if (billingFilter === "ALL") return true;
    return inv.status === billingFilter;
  });

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-emerald-400" />
        Loading Revenue Analytics from MySQL...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            REVENUE MANAGEMENT
          </h2>
          <p className="text-xs text-slate-400">
            Track company invoicing, project billing cycles, and quarterly revenue targets • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Revenue MTD */}
        <div 
          onClick={() => setActiveKpiModal("REVENUE_MTD")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-110 transition-transform">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-emerald-300 transition-colors">Total Revenue MTD</div>
              <div className="text-xl font-bold text-white mt-0.5">{revenueMtd}</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        {/* Target Achievement */}
        <div 
          onClick={() => setActiveKpiModal("TARGET")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-blue-300 transition-colors">Target Achievement</div>
              <div className="text-xl font-bold text-white mt-0.5">{targetAchievement}</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        {/* Contracts Backlog */}
        <div 
          onClick={() => setActiveKpiModal("BACKLOG")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-yellow-300 transition-colors">Contracts Backlog</div>
              <div className="text-xl font-bold text-white mt-0.5">{contractsBacklog}</div>
            </div>
          </div>
          <span className="text-[10px] text-yellow-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Actual vs Target Goals */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Actual Billings vs Target Goals (in Cr)</h3>
              <p className="text-[11px] text-slate-400">Quarterly corporate performance matrix and achievement indices</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              FY25 Matrix
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueVsTarget} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
                <Bar name="Actual" dataKey="Actual" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar name="Target" dataKey="Target" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Breakdown */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-slate-200">Revenue by Segment</h3>
              <span className="text-[10px] text-cyan-400 font-mono">Click Sector →</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-4">Asset-wise revenue contributions</p>
            <div className="flex flex-col items-center justify-center">
              <div className="h-32 w-32 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={revenueData} dataKey="value" nameKey="segment" innerRadius={28} outerRadius={46} paddingAngle={2}>
                      {revenueData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-lg font-bold text-white">₹24.5C</span>
                  <span className="text-[8px] text-slate-400">Total Revenue</span>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-3 mt-4 text-[11px]">
                {revenueData.map((item) => (
                  <button 
                    key={item.segment} 
                    onClick={() => setSelectedSegment(item)}
                    className="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition cursor-pointer"
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-200 font-medium">{item.segment} ({item.value} Cr)</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Billing & Invoicing Ledger Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Project Billing & Invoicing Registry ({filteredInvoices.length})</h3>
            <p className="text-[11px] text-slate-400">Click any invoice to inspect certificate verification and collection dossier</p>
          </div>
          <div className="flex items-center gap-1.5">
            {(["ALL", "Realized", "Certified", "Pending"] as const).map(st => (
              <button
                key={st}
                onClick={() => setBillingFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  billingFilter === st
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
                <th className="pb-2">Invoice #</th>
                <th className="pb-2">Project Name</th>
                <th className="pb-2">Client Organization</th>
                <th className="pb-2">Billed Value</th>
                <th className="pb-2">Milestone / Scope</th>
                <th className="pb-2">Status</th>
                <th className="pb-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredInvoices.map((inv, idx) => (
                <tr 
                  key={inv.id || idx}
                  onClick={() => setSelectedInvoice(inv)}
                  className="hover:bg-slate-800/40 cursor-pointer transition group"
                >
                  <td className="py-3 font-mono font-bold text-cyan-400">{inv.id}</td>
                  <td className="font-medium text-slate-200 group-hover:text-cyan-300 transition">{inv.project}</td>
                  <td className="text-slate-400">{inv.client}</td>
                  <td className="text-emerald-400 font-bold font-mono">{inv.amount}</td>
                  <td className="text-slate-300">{inv.milestone}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      inv.status === "Realized" 
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
                        : inv.status === "Certified"
                        ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}>
                      {inv.status}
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

      <AIAssistantBar suggestions={["Analyze Q3 revenue lag", "Segment breakdown reports", "Check backlog billing dates"]} />

      {/* --- INVOICE DOSSIER MODAL --- */}
      {selectedInvoice && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedInvoice(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedInvoice.project}</h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Invoice #{selectedInvoice.id}</span>
                </div>
              </div>
              <button onClick={() => setSelectedInvoice(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Client Entity</span>
                <span className="text-white font-bold block mt-1">{selectedInvoice.client}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Billed Value</span>
                <span className="text-emerald-400 font-bold font-mono text-base block mt-0.5">{selectedInvoice.amount}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Invoice Date</span>
                <span className="text-slate-200 font-mono block mt-1">{selectedInvoice.date}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Billing Status</span>
                <span className="text-cyan-400 font-bold block mt-1">{selectedInvoice.status}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1.5">
              <span className="text-slate-400 font-bold block text-[10px] uppercase">Milestone Verification</span>
              <p className="text-slate-300">{selectedInvoice.milestone}</p>
              <div className="text-[11px] text-emerald-400 pt-1 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Project Director & Quantity Surveyor Signoff Verified
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              {selectedInvoice.status !== "Realized" ? (
                <button
                  onClick={() => handleMarkRealized(selectedInvoice.id)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Log Payment Realization</span>
                </button>
              ) : (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Fully Realized to Operating Pool
                </span>
              )}
              <button 
                onClick={() => setSelectedInvoice(null)} 
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- SECTOR SEGMENT DOSSIER MODAL --- */}
      {selectedSegment && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedSegment(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: selectedSegment.color }} />
                <h3 className="text-base font-bold text-white">{selectedSegment.segment} Segment Portfolio</h3>
              </div>
              <button onClick={() => setSelectedSegment(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 text-xs flex justify-between items-center">
              <span className="text-slate-400">Total Contribution:</span>
              <span className="text-base font-bold font-mono text-emerald-400">₹ {selectedSegment.value} Cr</span>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-slate-400 font-bold block text-[10px] uppercase">Active Contributing Projects</span>
              {selectedSegment.projects.map((proj: string, idx: number) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                  {proj}
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button 
                onClick={() => setSelectedSegment(null)} 
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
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
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                  {activeKpiModal === "REVENUE_MTD" && <TrendingUp className="w-5 h-5" />}
                  {activeKpiModal === "TARGET" && <Award className="w-5 h-5" />}
                  {activeKpiModal === "BACKLOG" && <Layers className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {activeKpiModal === "REVENUE_MTD" && "Total Revenue MTD Audit"}
                    {activeKpiModal === "TARGET" && "Target Goals & Conversion Matrix"}
                    {activeKpiModal === "BACKLOG" && "Unbilled Contracts Backlog Audit"}
                  </h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Strategic Executive Analysis</span>
                </div>
              </div>
              <button onClick={() => setActiveKpiModal(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeKpiModal === "REVENUE_MTD" && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Total Progress Claims Billed:</span>
                  <span className="font-bold text-emerald-400 font-mono">{revenueMtd}</span>
                </div>
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Realized In Cash:</span>
                  <span className="font-bold text-white font-mono">₹ 19.8 Cr (80.8%)</span>
                </div>
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Pending Realization / Within Due Date:</span>
                  <span className="font-bold text-amber-400 font-mono">₹ 4.7 Cr (19.2%)</span>
                </div>
              </div>
            )}

            {activeKpiModal === "TARGET" && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Quarterly Target Limit:</span>
                  <span className="font-bold text-white font-mono">₹ 23.7 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Actual Realized Revenue:</span>
                  <span className="font-bold text-emerald-400 font-mono">{revenueMtd}</span>
                </div>
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Over-Achievement Ratio:</span>
                  <span className="font-bold text-cyan-400 font-mono">+ 3.4% Surplus</span>
                </div>
              </div>
            )}

            {activeKpiModal === "BACKLOG" && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Total Unbilled Contract Value:</span>
                  <span className="font-bold text-yellow-400 font-mono">{contractsBacklog}</span>
                </div>
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">H2 FY25 Deliverable:</span>
                  <span className="font-bold text-white font-mono">₹ 88.0 Cr</span>
                </div>
                <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">FY26 Deliverable:</span>
                  <span className="font-bold text-white font-mono">₹ 94.0 Cr</span>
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
    </div>
  );
}
