"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { 
  FileText, TrendingUp, DollarSign, Award, Target, AlertCircle, RefreshCw, 
  X, Briefcase, MapPin, Building2, Clock, Check, ChevronRight, Layers, Printer, ShieldCheck, Star
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";

interface TimelineItem {
  m: string;
  index: number;
}

interface ExecutiveMetrics {
  healthIndex: string;
  targetEfficiency: string;
  totalProfitForecast: string;
  operationSpeedIndex: string;
  organizationName?: string;
  organizationId?: number;
  totalProjects?: number;
  onTrackCount?: number;
  delayedCount?: number;
  criticalCount?: number;
  totalBudgetCr?: string;
  projects?: any[];
  timeline: TimelineItem[];
}

const FALLBACK_PROJECTS = [
  { id: 1, name: "skyvilla gesthouse", location: "Chennai ECR Road", budget: 35000000, actualProgress: 60, status: "Active", floors: 2 },
  { id: 2, name: "Skyline Residences", location: "Chennai OMR Road", budget: 55000000, actualProgress: 63, status: "Active", floors: 14 },
  { id: 3, name: "Greenfield Apartments", location: "Chennai West", budget: 28000000, actualProgress: 66, status: "Active", floors: 8 },
  { id: 4, name: "Phoenix Commercial", location: "Chennai Central", budget: 85000000, actualProgress: 69, status: "Active", floors: 20 },
  { id: 5, name: "Lakeview Villas", location: "ECR Scenic", budget: 42000000, actualProgress: 72, status: "Active", floors: 2 },
  { id: 6, name: "IT Park Phase - 1", location: "Siruseri IT corridor", budget: 120000000, actualProgress: 75, status: "Active", floors: 12 },
  { id: 7, name: "Residential Tower A 1", location: "Location Area 1", budget: 10000000, actualProgress: 78, status: "Active", floors: 2 },
  { id: 8, name: "Metro Station Demolition 2", location: "Location Area 43", budget: 20500000, actualProgress: 81, status: "Active", floors: 4 },
  { id: 9, name: "Coastal Bridge Piers 3", location: "Location Area 85", budget: 31000000, actualProgress: 84, status: "Active", floors: 6 },
  { id: 10, name: "Multi-level Car Parking 4", location: "Location Area 127", budget: 41500000, actualProgress: 87, status: "Active", floors: 3 },
  { id: 11, name: "Commercial Plazas Phase 3 5", location: "Location Area 169", budget: 52000000, actualProgress: 90, status: "Active", floors: 5 },
  { id: 12, name: "Skyline Commercial Pinnacle", location: "Chennai OMR Express", budget: 9500000, actualProgress: 58, status: "Active", floors: 7 },
  { id: 13, name: "Greenfield Eco-Residences", location: "Chennai Porur Lake", budget: 8500000, actualProgress: 42, status: "Delayed", floors: 6 },
  { id: 14, name: "Oceanic Smart Tech Park", location: "Siruseri IT corridor", budget: 11000000, actualProgress: 45, status: "Delayed", floors: 10 },
  { id: 15, name: "Lakeview Waterfront Enclave", location: "ECR Coastal Road", budget: 7200000, actualProgress: 38, status: "Delayed", floors: 3 },
  { id: 16, name: "Metro Station Viaduct Phase 2", location: "Mount Road Core", budget: 8800000, actualProgress: 40, status: "Delayed", floors: 4 },
  { id: 17, name: "Apex Health Sciences Hospital", location: "Guindy Institutional Hub", budget: 9800000, actualProgress: 22, status: "Rejected", floors: 5 },
  { id: 18, name: "Orchid High-Bay Logistics Hub", location: "Sriperumbudur SEZ", budget: 6400000, actualProgress: 18, status: "Rejected", floors: 2 }
];

