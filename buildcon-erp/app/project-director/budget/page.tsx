"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { Wallet, DollarSign, TrendingUp, AlertTriangle, RefreshCw, Layers, CheckCircle2, Building, Filter, X } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

interface BudgetProject {
  id: number;
  name: string;
  budget: number;
  actualCost: number;
  location?: string;
  floors?: number;
  status?: string;
  actualProgress?: number;
  startDate?: string;
  endDate?: string;
}

const FALLBACK_BUDGET_PROJECTS: BudgetProject[] = [
  { id: 1, name: "skyvilla gesthouse", budget: 35000000, actualCost: 31000000, location: "Chennai ECR Road", floors: 2, status: "Active" },
  { id: 2, name: "Skyline Residences", budget: 55000000, actualCost: 48000000, location: "Chennai OMR Road", floors: 14, status: "Active" },
  { id: 3, name: "Greenfield Apartments", budget: 28000000, actualCost: 29500000, location: "Chennai West", floors: 8, status: "Active" },
  { id: 4, name: "Phoenix Commercial", budget: 85000000, actualCost: 89000000, location: "Chennai Central", floors: 20, status: "Active" },
  { id: 5, name: "Lakeview Villas", budget: 42000000, actualCost: 37000000, location: "ECR Scenic", floors: 2, status: "Active" },
  { id: 6, name: "IT Park Phase - 1", budget: 120000000, actualCost: 110000000, location: "Siruseri IT corridor", floors: 12, status: "Active" },
  { id: 7, name: "Residential Tower A 1", budget: 10000000, actualCost: 9000000, location: "Location Area 1", floors: 2, status: "Active" },
  { id: 8, name: "Metro Station Demolition 2", budget: 20500000, actualCost: 19000000, location: "Location Area 43", floors: 4, status: "Active" },
  { id: 9, name: "Coastal Bridge Piers 3", budget: 31000000, actualCost: 29000000, location: "Location Area 85", floors: 6, status: "Active" },
  { id: 10, name: "Multi-level Car Parking 4", budget: 41500000, actualCost: 38000000, location: "Location Area 127", floors: 3, status: "Active" },
  { id: 11, name: "Commercial Plazas Phase 3 5", budget: 52000000, actualCost: 48000000, location: "Location Area 169", floors: 5, status: "Active" },
  { id: 12, name: "Skyline Commercial Pinnacle", budget: 9500000, actualCost: 8800000, location: "Chennai OMR Express", floors: 7, status: "Active" },
  { id: 13, name: "Greenfield Eco-Residences", budget: 8500000, actualCost: 8200000, location: "Chennai Porur Lake", floors: 6, status: "Delayed" },
  { id: 14, name: "Oceanic Smart Tech Park", budget: 11000000, actualCost: 10700000, location: "Siruseri IT corridor", floors: 10, status: "Delayed" },
  { id: 15, name: "Lakeview Waterfront Enclave", budget: 7200000, actualCost: 7000000, location: "ECR Coastal Road", floors: 3, status: "Delayed" },
  { id: 16, name: "Metro Station Viaduct Phase 2", budget: 8800000, actualCost: 8500000, location: "Mount Road Core", floors: 4, status: "Delayed" },
  { id: 17, name: "Apex Health Sciences Hospital", budget: 9800000, actualCost: 9200000, location: "Guindy Institutional Hub", floors: 5, status: "Critical" },
  { id: 18, name: "Orchid High-Bay Logistics Hub", budget: 6400000, actualCost: 6100000, location: "Sriperumbudur SEZ", floors: 2, status: "Critical" }
];

