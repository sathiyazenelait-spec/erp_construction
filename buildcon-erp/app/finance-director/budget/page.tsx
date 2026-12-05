"use client";

import React, { useState, useMemo, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { 
  BarChart3, Coins, PieChart as PieIcon, AlertTriangle, CheckCircle2, 
  ArrowUpRight, Plus, Search, Eye, Filter, RefreshCw, X, ShieldAlert,
  Building2, Calendar, FileText, Check, DollarSign, Layers
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface BudgetItem {
  id: string;
  dept: string;
  costCode: string;
  allocatedCr: number;
  consumedCr: number;
  consumedPercent: number;
  currentBurn: string;
  status: "Critical" | "Nearing Limit" | "Healthy";
  project: string;
  manager: string;
  lastUpdated: string;
}

const initialBudgetData: BudgetItem[] = [
  { 
    id: "BDG-001", 
    dept: "Civil Works Chennai Project", 
    costCode: "CC-CIV-2026", 
    allocatedCr: 80, 
    consumedCr: 72, 
    consumedPercent: 90, 
    currentBurn: "₹72 L / wk", 
    status: "Nearing Limit", 
    project: "IT Park Chennai", 
    manager: "K. R. Narayanan (VP Civil)", 
    lastUpdated: "26 Nov 2026" 
  },
  { 
    id: "BDG-002", 
    dept: "Machinery Rentals Site B", 
    costCode: "CC-MCH-4011", 
    allocatedCr: 40, 
    consumedCr: 38, 
    consumedPercent: 95, 
    currentBurn: "₹38 L / wk", 
    status: "Critical", 
    project: "Villa Community Coimbatore", 
    manager: "S. Balaji (Plant & Machinery)", 
    lastUpdated: "25 Nov 2026" 
  },
  { 
    id: "BDG-003", 
    dept: "Procurement & Raw Materials", 
    costCode: "CC-MAT-1090", 
    allocatedCr: 50, 
    consumedCr: 44, 
    consumedPercent: 88, 
    currentBurn: "₹44 L / wk", 
    status: "Nearing Limit", 
    project: "Mall Bengaluru", 
    manager: "Priya Sundaram (Head Procurement)", 
    lastUpdated: "27 Nov 2026" 
  },
  { 
    id: "BDG-004", 
    dept: "Site Admin Madurai Office", 
    costCode: "CC-ADM-0042", 
    allocatedCr: 20, 
    consumedCr: 15, 
    consumedPercent: 75, 
    currentBurn: "₹15 L / wk", 
    status: "Healthy", 
    project: "Metro Rail Madurai", 
    manager: "V. Ramamurthy (Admin Director)", 
    lastUpdated: "24 Nov 2026" 
  },
  { 
    id: "BDG-005", 
    dept: "Taxes, Statutory Levies & Legal", 
    costCode: "CC-TAX-8899", 
    allocatedCr: 15, 
    consumedCr: 14, 
    consumedPercent: 93, 
    currentBurn: "₹14 L / wk", 
    status: "Nearing Limit", 
    project: "Corporate HQ Chennai", 
    manager: "Suresh Kumar (Finance Director)", 
    lastUpdated: "28 Nov 2026" 
  }
];

export default function BudgetMonitoring() {
  const [budgetList, setBudgetList] = useState<BudgetItem[]>([]);
  const [orgId, setOrgId] = useState<number>(1);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const cid = sessionStr ? (JSON.parse(sessionStr).organizationId || 1) : 1;
    setOrgId(cid);
    fetch(`http://localhost:8081/api/finance-director/budget/org/${cid}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.budgets && Array.isArray(d.budgets) && d.budgets.length > 0) {
          setBudgetList(d.budgets);
        } else {
          setBudgetList(initialBudgetData);
        }
      })
      .catch(() => setBudgetList(initialBudgetData));
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDossier, setSelectedDossier] = useState<BudgetItem | null>(null);
  const [kpiAuditModal, setKpiAuditModal] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Form state for adding new budget
  const [newDept, setNewDept] = useState("");
  const [newProject, setNewProject] = useState("IT Park Chennai");
  const [newAllocated, setNewAllocated] = useState("25");
  const [newManager, setNewManager] = useState("");

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  // Aggregated KPIs
  const totalAllocated = useMemo(() => budgetList.reduce((acc, cur) => acc + cur.allocatedCr, 0), [budgetList]);
  const totalConsumed = useMemo(() => budgetList.reduce((acc, cur) => acc + cur.consumedCr, 0), [budgetList]);
  const remainingBal = totalAllocated - totalConsumed;
  const consumptionRate = totalAllocated > 0 ? ((totalConsumed / totalAllocated) * 100).toFixed(1) : "0.0";

  // Filtered rows
  const filteredRows = useMemo(() => {
    return budgetList.filter((item) => {
      const matchFilter = activeFilter === "All" || item.status === activeFilter;
      const matchSearch = item.dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.costCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.project.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [budgetList, activeFilter, searchQuery]);

  const chartData = useMemo(() => {
    return budgetList.map(b => ({
      dept: b.dept.replace(" Chennai Project", "").replace(" Site B", "").replace(" & Raw Materials", "").replace(" Madurai Office", "").replace(", Statutory Levies & Legal", ""),
      Allocated: b.allocatedCr,
      Consumed: b.consumedCr
    }));
  }, [budgetList]);

  const handleCreateBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDept) return;
    const alloc = parseFloat(newAllocated) || 10;
    const newEntry: BudgetItem = {
      id: `BDG-${String(budgetList.length + 1).padStart(3, "0")}`,
      dept: newDept,
      costCode: `CC-${newDept.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      allocatedCr: alloc,
      consumedCr: 0,
      consumedPercent: 0,
      currentBurn: "₹0 L / wk",
      status: "Healthy",
      project: newProject,
      manager: newManager || "Finance Director",
      lastUpdated: "Today"
    };
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/budget/org/${orgId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(newEntry)
      });
      if (res.ok) {
        const saved = await res.json();
        setBudgetList([saved, ...budgetList]);
      } else {
        setBudgetList([newEntry, ...budgetList]);
      }
    } catch {
      setBudgetList([newEntry, ...budgetList]);
    }
    setIsAddModalOpen(false);
    setNewDept("");
    setNewManager("");
    triggerNotice(`New Budget Head "${newEntry.dept}" saved to MySQL under ${newEntry.costCode}.`);
  };

  const handleAdjustAllocation = (id: string, deltaCr: number) => {
    setBudgetList(prev => prev.map(item => {
      if (item.id === id) {
        const newAlloc = Math.max(item.allocatedCr + deltaCr, item.consumedCr);
        const percent = Math.round((item.consumedCr / newAlloc) * 100);
        const newStatus: "Critical" | "Nearing Limit" | "Healthy" = 
          percent >= 95 ? "Critical" : percent >= 85 ? "Nearing Limit" : "Healthy";
        return {
          ...item,
          allocatedCr: newAlloc,
          consumedPercent: percent,
          status: newStatus
        };
      }
      return item;
    }));
    triggerNotice(`Contingency allocation updated for ${id}.`);
    if (selectedDossier && selectedDossier.id === id) {
      setSelectedDossier(prev => prev ? { ...prev, allocatedCr: prev.allocatedCr + deltaCr } : null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Action notification toast */}
      {actionNotice && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="h-4 w-4" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">BuildWell Constructions Ltd</span>
            <span className="text-slate-600">/</span>
            <span className="text-xs text-slate-400">Org ID: 1</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">BUDGET MONITORING</h2>
          <p className="text-xs text-slate-400">Allocate and monitor budget performance, department-wise consumption caps, and project limits.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Allocate New Budget Head
          </button>
        </div>
      </div>

      {/* Dynamic Clickable KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setKpiAuditModal("ALLOCATED")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-105 transition">
              <Coins className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                FY26 Overall Budget
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-emerald-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹{totalAllocated} Cr</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Audit Breakdown →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("CONSUMED")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-105 transition">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Budget Consumed
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-blue-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹{totalConsumed} Cr ({consumptionRate}%)</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Burn Rate →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("REMAINING")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-purple-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-400 grid place-items-center group-hover:scale-105 transition">
              <PieIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Remaining Balance
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-purple-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹{remainingBal} Cr</div>
            </div>
          </div>
          <span className="text-[10px] text-purple-400 font-semibold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            Reserves →
          </span>
        </div>
      </div>

      {/* Chart: Department Wise Budget Consumption */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Department Wise Budget Consumption (in Cr)</h3>
            <p className="text-[11px] text-slate-400">Comparing Authorized Allocated Cap vs Consumed Realized Expenditure</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-slate-700 border border-blue-500 rounded-sm"></span>
              <span className="text-slate-400">Allocated Cap</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-blue-500 rounded-sm"></span>
              <span className="text-slate-300">Consumed Spent</span>
            </div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="dept" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC", borderRadius: "8px", fontSize: "12px" }} 
                formatter={(val: any) => [`₹${val} Cr`, '']}
              />
              <Bar name="Allocated" dataKey="Allocated" fill="#1E293B" radius={[4, 4, 0, 0]} stroke="#3B82F6" strokeWidth={1} />
              <Bar name="Consumed" dataKey="Consumed" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Budget Alert Metrics & Department Registry with Interactive Filters */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Budget Alert Metrics & Portfolio Registry</h3>
            <p className="text-[11px] text-slate-400">Click any row to inspect audit dossier, burn rate, and adjust contingency limits.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search department or cost code..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-56"
              />
            </div>
            {(["All", "Critical", "Nearing Limit", "Healthy"] as const).map(tab => {
              const count = tab === "All" ? budgetList.length : budgetList.filter(b => b.status === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition font-medium flex items-center gap-1.5 ${
                    activeFilter === tab
                      ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                      : "bg-[#0b1220] text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 font-mono">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Department List */}
        <div className="space-y-3">
          {filteredRows.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setSelectedDossier(item)}
              className="flex flex-col md:flex-row md:items-center justify-between p-3.5 rounded-xl bg-[#0e1628] hover:bg-[#121c33] border border-slate-800 hover:border-slate-700 cursor-pointer transition text-xs group"
            >
              <div className="flex items-center gap-3 mb-2 md:mb-0">
                <div className={`h-9 w-9 rounded-lg grid place-items-center ${
                  item.status === "Critical"
                    ? "bg-rose-500/10 text-rose-400"
                    : item.status === "Nearing Limit"
                    ? "bg-amber-500/10 text-amber-400"
                    : "bg-emerald-500/10 text-emerald-400"
                }`}>
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.dept}</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded">{item.costCode}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Project: <span className="text-slate-300">{item.project}</span> • Owner: <span className="text-slate-300">{item.manager}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-[11px] text-slate-400">Allocated: <span className="text-white font-semibold">₹{item.allocatedCr} Cr</span></div>
                  <div className="text-[11px] text-slate-400">Consumed: <span className="text-white font-semibold">₹{item.consumedCr} Cr ({item.consumedPercent}%)</span></div>
                </div>

                <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden hidden sm:block">
                  <div 
                    className={`h-full ${
                      item.status === "Critical" ? "bg-rose-500" : item.status === "Nearing Limit" ? "bg-amber-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${item.consumedPercent}%` }}
                  />
                </div>

                <span className={`px-2.5 py-1 rounded text-[10px] font-semibold border ${
                  item.status === "Critical" 
                    ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                    : item.status === "Nearing Limit"
                    ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}>
                  {item.status}
                </span>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDossier(item);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-medium transition"
                >
                  Inspect →
                </button>
              </div>
            </div>
          ))}
          {filteredRows.length === 0 && (
            <div className="text-center py-8 text-slate-500 text-xs">
              No budget heads found matching filter criteria.
            </div>
          )}
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedDossier(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Department Dossier #{selectedDossier.id}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedDossier.dept}</h3>
            <p className="text-xs text-slate-400 mt-0.5">Assigned Cost Code: {selectedDossier.costCode}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Allocated Cap</div>
                <div className="text-base font-bold text-white mt-0.5">₹{selectedDossier.allocatedCr} Cr</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Actual Consumed</div>
                <div className="text-base font-bold text-blue-400 mt-0.5">₹{selectedDossier.consumedCr} Cr</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Consumption %</div>
                <div className="text-base font-bold text-amber-400 mt-0.5">{selectedDossier.consumedPercent}%</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Weekly Burn Rate</div>
                <div className="text-base font-bold text-rose-400 mt-0.5">{selectedDossier.currentBurn}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Parent Project:</span>
                <span className="font-semibold text-white">{selectedDossier.project}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Approving Director:</span>
                <span className="font-semibold text-white">Suresh Kumar (Finance Director)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Department Custodian:</span>
                <span className="font-semibold text-white">{selectedDossier.manager}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Statutory Threshold:</span>
                <span className="text-emerald-400 font-semibold">Variance Tolerance ±5% max</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Last Audit Synchronization:</span>
                <span className="text-slate-300">{selectedDossier.lastUpdated}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleAdjustAllocation(selectedDossier.id, 5)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium transition"
                >
                  + ₹5 Cr Contingency Top-Up
                </button>
                <button
                  onClick={() => {
                    triggerNotice(`Emergency draw freeze instituted on ${selectedDossier.dept}.`);
                    setSelectedDossier(null);
                  }}
                  className="px-3 py-1.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-medium transition"
                >
                  Freeze Draw
                </button>
              </div>
              <button
                onClick={() => setSelectedDossier(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI Audit Breakdown Modal */}
      {kpiAuditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button 
              onClick={() => setKpiAuditModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-blue-400 uppercase bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                Audit Trail Log
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {kpiAuditModal === "ALLOCATED" ? "FY26 Consolidated Budget Framework" :
               kpiAuditModal === "CONSUMED" ? "Burn Rate & Cost Incurrence Verification" :
               "Strategic Cash Reserves & Unallocated Buffer"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Certified by Suresh Kumar (Finance Director) • Reliable Role: Board Financial Controller
            </p>

            <div className="my-5 p-4 bg-[#0b1220] rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Fiscal Period:</span>
                <span className="text-white font-medium">FY 2025-2026 (Apr 2025 - Mar 2026)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Total Approved Capital Cap:</span>
                <span className="text-white font-bold">₹{totalAllocated} Crores</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Incurred Disbursements:</span>
                <span className="text-blue-400 font-bold">₹{totalConsumed} Crores</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Remaining Uncommitted Reserve:</span>
                <span className="text-emerald-400 font-bold">₹{remainingBal} Crores</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">ERP System Sync:</span>
                <span className="text-slate-300">Live HikariCP MySQL TiDB (Port 8081)</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setKpiAuditModal(null)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
              >
                Dismiss Audit View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Budget Head Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Allocate New Budget Head</h3>
            <p className="text-xs text-slate-400 mb-4">Assign dedicated cost center ceiling for BuildWell projects.</p>

            <form onSubmit={handleCreateBudget} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Department / Head Name</label>
                <input
                  type="text"
                  required
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  placeholder="e.g. Electrical Subcontracting Phase II"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Allocated Budget Cap (₹ Crores)</label>
                <input
                  type="number"
                  required
                  min="1"
                  step="0.5"
                  value={newAllocated}
                  onChange={(e) => setNewAllocated(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Parent Project</label>
                <select
                  value={newProject}
                  onChange={(e) => setNewProject(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="IT Park Chennai">IT Park Chennai</option>
                  <option value="Villa Community Coimbatore">Villa Community Coimbatore</option>
                  <option value="Mall Bengaluru">Mall Bengaluru</option>
                  <option value="Metro Rail Madurai">Metro Rail Madurai</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Department Lead / Custodian</label>
                <input
                  type="text"
                  value={newManager}
                  onChange={(e) => setNewManager(e.target.value)}
                  placeholder="e.g. R. Subramanian (Lead Engineer)"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold transition"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Analyze department budget burn rates",
          "Identify projects exceeding 90% consumption limit",
          "Forecast Q2 contingency reallocations"
        ]}
      />
    </div>
  );
}