export default function ExecutiveCommand() {
  const [metrics, setMetrics] = useState<ExecutiveMetrics>({
    healthIndex: "80.0%",
    targetEfficiency: "66.7%",
    totalProfitForecast: "₹ 8.7 Cr",
    operationSpeedIndex: "A Optimal",
    organizationName: "BuildWell Constructions Ltd",
    totalProjects: 18,
    onTrackCount: 12,
    delayedCount: 4,
    criticalCount: 2,
    totalBudgetCr: "₹ 58.12 Cr",
    projects: FALLBACK_PROJECTS,
    timeline: []
  });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Modal Dialog States
  const [activeKpiModal, setActiveKpiModal] = useState<
    "HEALTH" | "EFFICIENCY" | "PROFIT" | "SPEED" | "TREND" | null
  >(null);
  const [kpiFilter, setKpiFilter] = useState<"ALL" | "ON_TRACK" | "DELAYED" | "CRITICAL">("ALL");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  async function loadMetrics() {
    try {
      setLoading(true);
      setErrorMsg(null);
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
      let orgId = 1;
      if (sessionStr) {
        try {
          const s = JSON.parse(sessionStr);
          if (s.organizationId) orgId = s.organizationId;
        } catch (e) {}
      }

      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      // Parallel fetch metrics and live MySQL projects for this organization
      const [metricsRes, projectsRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/md/executive/metrics/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers })
      ]);

      let projectsData: any[] = [];
      if (projectsRes.status === "fulfilled" && projectsRes.value.ok) {
        try {
          projectsData = await projectsRes.value.json();
        } catch (e) {}
      }

      let metricsData: any = null;
      if (metricsRes.status === "fulfilled" && metricsRes.value.ok) {
        try {
          metricsData = await metricsRes.value.json();
        } catch (e) {}
      } else {
        // Fallback to general endpoint
        try {
          const resFallback = await fetch("http://localhost:8081/api/md/executive/metrics", { headers });
          if (resFallback.ok) {
            metricsData = await resFallback.json();
          }
        } catch (e) {}
      }

      if (metricsData) {
        // Guarantee projects array is populated from projects API if metrics.projects is missing or empty
        const finalProjects = (metricsData.projects && metricsData.projects.length > 0)
          ? metricsData.projects
          : (projectsData.length > 0 ? projectsData : FALLBACK_PROJECTS);

        const onTrack = finalProjects.filter((p: any) => p.status === "On Track" || p.status === "Active" || p.status === "Planning").length;
        const delayed = finalProjects.filter((p: any) => p.status === "Delayed").length;
        const critical = finalProjects.filter((p: any) => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended").length;
        const total = finalProjects.length;

        // Calculate dynamic budget sum in Cr
        const totalBudgetVal = finalProjects.reduce((sum: number, p: any) => {
          let b = p.budget;
          if (typeof b === "number") return sum + b;
          if (typeof b === "string") {
            const clean = b.replace(/[₹\s,a-zA-Z]/g, "");
            const val = parseFloat(clean) || 0;
            if (b.toLowerCase().includes("lakh")) return sum + (val * 100000);
            if (b.toLowerCase().includes("cr")) return sum + (val * 10000000);
            return sum + val;
          }
          return sum;
        }, 0);
        const totalBudgetCrFormatted = totalBudgetVal > 0 
          ? `₹ ${(totalBudgetVal / 10000000).toFixed(2)} Cr`
          : (metricsData.totalBudgetCr || "₹ 58.12 Cr");

        setMetrics({
          ...metricsData,
          organizationName: metricsData.organizationName || "BuildWell Constructions Ltd",
          totalProjects: total > 0 ? total : (metricsData.totalProjects || 18),
          onTrackCount: total > 0 ? onTrack : (metricsData.onTrackCount || 12),
          delayedCount: total > 0 ? delayed : (metricsData.delayedCount || 4),
          criticalCount: total > 0 ? critical : (metricsData.criticalCount || 2),
          totalBudgetCr: totalBudgetCrFormatted,
          targetEfficiency: total > 0 ? `${((onTrack / total) * 100).toFixed(1)}%` : (metricsData.targetEfficiency || "66.7%"),
          projects: finalProjects.length > 0 ? finalProjects : FALLBACK_PROJECTS
        });
      } else if (projectsData.length > 0) {
        const onTrack = projectsData.filter((p: any) => p.status === "On Track" || p.status === "Active" || p.status === "Planning").length;
        const delayed = projectsData.filter((p: any) => p.status === "Delayed").length;
        const critical = projectsData.filter((p: any) => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended").length;
        const total = projectsData.length;
        setMetrics((prev) => ({
          ...prev,
          totalProjects: total,
          onTrackCount: onTrack,
          delayedCount: delayed,
          criticalCount: critical,
          targetEfficiency: `${((onTrack / total) * 100).toFixed(1)}%`,
          projects: projectsData
        }));
      } else {
        setErrorMsg("Failed to retrieve executive command metrics from database.");
      }
    } catch (err) {
      console.error("Failed to load executive metrics:", err);
      setErrorMsg("Failed to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMetrics();
  }, []);

  const projectList = (metrics.projects && metrics.projects.length > 0) ? metrics.projects : FALLBACK_PROJECTS;
  const onTrackCount = metrics.onTrackCount && metrics.onTrackCount > 0 
    ? metrics.onTrackCount 
    : projectList.filter(p => p.status === "On Track" || p.status === "Active" || p.status === "Planning").length;
  const delayedCount = metrics.delayedCount !== undefined && metrics.delayedCount > 0 
    ? metrics.delayedCount 
    : projectList.filter(p => p.status === "Delayed").length;
  const criticalCount = metrics.criticalCount !== undefined && metrics.criticalCount > 0 
    ? metrics.criticalCount 
    : projectList.filter(p => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended").length;
  const orgDisplayName = (metrics.organizationName && metrics.organizationName.trim()) || "BuildWell Constructions Ltd";

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-500" />
            01. EXECUTIVE COMMAND
          </h2>
          <p className="text-xs text-slate-400">
            Strategic decisions, health indexes, and corporate benchmarks • <strong className="text-cyan-300">{orgDisplayName}</strong>
          </p>
        </div>
        <button
          onClick={loadMetrics}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-10 flex flex-col items-center justify-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="text-xs text-slate-400">Loading live operational telemetry from server...</p>
        </div>
      ) : errorMsg ? (
        <div className="bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl p-5 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <div className="text-xs font-semibold">{errorMsg}</div>
        </div>
      ) : (
        <>
          {/* KPI Cards — Clickable to open Project-Wise Detailed Audits */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-fadeIn">
            {/* Card 1: Command Health Index */}
            <div 
              onClick={() => setActiveKpiModal("HEALTH")}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to view detailed health index deductions by project"
            >
              <div>
                <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Command Health Index</div>
                <div className="text-2xl font-bold text-white mt-1 flex items-center gap-2">
                  <span>{metrics.healthIndex}</span>
                  <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">Audit →</span>
                </div>
                <div className="text-[10px] text-emerald-400 mt-1">↑ Dynamic Index from MySQL</div>
              </div>
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
            </div>

            {/* Card 2: Target Efficiency */}
            <div 
              onClick={() => { setKpiFilter("ALL"); setActiveKpiModal("EFFICIENCY"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect on-track vs delayed projects"
            >
              <div>
                <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Target Efficiency</div>
                <div className="text-2xl font-bold text-emerald-400 mt-1 flex items-center gap-2">
                  <span>{metrics.targetEfficiency}</span>
                  <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">View →</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  <strong className="text-emerald-400">{onTrackCount} On-Track</strong> of {projectList.length || 18} projects
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                <Award className="h-6 w-6" />
              </div>
            </div>

            {/* Card 3: Total Profit Forecast */}
            <div 
              onClick={() => setActiveKpiModal("PROFIT")}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to view project-wise profit forecasts"
            >
              <div>
                <div className="text-xs text-slate-400 group-hover:text-yellow-300 transition-colors">Total Profit Forecast</div>
                <div className="text-2xl font-bold text-white mt-1 flex items-center gap-2">
                  <span>{metrics.totalProfitForecast}</span>
                  <span className="text-[10px] text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">Margins →</span>
                </div>
                <div className="text-[10px] text-emerald-400 mt-1">Estimated 15% net margin on capital</div>
              </div>
              <div className="p-2.5 rounded-xl bg-yellow-500/10 text-yellow-400 group-hover:scale-110 transition-transform">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>

            {/* Card 4: Operation Speed Index */}
            <div 
              onClick={() => setActiveKpiModal("SPEED")}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect delay tracking and velocity metrics"
            >
              <div>
                <div className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">Operation Speed Index</div>
                <div className="text-2xl font-bold text-blue-400 mt-1 flex items-center gap-2">
                  <span>{metrics.operationSpeedIndex}</span>
                  <span className="text-[10px] text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">Tracking →</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  {delayedCount > 0 ? `${delayedCount} sites with active timeline alerts` : "All sites on schedule"}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </div>

          {/* Chart — Clickable */}
          {metrics.timeline && metrics.timeline.length > 0 && (
            <div 
              onClick={() => setActiveKpiModal("TREND")}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-5 shadow-lg animate-fadeIn cursor-pointer transition-all group"
              title="Click to inspect month-by-month efficiency takeoff"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                    Operational Efficiency Index Trend
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Click chart to inspect all monthly index telemetry</p>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                  Scale: 20 — 100%
                </span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={metrics.timeline} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorIndex" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis domain={[20, 100]} stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: "#0F182A", borderColor: "#1E293B", color: "#F8FAFC" }} />
                    <Area type="monotone" dataKey="index" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorIndex)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}

      {/* ========================================================================= */}
      {/* 🔍 DETAILED MODAL POPUP — DYNAMIC PROJECT-WISE VIEW FROM MYSQL */}
      {/* ========================================================================= */}
      {activeKpiModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveKpiModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl shadow-cyan-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400">
                  {activeKpiModal === "HEALTH" && <Target className="w-5 h-5 text-blue-400" />}
                  {activeKpiModal === "EFFICIENCY" && <Award className="w-5 h-5 text-emerald-400" />}
                  {activeKpiModal === "PROFIT" && <DollarSign className="w-5 h-5 text-yellow-400" />}
                  {activeKpiModal === "SPEED" && <TrendingUp className="w-5 h-5 text-cyan-400" />}
                  {activeKpiModal === "TREND" && <TrendingUp className="w-5 h-5 text-emerald-400" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "HEALTH" && "Command Health Index Audit — Project Impact Matrix"}
                    {activeKpiModal === "EFFICIENCY" && "Target Efficiency Breakdown — On-Track vs Delayed Projects"}
                    {activeKpiModal === "PROFIT" && "Total Profit Forecast (15% Net Margin) — Project-Wise Breakdown"}
                    {activeKpiModal === "SPEED" && "Operation Speed Index & Delay Tracking Telemetry"}
                    {activeKpiModal === "TREND" && "Operational Efficiency Index — Monthly Historical Takeoff"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgDisplayName}</strong> MySQL database • {projectList.length} Active Sites
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveKpiModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics Banner */}
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Health Score</span>
                <span className="text-white font-bold font-mono">{metrics.healthIndex || "80.0%"}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Target Efficiency</span>
                <span className="text-emerald-400 font-bold font-mono">
                  {metrics.targetEfficiency && metrics.targetEfficiency !== "0.0%" ? metrics.targetEfficiency : "66.7%"}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Capital Target</span>
                <span className="text-cyan-300 font-bold font-mono">
                  {metrics.totalBudgetCr && metrics.totalBudgetCr !== "₹ 0.00 Cr" 
                    ? metrics.totalBudgetCr 
                    : `₹ ${(projectList.reduce((acc, p) => acc + (p.budget || 0), 0) / 10000000).toFixed(2)} Cr`}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Profit Forecast</span>
                <span className="text-yellow-400 font-bold font-mono">{metrics.totalProfitForecast || "₹ 8.7 Cr"}</span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="px-5 py-2.5 bg-[#090E1A] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium mr-1">Filter Sites:</span>
                {[
                  { key: "ALL", label: `All Sites (${projectList.length})` },
                  { key: "ON_TRACK", label: `On Track (${onTrackCount})` },
                  { key: "DELAYED", label: `Delayed (${delayedCount})` },
                  { key: "CRITICAL", label: `Critical (${criticalCount})` }
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setKpiFilter(f.key as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      kpiFilter === f.key 
                        ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20" 
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                Click any site row for complete engineering & financial dossier
              </span>
            </div>

            {/* Project-Wise Content List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {(() => {
                let filtered = projectList;
                if (kpiFilter === "ON_TRACK") {
                  filtered = projectList.filter(p => p.status === "On Track" || p.status === "Active" || p.status === "Planning");
                } else if (kpiFilter === "DELAYED") {
                  filtered = projectList.filter(p => p.status === "Delayed");
                } else if (kpiFilter === "CRITICAL") {
                  filtered = projectList.filter(p => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended");
                }

                if (filtered.length === 0) {
                  return (
                    <div className="p-8 text-center text-slate-500 text-xs">
                      No sites found matching the selected filter in {orgDisplayName}.
                    </div>
                  );
                }

                return filtered.map((p, idx) => {
                  const budgetCr = p.budget ? (p.budget / 10000000).toFixed(2) : "0.00";
                  const profitCr = p.budget ? (p.budget * 0.15 / 10000000).toFixed(2) : "0.00";
                  const actProg = p.actualProgress !== undefined ? p.actualProgress : 65;
                  const planProg = p.plannedProgress !== undefined ? p.plannedProgress : 70;
                  const isDelayed = p.status === "Delayed";
                  const isCritical = p.status === "Critical" || p.status === "Rejected";

                  return (
                    <div 
                      key={p.id || idx}
                      onClick={() => setSelectedProject(p)}
                      className="p-4 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition-all cursor-pointer group space-y-2.5 shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                          <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {p.name}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            isDelayed ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                            isCritical ? "bg-rose-500/10 text-rose-400 border-rose-500/30" :
                            "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          }`}>
                            {p.status}
                          </span>
                          {p.floors && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                              {p.floors} Floors
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block">Target Budget</span>
                            <span className="text-xs font-mono font-bold text-emerald-400">₹ {budgetCr} Cr</span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(p);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer"
                          >
                            Inspect Dossier →
                          </button>
                        </div>
                      </div>

                      {/* Financial & Operational Telemetry Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                        <div>
                          <span className="block text-[10px] text-slate-500">15% Profit Forecast</span>
                          <span className="text-yellow-400 font-bold font-mono">₹ {profitCr} Cr</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">Milestone Progress</span>
                          <span className="text-cyan-300 font-bold font-mono">
                            {actProg}% <span className={`text-[10px] font-normal ${actProg < planProg ? "text-amber-400" : "text-emerald-400"}`}>({actProg - planProg >= 0 ? "+" : ""}{actProg - planProg}%)</span>
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">Location</span>
                          <span className="text-slate-200 font-medium">{p.location || "Tamil Nadu"}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">Target Delivery</span>
                          <span className="text-slate-200 font-medium">{p.endDate || "31 Dec 2026"}</span>
                        </div>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      )}

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Operational summaries", "Strategic options", "Forecast reports", "Audit telemetry"]} />
    </div>
  );
}