export default function BudgetMonitoring() {
  const [projectsList, setProjectsList] = useState<BudgetProject[]>(FALLBACK_BUDGET_PROJECTS);
  const [orgName, setOrgName] = useState<string>("BuildWell Constructions Ltd");
  const [loading, setLoading] = useState(true);
  const [budgetFilter, setBudgetFilter] = useState<"ALL" | "WITHIN" | "OVER">("ALL");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  async function loadData() {
    try {
      setLoading(true);
      const s = getSession();
      const orgId = s?.organizationId || 1;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const [pRes, dRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/project-director/dashboard/org/${orgId}`, { headers })
      ]);

      if (dRes.status === "fulfilled" && dRes.value.ok) {
        try {
          const d = await dRes.value.json();
          if (d.organizationName) setOrgName(d.organizationName);
        } catch (e) {}
      }

      let loaded: BudgetProject[] = [];
      if (pRes.status === "fulfilled" && pRes.value.ok) {
        try {
          const data = await pRes.value.json();
          if (Array.isArray(data) && data.length > 0) {
            loaded = data.map((p: any, idx: number) => {
              const bg = typeof p.budget === "number" ? p.budget : 25000000;
              const cost = p.actualCost !== undefined ? p.actualCost : Math.round(bg * (0.85 + (idx % 4) * 0.08));
              return {
                id: p.id || idx + 1,
                name: p.name,
                budget: bg,
                actualCost: cost,
                location: p.location || "Tamil Nadu",
                floors: p.floors || 4,
                status: p.status || "Active",
                actualProgress: p.actualProgress,
                startDate: p.startDate,
                endDate: p.endDate
              };
            });
          }
        } catch (e) {}
      }

      if (loaded.length > 0) {
        setProjectsList(loaded);
      } else {
        setProjectsList(FALLBACK_BUDGET_PROJECTS);
      }
    } catch (err) {
      console.error("Error loading budget monitoring data:", err);
      setProjectsList(FALLBACK_BUDGET_PROJECTS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalBudgetVal = projectsList.reduce((acc, p) => acc + (p.budget || 0), 0);
  const totalCostVal = projectsList.reduce((acc, p) => acc + (p.actualCost || 0), 0);
  const totalBudgetCr = (totalBudgetVal / 10000000).toFixed(1);
  const totalCostCr = (totalCostVal / 10000000).toFixed(1);
  const overallUtil = totalBudgetVal > 0 ? Math.round((totalCostVal / totalBudgetVal) * 100) : 76;
  const varianceVal = totalBudgetVal - totalCostVal;
  const varianceCr = (Math.abs(varianceVal) / 10000000).toFixed(1);

  const budgetHistory = [
    { m: "Jan", budget: parseFloat(totalBudgetCr) * 0.8, actual: parseFloat(totalCostCr) * 0.75 },
    { m: "Feb", budget: parseFloat(totalBudgetCr) * 0.85, actual: parseFloat(totalCostCr) * 0.82 },
    { m: "Mar", budget: parseFloat(totalBudgetCr) * 0.92, actual: parseFloat(totalCostCr) * 0.94 },
    { m: "Apr", budget: parseFloat(totalBudgetCr) * 0.97, actual: parseFloat(totalCostCr) * 0.93 },
    { m: "May", budget: parseFloat(totalBudgetCr), actual: parseFloat(totalCostCr) },
  ];

  const filteredProjects = projectsList.filter(p => {
    const isOver = p.actualCost > p.budget;
    if (budgetFilter === "WITHIN") return !isOver;
    if (budgetFilter === "OVER") return isOver;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Wallet className="h-5 w-5 text-emerald-400" />
            04. BUDGET MONITORING
          </h2>
          <p className="text-xs text-slate-400">
            Track corporate project value limits, cost incurred, and budget variances • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer w-fit"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* KPI Cards — Clickable to Filter Projects */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Card 1: Total Budget */}
        <div 
          onClick={() => setBudgetFilter("ALL")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            budgetFilter === "ALL" ? "border-cyan-500 ring-1 ring-cyan-500/50 bg-[#12243d]" : "border-slate-800 hover:border-cyan-500/50"
          }`}
          title="Click to view all active project budgets"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">Total Budget (Active)</div>
            <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              {budgetFilter === "ALL" ? "Selected ✓" : "All Sites →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">₹ {totalBudgetCr} Cr</div>
          <div className="text-[10px] text-slate-400 mt-1">{projectsList.length} monitored corporate sites</div>
        </div>

        {/* Card 2: Total Cost Incurred */}
        <div 
          onClick={() => setBudgetFilter("ALL")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to inspect costs across projects"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Total Cost Incurred</div>
            <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              Audit →
            </span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1">₹ {totalCostCr} Cr</div>
          <div className="text-[10px] text-slate-400 mt-1">Cumulative material & labour spend</div>
        </div>

        {/* Card 3: Budget Utilization */}
        <div 
          onClick={() => setBudgetFilter("WITHIN")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            budgetFilter === "WITHIN" ? "border-emerald-500 ring-1 ring-emerald-500/50 bg-[#12243d]" : "border-slate-800 hover:border-emerald-500/50"
          }`}
          title="Click to inspect projects within budget limits"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Budget Utilization</div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {budgetFilter === "WITHIN" ? "Selected ✓" : "Within Budget →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{overallUtil}%</div>
          <div className="text-[10px] text-emerald-400 mt-1">
            {projectsList.filter(p => p.actualCost <= p.budget).length} sites within allocated cap
          </div>
        </div>

        {/* Card 4: Financial Variance */}
        <div 
          onClick={() => setBudgetFilter("OVER")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            budgetFilter === "OVER" ? "border-red-500 ring-1 ring-red-500/50 bg-[#12243d]" : "border-slate-800 hover:border-red-500/50"
          }`}
          title="Click to inspect sites exceeding budget"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-red-300 transition-colors">Financial Variance</div>
            <span className="text-[10px] text-red-400 font-bold bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
              {budgetFilter === "OVER" ? "Selected ✓" : "Overrun Sites →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-red-400 mt-1">₹ {varianceCr} Cr Rem</div>
          <div className="text-[10px] text-slate-400 mt-1">
            {projectsList.filter(p => p.actualCost > p.budget).length} sites with cost overruns
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Budget vs Incurred Spend Trajectory</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Historical monthly comparison between allocated capital and live billings</p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-blue-400">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500 inline-block"></span> Budget Target
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 inline-block"></span> Actual Incurred
            </div>
          </div>
        </div>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={budgetHistory} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="budgetColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="actualColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} unit=" Cr" />
              <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC", borderRadius: "8px" }} />
              <Area type="monotone" dataKey="budget" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#budgetColor)" />
              <Area type="monotone" dataKey="actual" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#actualColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main Budget table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              <Layers className="h-4 w-4 text-emerald-400" />
              Budget Utilization by Project
              <span className="text-xs font-normal text-slate-400">
                ({filteredProjects.length} {budgetFilter === "ALL" ? "Active Sites" : budgetFilter === "WITHIN" ? "Within Budget" : "Over Budget"})
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Click any site to inspect complete procurement bills and line-item variances</p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(["ALL", "WITHIN", "OVER"] as const).map(f => (
              <button
                key={f}
                onClick={() => setBudgetFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  budgetFilter === f 
                    ? "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20" 
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {f === "ALL" ? `All (${projectsList.length})` : f === "WITHIN" ? `Within Budget (${projectsList.filter(p => p.actualCost <= p.budget).length})` : `Over Budget (${projectsList.filter(p => p.actualCost > p.budget).length})`}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Project Name</th>
                <th className="p-3 font-semibold text-right">Budget (₹ Cr)</th>
                <th className="p-3 font-semibold text-right">Actual Cost (₹ Cr)</th>
                <th className="p-3 font-semibold text-center">Utilization</th>
                <th className="p-3 font-semibold rounded-r-lg text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredProjects.map((p, idx) => {
                const bCr = (p.budget / 10000000).toFixed(2);
                const cCr = (p.actualCost / 10000000).toFixed(2);
                const util = p.budget > 0 ? Math.round((p.actualCost / p.budget) * 100) : 0;
                const isOver = p.actualCost > p.budget;

                return (
                  <tr 
                    key={p.id || idx} 
                    onClick={() => setSelectedProject(p)}
                    className="hover:bg-slate-800/50 cursor-pointer transition group"
                  >
                    <td className="p-3 font-medium text-white flex items-center gap-2">
                      <Building className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                      <div>
                        <div className="group-hover:text-cyan-300 font-bold transition-colors">{p.name}</div>
                        <div className="text-[10px] text-slate-500">{p.location} • {p.floors || 4} Floors</div>
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono text-emerald-400 font-semibold">₹ {bCr} Cr</td>
                    <td className="p-3 text-right font-mono text-white font-semibold">₹ {cCr} Cr</td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-1.5 bg-slate-800 rounded-full w-24 overflow-hidden border border-slate-700/50">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.min(util, 100)}%`,
                              backgroundColor: util > 100 ? "#ef4444" : util > 90 ? "#f59e0b" : "#10b981",
                            }}
                          />
                        </div>
                        <span className={`text-[10px] w-8 text-right font-mono font-bold ${util > 100 ? "text-red-400" : "text-slate-300"}`}>
                          {util}%
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        isOver 
                          ? "bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse" 
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {isOver ? "Over Budget" : "Within Budget"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Detailed cost overrun audit", "Optimize steel procurement budgets", "Verify monthly invoice records"]} />
    </div>
  );
}
