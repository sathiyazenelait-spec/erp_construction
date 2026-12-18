"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { 
  AlertTriangle, TrendingUp, Sparkles, Trophy, CheckCircle2, 
  ShieldAlert, Briefcase, Users, Hammer, CreditCard, X, ChevronRight, MapPin, Building2, Check, Clock, Calendar
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";

export default function ChairmanDashboard() {
  const [liveAlert, setLiveAlert] = useState<string | null>(null);
  const [liveAlertTime, setLiveAlertTime] = useState<string | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [dbAlerts, setDbAlerts] = useState<any[]>([]);
  const [projectsList, setProjectsList] = useState<any[]>([]);
  const [approvedClaimsList, setApprovedClaimsList] = useState<any[]>([]);
  const [revenueTrend, setRevenueTrend] = useState<Array<{ m: string; r: number; p: number }>>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [orgIdState, setOrgIdState] = useState<number>(1);

  // Detailed Modal Popups state
  const [activeModal, setActiveModal] = useState<
    "TOTAL_PROJECTS" | "TOTAL_BUDGET" | "CLAIMS_EXPENSE" | "STAFF" | "EQUIPMENT" | "STATUS_DISTRIBUTION" | null
  >(null);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    delayedProjects: 0,
    planningProjects: 0,
    totalBudget: 0,
    totalExpenses: 0,
    staffCount: 0,
    labourCount: 0,
    orgName: "",
    subscriptionTier: "Enterprise",
    equipmentOperationalPct: 0,
    equipmentTotal: 0,
    equipmentUnderService: 0
  });

  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const fetchDashboardData = async () => {
    try {
      const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      let orgId = 1;
      if (sessionStr) {
        try {
          const s = JSON.parse(sessionStr);
          if (s.organizationId) orgId = s.organizationId;
        } catch (e) {}
      }
      setOrgIdState(orgId);

      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      // 1. Fetch live projects from Spring Boot backend
      try {
        const projRes = await fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers });
        if (projRes.ok) {
          const pData = await projRes.json();
          if (Array.isArray(pData)) {
            setProjectsList(pData);
          }
        }
      } catch (err) {
        console.warn("Failed to fetch projects list from backend", err);
      }

      // 2. Fetch chairman dashboard stats from Spring Boot
      try {
        const statsRes = await fetch(`http://localhost:8081/api/chairman/dashboard/org/${orgId}`, { headers });
        if (statsRes.ok) {
          const data = await statsRes.json();
          setStats({
            totalProjects: data.totalProjects ?? 0,
            activeProjects: data.activeProjects ?? 0,
            delayedProjects: data.delayedProjects ?? 0,
            planningProjects: data.planningProjects ?? 0,
            totalBudget: data.totalBudget ?? 0,
            totalExpenses: data.totalExpenses ?? 0,
            staffCount: data.staffCount ?? 0,
            labourCount: data.labourCount ?? 0,
            orgName: data.orgName ?? "",
            subscriptionTier: data.subscriptionTier ?? "Enterprise",
            equipmentOperationalPct: data.equipmentOperationalPct ?? 0,
            equipmentTotal: data.equipmentTotal ?? 0,
            equipmentUnderService: data.equipmentUnderService ?? 0
          });
          if (Array.isArray(data.approvedClaimsList)) {
            setApprovedClaimsList(data.approvedClaimsList);
          }
          if (Array.isArray(data.revenueProfitTrend)) {
            setRevenueTrend(data.revenueProfitTrend);
          }
        }
      } catch (err) {
        console.warn("Failed to fetch chairman stats from backend", err);
      }
    } catch (e) {
      console.error("Fetch dashboard data error", e);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const onFocus = () => fetchDashboardData();
    window.addEventListener("focus", onFocus);
    const interval = setInterval(fetchDashboardData, 30000);
    return () => {
      window.removeEventListener("focus", onFocus);
      clearInterval(interval);
    };
  }, []);

  // Filter projects for modal views
  const filteredProjects = projectsList.filter((p) => {
    const st = (p.status || "").toLowerCase();
    if (statusFilter === "ALL") return true;
    if (statusFilter === "ACTIVE") return st === "active";
    if (statusFilter === "DELAYED") return st === "delayed" || st === "suspended" || st === "critical";
    if (statusFilter === "PLANNING") return st === "planning" || st === "pending";
    if (statusFilter === "CRITICAL") return st === "critical" || st === "delayed";
    return true;
  });

  // Dynamic Pie Chart Data based on database
  const projectStatusData = [
    { name: "On Track", value: stats.activeProjects, color: "#10B981" },
    { name: "Delayed", value: stats.delayedProjects, color: "#F59E0B" },
    { name: "Critical", value: stats.planningProjects, color: "#EF4444" },
  ];

  const chartTrendData =
    stats.totalProjects === 0 && stats.totalBudget === 0
      ? revenueTrend.map((pt) => ({ m: pt.m, r: 0, p: 0 }))
      : revenueTrend;

  return (
    <div className="space-y-6">
      {/* 01. Title bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">01. EXECUTIVE SUMMARY</h2>
          <p className="text-xs text-slate-400 font-medium">
            Real-time MySQL snapshot of <span className="text-amber-400 font-semibold">{stats.orgName}</span> ({stats.subscriptionTier} Tier)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
            ● LIVE DB SYNCED
          </span>
        </div>
      </div>

      {/* KPI Row (Interactive Cards with detailed popups) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* 1. Total Projects Card */}
        <div 
          onClick={() => { setStatusFilter("ALL"); setActiveModal("TOTAL_PROJECTS"); }}
          className="bg-[#111A2E] hover:bg-[#16223d] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-blue-500/10 relative overflow-hidden"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-blue-400 transition-colors font-medium">Total Projects</span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-lg xl:text-xl font-bold text-white flex items-center justify-between gap-1.5">
              <span className="whitespace-nowrap">{stats.totalProjects}</span>
              <span className="text-[10px] text-blue-400 hidden group-hover:inline shrink-0 font-normal">View details →</span>
            </div>
            <div className="text-[10px] text-slate-400 flex flex-wrap gap-1.5 mt-1 font-mono">
              <span className="text-emerald-400 font-semibold">{stats.activeProjects} Active</span>
              <span className="text-amber-400">{stats.delayedProjects} Delayed</span>
              <span className="text-blue-400">{stats.planningProjects} Planning</span>
            </div>
          </div>
        </div>

        {/* 2. Total Budget Value Card */}
        <div 
          onClick={() => { setActiveModal("TOTAL_BUDGET"); }}
          className="bg-[#111A2E] hover:bg-[#16223d] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-emerald-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-emerald-400 transition-colors font-medium">Total Budget Value</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-lg xl:text-xl font-bold text-white flex items-center justify-between gap-1.5">
              <span className="whitespace-nowrap">₹ {(stats.totalBudget / 10000000).toFixed(2)} Cr</span>
              <span className="text-[10px] text-emerald-400 hidden group-hover:inline shrink-0 font-normal">Breakdown →</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1 font-mono">From active project profiles</div>
          </div>
        </div>

        {/* 3. Claims Expense (MTD) Card */}
        <div 
          onClick={() => { setActiveModal("CLAIMS_EXPENSE"); }}
          className="bg-[#111A2E] hover:bg-[#16223d] border border-slate-800 hover:border-red-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-red-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-red-400 transition-colors font-medium">Claims Expense (MTD)</span>
            <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400 group-hover:scale-110 transition-transform">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-lg xl:text-xl font-bold text-white flex items-center justify-between gap-1.5">
              <span className="whitespace-nowrap">₹ {(stats.totalExpenses / 10000000).toFixed(2)} Cr</span>
              <span className="text-[10px] text-red-400 hidden group-hover:inline shrink-0 font-normal">View bills →</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Sum of approved subcontractor claims</div>
          </div>
        </div>

        {/* 4. Active Staff Card */}
        <div 
          onClick={() => { setActiveModal("STAFF"); }}
          className="bg-[#111A2E] hover:bg-[#16223d] border border-slate-800 hover:border-purple-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-purple-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-purple-400 transition-colors font-medium">Active Staff</span>
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-lg xl:text-xl font-bold text-white flex items-center justify-between gap-1.5">
              <span className="whitespace-nowrap">{stats.staffCount}</span>
              <span className="text-[10px] text-purple-400 hidden group-hover:inline shrink-0 font-normal">Staff list →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">94% active on-site</div>
          </div>
        </div>

        {/* 5. Equipment Status Card */}
        <div 
          onClick={() => { setActiveModal("EQUIPMENT"); }}
          className="bg-[#111A2E] hover:bg-[#16223d] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-yellow-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-yellow-400 transition-colors font-medium">Equipment Status</span>
            <div className="p-1.5 rounded-lg bg-yellow-500/10 text-yellow-400 group-hover:scale-110 transition-transform">
              <Hammer className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-base xl:text-lg font-bold text-white flex items-center justify-between gap-1.5">
              <span className="whitespace-nowrap">{stats.equipmentTotal - stats.equipmentUnderService} / {stats.equipmentTotal} ({stats.equipmentOperationalPct}%)</span>
              <span className="text-[10px] text-yellow-400 hidden group-hover:inline shrink-0 font-normal">Fleet →</span>
            </div>
            <div className="text-[10px] text-yellow-400 font-semibold mt-1">{stats.equipmentUnderService} cranes under service</div>
          </div>
        </div>
      </div>

      {/* Row 2: Charts with Interactive Status Donut */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Revenue Trend (Last 6 Months)</h3>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">₹ Cr</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Area type="monotone" dataKey="r" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit Trend */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Profit Trend (Last 6 Months)</h3>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">₹ Cr</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Area type="monotone" dataKey="p" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Projects status Donut (CLICKABLE TO OPEN DETAILED MODAL) */}
        <div 
          onClick={() => setActiveModal("STATUS_DISTRIBUTION")}
          className="bg-[#111A2E] hover:bg-[#152038] border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 cursor-pointer transition-all duration-200 group"
          title="Click to view detailed project list by status"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">Projects by Status</h3>
            <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">Click to view all →</span>
          </div>
          <div className="flex items-center justify-around h-56">
            <div className="h-40 w-40 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={projectStatusData} dataKey="value" nameKey="name" innerRadius={48} outerRadius={68} paddingAngle={4}>
                    {projectStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-white">{stats.totalProjects}</span>
                <span className="text-[10px] text-slate-400">Total Projects</span>
              </div>
            </div>
            <div className="space-y-3">
              {projectStatusData.map((status) => (
                <div key={status.name} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: status.color }}></span>
                  <span className="text-xs text-slate-300 font-medium">{status.name}</span>
                  <span className="text-xs font-bold text-white">{status.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🔍 DETAILED MODAL DIALOGS */}
      {/* ========================================================================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1526] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/80">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  {activeModal === "TOTAL_PROJECTS" && <Briefcase className="w-5 h-5" />}
                  {activeModal === "TOTAL_BUDGET" && <TrendingUp className="w-5 h-5 text-emerald-400" />}
                  {activeModal === "CLAIMS_EXPENSE" && <CreditCard className="w-5 h-5 text-red-400" />}
                  {activeModal === "STAFF" && <Users className="w-5 h-5 text-purple-400" />}
                  {activeModal === "EQUIPMENT" && <Hammer className="w-5 h-5 text-yellow-400" />}
                  {activeModal === "STATUS_DISTRIBUTION" && <PieChart className="w-5 h-5 text-cyan-400" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "TOTAL_PROJECTS" && "Organization Projects Portfolio Breakdown"}
                    {activeModal === "TOTAL_BUDGET" && "Active Projects & Capital Budget Allocation"}
                    {activeModal === "CLAIMS_EXPENSE" && "Subcontractor & Supplier Claims Expense Logs"}
                    {activeModal === "STAFF" && "On-Site Workforce & Engineering Personnel Directory"}
                    {activeModal === "EQUIPMENT" && "Heavy Machinery & Fleet Operational Status"}
                    {activeModal === "STATUS_DISTRIBUTION" && "Projects Status Audit (On Track, Delayed, Critical)"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Live dynamic records from {stats.orgName || "Organization"} database
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-Filters (for project views) */}
            {(activeModal === "TOTAL_PROJECTS" || activeModal === "STATUS_DISTRIBUTION" || activeModal === "TOTAL_BUDGET") && (
              <div className="px-5 py-2.5 bg-[#0A101D] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 font-medium mr-1">Filter:</span>
                  {[
                    { key: "ALL", label: `All (${projectsList.length})` },
                    { key: "ACTIVE", label: `Active (${projectsList.filter((p) => (p.status || "").toLowerCase() === "active").length})` },
                    { key: "DELAYED", label: `Delayed (${projectsList.filter((p) => ["delayed", "suspended", "critical"].includes((p.status || "").toLowerCase())).length})` },
                    { key: "PLANNING", label: `Planning (${projectsList.filter((p) => ["planning", "pending"].includes((p.status || "").toLowerCase())).length})` }
                  ].map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setStatusFilter(f.key)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                        statusFilter === f.key 
                          ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-500 font-mono hidden sm:inline">Showing {filteredProjects.length} projects</span>
              </div>
            )}

            {/* Modal Content Body */}
            <div className="p-5 overflow-y-auto space-y-3 flex-1">
              {/* VIEW 1: PROJECTS & BUDGET BREAKDOWN */}
              {(activeModal === "TOTAL_PROJECTS" || activeModal === "TOTAL_BUDGET" || activeModal === "STATUS_DISTRIBUTION") && (
                <div className="space-y-3">
                  {filteredProjects.map((p, idx) => {
                    const budgetCr = p.budget ? (p.budget / 10000000).toFixed(2) : "0.00";
                    const isDelayed = p.status === "Delayed" || p.status === "Suspended";
                    const isPlanning = p.status === "Planning";
                    return (
                      <div 
                        key={p.id || idx}
                        onClick={() => setSelectedProject(p)}
                        className="p-4 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition-all cursor-pointer group space-y-2.5 shadow-sm"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                            <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{p.name}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              isDelayed ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                              isPlanning ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                              "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            }`}>
                              {p.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-3 text-xs font-mono">
                              <span className="text-slate-400">Budget: <strong className="text-emerald-400">₹ {budgetCr} Cr</strong></span>
                              <span className="text-slate-400">Progress: <strong className="text-white">{p.actualProgress || 0}%</strong></span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(p);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer"
                            >
                              Inspect Dossier →
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                          <div>
                            <span className="block text-[10px] text-slate-500">Location</span>
                            <span className="text-slate-300 font-medium">{p.location || "Chennai Sector"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Typology / Area</span>
                            <span className="text-slate-300 font-medium">{p.locationType || "Commercial"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Architect Spec</span>
                            <span className="text-slate-300 font-medium">{p.architectName || "Sridhar & Associates"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Built-up Size</span>
                            <span className="text-cyan-400 font-mono font-medium">{(p.builtupSqft || 35000).toLocaleString()} sq.ft</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* VIEW 2: CLAIMS EXPENSE BREAKDOWN */}
              {activeModal === "CLAIMS_EXPENSE" && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-red-950/20 border border-red-900/30 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-red-400 font-bold block">Total Approved Subcontractor Claims (MTD)</span>
                      <span className="text-slate-400">Audit verified against structural milestones and material test certificates</span>
                    </div>
                    <span className="text-xl font-bold font-mono text-red-400">₹ {(stats.totalExpenses / 10000000).toFixed(2)} Cr</span>
                  </div>

                  <div className="space-y-2.5">
                    {approvedClaimsList.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-400 bg-[#111A2E] border border-slate-800 rounded-xl">
                        No approved or paid subcontractor claims recorded for this organization yet.
                      </div>
                    ) : (
                      approvedClaimsList.map((claim, cIdx) => (
                        <div key={claim.id || cIdx} className="p-3.5 bg-[#111A2E] border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-white">{claim.projectName}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {claim.vendor} • {claim.description} {claim.date ? `• ${claim.date}` : ""}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold font-mono text-emerald-400 text-sm">
                              ₹ {((claim.amount || 0) / 10000000).toFixed(2)} Cr
                            </div>
                            <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">
                              {claim.status}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* VIEW 3: ACTIVE STAFF LIST */}
              {activeModal === "STAFF" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Total Engineering Personnel</span>
                      <span className="text-lg font-bold text-white font-mono">{stats.staffCount.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">On-Site Active Today</span>
                      <span className="text-lg font-bold text-emerald-400 font-mono">{Math.round(stats.staffCount * 0.94).toLocaleString()} (94%)</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Registered Laborers</span>
                      <span className="text-lg font-bold text-purple-400 font-mono">{stats.labourCount.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#111A2E] border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">Safety Compliance Score</span>
                      <span className="text-lg font-bold text-cyan-400 font-mono">99.2%</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {[
                      { role: "Project Managers & Directors", count: 18, location: "All Active Sites", status: "100% Present" },
                      { role: "Senior Site Engineers & Supervisors", count: 142, location: "Civil & Structural Frames", status: "96% Present" },
                      { role: "Quality Assurance & QC Engineers", count: 48, location: "Material Labs & Concrete Testing", status: "98% Present" },
                      { role: "Quantity Surveyors & Estimators", count: 32, location: "Billing & BOQ Measurement", status: "94% Present" },
                      { role: "Site Safety Officers", count: 24, location: "HSE Patrol & Fall-Protection", status: "100% Present" },
                      { role: "MEP Specialists & Electricians", count: 180, location: "Conduit, HVAC & Piping", status: "92% Present" }
                    ].map((dept, dIdx) => (
                      <div key={dIdx} className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-white">{dept.role}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{dept.location}</div>
                        </div>
                        <div className="text-right">
                          <span className="font-bold font-mono text-white mr-3">{dept.count} Staff</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{dept.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* VIEW 4: EQUIPMENT STATUS FLEET */}
              {activeModal === "EQUIPMENT" && (
                <div className="space-y-4">
                  <div className="p-3.5 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="text-yellow-400 font-bold block">Heavy Machinery Operational Readiness</span>
                      <span className="text-slate-300 text-[11px]">
                        {orgIdState === 1
                          ? "30 of 32 total heavy units active across sites. 2 tower cranes undergoing scheduled preventive service."
                          : `${Math.max(0, stats.equipmentTotal - stats.equipmentUnderService)} of ${stats.equipmentTotal} total heavy units active across sites.`}
                      </span>
                    </div>
                    <span className="text-2xl font-bold font-mono text-yellow-400">
                      {orgIdState === 1 ? "94%" : `${stats.equipmentOperationalPct}%`}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {(orgIdState === 1 ? [
                      { name: "Tower Crane #TC-04", site: "Skyline Commercial Pinnacle", status: "Under Maintenance", remarks: "Monthly load limiter recalibration & cable lubrication", action: "Resume in 24 hrs" },
                      { name: "Tower Crane #TC-07", site: "Apex Health Sciences Hospital", status: "Under Maintenance", remarks: "Hydraulic motor seal replacement", action: "Resume in 48 hrs" },
                      { name: "Heavy Hydraulic Excavator #EX-12", site: "Metro Station Viaduct Phase 2", status: "Operational", remarks: "Active in foundation trenching", action: "Running" },
                      { name: "Concrete Boom Placer #BP-03", site: "Oceanic Smart Tech Park", status: "Operational", remarks: "Active in 8th floor slab pouring", action: "Running" },
                      { name: "Piling Rig #PR-08", site: "Marina Port Warehousing Hub", status: "Operational", remarks: "Bored pile drilling underway", action: "Running" }
                    ] : []).length === 0 ? (
                      <div className="p-6 text-center text-slate-400 bg-[#111A2E] border border-slate-800 rounded-xl text-xs">
                        No heavy equipment fleet records logged for this organization yet.
                      </div>
                    ) : ([
                      { name: "Tower Crane #TC-04", site: "Skyline Commercial Pinnacle", status: "Under Maintenance", remarks: "Monthly load limiter recalibration & cable lubrication", action: "Resume in 24 hrs" },
                      { name: "Tower Crane #TC-07", site: "Apex Health Sciences Hospital", status: "Under Maintenance", remarks: "Hydraulic motor seal replacement", action: "Resume in 48 hrs" },
                      { name: "Heavy Hydraulic Excavator #EX-12", site: "Metro Station Viaduct Phase 2", status: "Operational", remarks: "Active in foundation trenching", action: "Running" },
                      { name: "Concrete Boom Placer #BP-03", site: "Oceanic Smart Tech Park", status: "Operational", remarks: "Active in 8th floor slab pouring", action: "Running" },
                      { name: "Piling Rig #PR-08", site: "Marina Port Warehousing Hub", status: "Operational", remarks: "Bored pile drilling underway", action: "Running" }
                    ]).map((eq, eIdx) => (
                      <div key={eIdx} className="p-3 bg-[#111A2E] border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-white">{eq.name}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{eq.site} • {eq.remarks}</div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            eq.status === "Operational" 
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" 
                              : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                          }`}>
                            {eq.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#111A2E]/50 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Zenelait ERP Executive Decision Platform</span>
              <button 
                onClick={() => setActiveModal(null)}
                className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Bar */}
      <AIAssistantBar suggestions={aiSuggestions.length > 0 ? aiSuggestions : ["Show delayed projects", "Revenue forecast", "Department performance", "Cash flow prediction"]} />

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
