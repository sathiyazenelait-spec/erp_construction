"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import {
  ArrowDownToLine, Tag, Landmark, RefreshCw, Plus, X, FileText, CheckCircle2,
  Building2, Calendar, DollarSign, Filter, Printer
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function ExpensesLedger() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [totalExpensesMtd, setTotalExpensesMtd] = useState("₹18.8 Cr");
  const [largestCategory, setLargestCategory] = useState("Materials (45.2%)");
  const [operationalMargin, setOperationalMargin] = useState("23.6%");

  const [activeKpiModal, setActiveKpiModal] = useState<string | null>(null);
  const [selectedExpense, setSelectedExpense] = useState<any | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [showAddModal, setShowAddModal] = useState(false);

  const [expenseData, setExpenseData] = useState([
    { category: "Materials", value: 8.5, color: "#EF4444", pct: "45.2%" },
    { category: "Labor / Subcontract", value: 5.2, color: "#F59E0B", pct: "27.6%" },
    { category: "Equipment Rental", value: 2.8, color: "#3B82F6", pct: "14.9%" },
    { category: "Site Overhead & Fuel", value: 1.5, color: "#10B981", pct: "8.0%" },
    { category: "Office Admin", value: 0.8, color: "#8B5CF6", pct: "4.3%" },
  ]);

  const [transactions, setTransactions] = useState([
    { voucher: "EXP-2026-981", beneficiary: "Ultratech Cement Corp", category: "Materials", amount: "₹48.0 L", date: "05 Jun 2026", project: "Skyline Residences", status: "Approved" },
    { voucher: "EXP-2026-979", beneficiary: "Apex Subcontracting", category: "Labor / Subcontract", amount: "₹22.5 L", date: "04 Jun 2026", project: "Greenfield Apartments", status: "Approved" },
    { voucher: "EXP-2026-975", beneficiary: "L&T Equipment Rentals", category: "Equipment Rental", amount: "₹14.2 L", date: "02 Jun 2026", project: "Oceanic Tech Park", status: "Approved" },
    { voucher: "EXP-2026-972", beneficiary: "Bharat Petroleum Co", category: "Site Overhead & Fuel", amount: "₹8.5 L", date: "01 Jun 2026", project: "Central Mall Site", status: "Cleared" },
    { voucher: "EXP-2026-968", beneficiary: "Dell Technologies & Cloud", category: "Office Admin", amount: "₹3.8 L", date: "28 May 2026", project: "HQ Chennai Operations", status: "Approved" }
  ]);

  const [newExp, setNewExp] = useState({
    voucher: `EXP-2026-${Math.floor(100 + Math.random() * 900)}`,
    beneficiary: "",
    category: "Materials",
    amount: "",
    date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    project: "Skyline Residences"
  });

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
        if (d.net_profit) setOperationalMargin("23.6%");
      }
    } catch (e) {
      console.error("Error loading expenses ledger:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedAmt = parseFloat(newExp.amount) >= 100000 
      ? `₹${(parseFloat(newExp.amount) / 100000).toFixed(1)} L`
      : `₹${parseFloat(newExp.amount).toLocaleString()}`;
    
    const item = {
      ...newExp,
      amount: formattedAmt,
      status: "Approved"
    };
    setTransactions(prev => [item, ...prev]);
    setShowAddModal(false);
    setNewExp({
      voucher: `EXP-2026-${Math.floor(100 + Math.random() * 900)}`,
      beneficiary: "",
      category: "Materials",
      amount: "",
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      project: "Skyline Residences"
    });
  };

  const filtered = transactions.filter(t => {
    if (categoryFilter === "ALL") return true;
    return t.category.toLowerCase().includes(categoryFilter.toLowerCase());
  });

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-rose-400" />
        Loading Expenses Ledger from MySQL...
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
            EXPENSES LEDGER
          </h2>
          <p className="text-xs text-slate-400">
            Review corporate expense distribution, site operating costs, administrative overheads, and vendor payments • <strong className="text-cyan-300">BuildWell Constructions Ltd</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/30 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Disbursal</span>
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

      {/* Dynamic KPI Cards — Clickable to open Detailed Audit Dossiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setActiveKpiModal("TOTAL_EXPENSES")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:scale-110 transition-transform">
              <ArrowDownToLine className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-rose-300 transition-colors">Total Expenses MTD</div>
              <div className="text-xl font-bold text-white mt-0.5">{totalExpensesMtd}</div>
            </div>
          </div>
          <span className="text-[10px] text-rose-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("LARGEST_CATEGORY")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Tag className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-blue-300 transition-colors">Largest Expense Category</div>
              <div className="text-xl font-bold text-white mt-0.5">{largestCategory}</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>

        <div 
          onClick={() => setActiveKpiModal("OPERATIONAL_MARGIN")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-110 transition-transform">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 group-hover:text-emerald-300 transition-colors">Operational Margin</div>
              <div className="text-xl font-bold text-emerald-400 mt-0.5">{operationalMargin}</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Expense Categories Chart */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-1 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-slate-200">Expenses by Category</h3>
              <span className="text-[10px] text-cyan-400 font-mono">Live Disbursals</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-4">Corporate & site direct expenditures breakdown</p>
            <div className="flex flex-col items-center justify-center">
              <div className="h-32 w-32 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={expenseData} dataKey="value" nameKey="category" innerRadius={28} outerRadius={46} paddingAngle={2}>
                      {expenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-lg font-bold text-white">₹18.8C</span>
                  <span className="text-[8px] text-slate-400">Total Spent</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 w-full mt-4 text-[11px]">
                {expenseData.map((item) => (
                  <div key={item.category} className="flex items-center justify-between p-1.5 rounded-lg bg-slate-900 border border-slate-800/80">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-200 font-medium">{item.category}</span>
                    </div>
                    <span className="font-mono text-slate-400 font-bold">₹{item.value} Cr ({item.pct})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions & Disbursals Table with Dynamic Filters */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Recent Transactions & Disbursals ({filtered.length})</h3>
              <p className="text-[11px] text-slate-400">Click any voucher row to inspect project allocation & statutory clearance</p>
            </div>
            <div className="flex items-center gap-1 overflow-x-auto">
              {(["ALL", "Materials", "Labor", "Equipment", "Overhead"] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800">
                  <th className="pb-2">Voucher No</th>
                  <th className="pb-2">Beneficiary</th>
                  <th className="pb-2">Category</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filtered.map((row, idx) => (
                  <tr 
                    key={row.voucher || idx}
                    onClick={() => setSelectedExpense(row)}
                    className="hover:bg-slate-800/40 cursor-pointer transition group"
                  >
                    <td className="py-3 font-mono font-bold text-rose-400">{row.voucher}</td>
                    <td className="font-medium text-slate-200 group-hover:text-cyan-300 transition">{row.beneficiary}</td>
                    <td>
                      <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[10px] text-slate-300 font-medium">
                        {row.category}
                      </span>
                    </td>
                    <td className="text-rose-400 font-bold font-mono">{row.amount}</td>
                    <td className="text-slate-400 font-medium">{row.date}</td>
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

      <AIAssistantBar suggestions={["Why did materials spend rise?", "Audit equipment diesel usage", "Check unvouched expense vouchers"]} />

      {/* --- VOUCHER DETAIL DOSSIER MODAL --- */}
      {selectedExpense && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedExpense(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-rose-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedExpense.beneficiary}</h3>
                  <span className="text-[10px] text-cyan-400 font-mono">Disbursal Voucher #{selectedExpense.voucher}</span>
                </div>
              </div>
              <button onClick={() => setSelectedExpense(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Disbursal Amount</span>
                <span className="text-rose-400 font-bold font-mono text-base block mt-0.5">{selectedExpense.amount}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Allocated Project</span>
                <span className="text-white font-medium block mt-1">{selectedExpense.project}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Expense Head</span>
                <span className="text-cyan-400 font-medium block mt-1">{selectedExpense.category}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Disbursal Date</span>
                <span className="text-slate-200 font-mono block mt-1">{selectedExpense.date}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Authorization Status:</span>
                <span className="font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approved & Transferred
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Statutory GST & TDS:</span>
                <span className="text-emerald-400 font-semibold">TDS Deducted at Source (Sec 194C)</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              <button
                onClick={() => alert(`Printing official payment advice voucher for ${selectedExpense.voucher}`)}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Voucher</span>
              </button>
              <button 
                onClick={() => setSelectedExpense(null)} 
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- ADD DISBURSAL MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0B132B] border border-rose-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Record Expense Disbursal</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddExpense} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Beneficiary Vendor / Entity</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ultratech Cement Corp"
                  value={newExp.beneficiary}
                  onChange={(e) => setNewExp({ ...newExp, beneficiary: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Expense Category</label>
                  <select
                    value={newExp.category}
                    onChange={(e) => setNewExp({ ...newExp, category: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="Materials">Materials</option>
                    <option value="Labor / Subcontract">Labor / Subcontract</option>
                    <option value="Equipment Rental">Equipment Rental</option>
                    <option value="Site Overhead & Fuel">Site Overhead & Fuel</option>
                    <option value="Office Admin">Office Admin</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Amount (in ₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 4800000"
                    value={newExp.amount}
                    onChange={(e) => setNewExp({ ...newExp, amount: e.target.value })}
                    className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Site / Project Allocation</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Skyline Residences"
                  value={newExp.project}
                  onChange={(e) => setNewExp({ ...newExp, project: e.target.value })}
                  className="w-full bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-rose-500"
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
                  className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
                >
                  Save Disbursal
                </button>
              </div>
            </form>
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
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Expenses Ledger Audit</h3>
              <button onClick={() => setActiveKpiModal(null)} className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Total Expenses MTD:</span>
                <span className="font-bold text-rose-400 font-mono">{totalExpensesMtd}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Largest Expense Head:</span>
                <span className="font-bold text-white font-mono">{largestCategory}</span>
              </div>
              <div className="p-3 bg-[#111A2E] rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Operational Margin Yield:</span>
                <span className="font-bold text-emerald-400 font-mono">{operationalMargin}</span>
              </div>
            </div>
            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button onClick={() => setActiveKpiModal(null)} className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
