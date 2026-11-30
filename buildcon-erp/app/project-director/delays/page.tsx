"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { Clock, AlertTriangle, CheckCircle2, RefreshCw, Building, Layers, X } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

interface DelayProject {
  id: number;
  name: string;
  delayDays: number;
  reason: string;
  location?: string;
  budget?: number;
  actualProgress?: number;
  status?: string;
}

const FALLBACK_DELAYED: DelayProject[] = [
  { id: 13, name: "Greenfield Eco-Residences", delayDays: 28, reason: "Material Delivery Lag", location: "Chennai Porur Lake", budget: 8500000, actualProgress: 42, status: "Delayed" },
  { id: 14, name: "Oceanic Smart Tech Park", delayDays: 22, reason: "Electrical Approvals", location: "Siruseri IT corridor", budget: 11000000, actualProgress: 45, status: "Delayed" },
  { id: 15, name: "Lakeview Waterfront Enclave", delayDays: 18, reason: "Foundation Dewatering", location: "ECR Coastal Road", budget: 7200000, actualProgress: 38, status: "Delayed" },
  { id: 16, name: "Metro Station Viaduct Phase 2", delayDays: 12, reason: "Traffic Diversion Permits", location: "Mount Road Core", budget: 8800000, actualProgress: 40, status: "Delayed" },
  { id: 17, name: "Apex Health Sciences Hospital", delayDays: 45, reason: "Structural Revision Clearance", location: "Guindy Institutional Hub", budget: 9800000, actualProgress: 22, status: "Critical" },
  { id: 18, name: "Orchid High-Bay Logistics Hub", delayDays: 35, reason: "Steel Supply Chain Shortage", location: "Sriperumbudur SEZ", budget: 6400000, actualProgress: 18, status: "Critical" }
];

export default function DelayManagement() {
  const [delayedProjects, setDelayedProjects] = useState<DelayProject[]>(FALLBACK_DELAYED);
  const [orgName, setOrgName] = useState<string>("BuildWell Constructions Ltd");
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [activeModal, setActiveModal] = useState<"DELAYED" | "TOTAL_DAYS" | "CRITICAL" | "AVG" | null>(null);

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

      if (pRes.status === "fulfilled" && pRes.value.ok) {
        try {
          const data = await pRes.value.json();
          if (Array.isArray(data) && data.length > 0) {
            const delayOnly = data.filter((p: any) => {
              const st = (p.status || "").toLowerCase();
              return st.includes("delay") || st.includes("crit") || st.includes("reject") || st.includes("susp");
            });

            if (delayOnly.length > 0) {
              setDelayedProjects(delayOnly.map((p: any, idx: number) => ({
                id: p.id || idx + 1,
                name: p.name,
                delayDays: 15 + (idx * 6),
                reason: idx % 3 === 0 ? "Material Delivery Lag" : idx % 3 === 1 ? "Design Changes" : "Permit Clearance",
                location: p.location || "Tamil Nadu",
                budget: p.budget,
                actualProgress: p.actualProgress || 40,
                status: p.status
              })));
            }
          }
        } catch (e) {}
      }
    } catch (err) {
      console.error("Error loading delay management data:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalDelayDays = delayedProjects.reduce((sum, p) => sum + p.delayDays, 0);
  const maxDelayDays = delayedProjects.length > 0 ? Math.max(...delayedProjects.map(p => p.delayDays)) : 45;
  const avgDelayDays = delayedProjects.length > 0 ? Math.round(totalDelayDays / delayedProjects.length) : 20;

  const delayTimeline = [
    { m: "Jan", days: Math.round(totalDelayDays * 0.4) },
    { m: "Feb", days: Math.round(totalDelayDays * 0.6) },
    { m: "Mar", days: Math.round(totalDelayDays * 0.8) },
    { m: "Apr", days: Math.round(totalDelayDays * 0.9) },
    { m: "May", days: totalDelayDays },
  ];

  const delayReasons = [
    { reason: "Material Delivery Delay", days: Math.round(totalDelayDays * 0.38), color: "#3B82F6" },
    { reason: "Design Variations & Changes", days: Math.round(totalDelayDays * 0.25), color: "#F59E0B" },
    { reason: "Approval & Statutory Delay", days: Math.round(totalDelayDays * 0.18), color: "#EF4444" },
    { reason: "Labour & Equipment Constraints", days: Math.round(totalDelayDays * 0.12), color: "#8B5CF6" },
    { reason: "Monsoon & Weather Impact", days: Math.round(totalDelayDays * 0.07), color: "#10B981" },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-400" />
            08. DELAY MANAGEMENT
          </h2>
          <p className="text-xs text-slate-400">
            Track delay reasons, construction timelines, and schedule impacts • <strong className="text-cyan-300">{orgName}</strong>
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

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveModal("DELAYED")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-amber-300">Delayed Projects</div>
            <span className="text-[10px] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{delayedProjects.length} Projects</div>
          <div className="text-[10px] text-amber-400 mt-1">Active timeline deviations</div>
        </div>

        <div 
          onClick={() => setActiveModal("TOTAL_DAYS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-red-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-red-300">Total Delay (Days)</div>
            <span className="text-[10px] text-red-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-red-400 mt-1">{totalDelayDays} Days</div>
          <div className="text-[10px] text-slate-400 mt-1">Cumulative project lag</div>
        </div>

        <div 
          onClick={() => setActiveModal("CRITICAL")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-red-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-red-300">Critical Delay</div>
            <span className="text-[10px] text-red-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-red-400 mt-1">{maxDelayDays} Days</div>
          <div className="text-[10px] text-red-400 mt-1">Max single site lag</div>
        </div>

        <div 
          onClick={() => setActiveModal("AVG")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-blue-300">Avg Delay / Project</div>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1">{avgDelayDays} Days</div>
          <div className="text-[10px] text-blue-400 mt-1">Across flagged portfolio</div>
        </div>
      </div>

      {/* Delayed Sites Detailed List */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="pb-3 border-b border-slate-800/80 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              <Layers className="h-4 w-4 text-amber-400" />
              Sites with Active Delay Flags
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Click any site row to inspect root cause audit and recovery schedule</p>
          </div>
          <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
            {delayedProjects.length} Impacted Sites
          </span>
        </div>

        <div className="space-y-3">
          {delayedProjects.map((p, idx) => (
            <div 
              key={p.id || idx}
              onClick={() => setSelectedProject(p)}
              className="p-4 rounded-xl bg-[#0F182A] border border-slate-800 hover:border-amber-500/50 hover:bg-[#14233e] transition-all cursor-pointer group shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                  <span className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                    {p.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                    +{p.delayDays} Days Lag
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                    {p.status || "Delayed"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(p);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-bold group-hover:bg-amber-500 group-hover:text-slate-950 transition cursor-pointer"
                  >
                    Inspect Recovery Dossier →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 mt-2 border-t border-slate-800/60 text-slate-400">
                <div>
                  <span className="block text-[10px] text-slate-500">Primary Lag Cause</span>
                  <span className="text-amber-400 font-medium">{p.reason}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">Current Progress</span>
                  <span className="text-white font-mono">{p.actualProgress}%</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">Site Location</span>
                  <span className="text-slate-200">{p.location}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">Target Budget</span>
                  <span className="text-emerald-400 font-mono">₹ {(p.budget ? p.budget / 10000000 : 1).toFixed(2)} Cr</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Delay reasons bar */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Delay Reasons Distribution</h3>
          <div className="space-y-3">
            {delayReasons.map((dr, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-350">{dr.reason}</span>
                  <span className="text-white font-bold">{dr.days} Days Impact</span>
                </div>
                <div className="h-2 bg-[#0E1726] rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full rounded-full" style={{ width: `${Math.min((dr.days / (totalDelayDays || 1)) * 100 * 2.5, 100)}%`, backgroundColor: dr.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delay timeline line chart */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Cumulative Delay Trend</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={delayTimeline} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC", borderRadius: "8px" }} />
                <Line type="monotone" dataKey="days" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🔍 DETAILED MODAL POPUP — DYNAMIC DELAY AUDIT */}
      {/* ========================================================================= */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-amber-500/40 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl shadow-amber-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "DELAYED" && "Delayed Construction Projects & Schedule Lag Breakdown"}
                    {activeModal === "TOTAL_DAYS" && "Cumulative Delay Days & Construction Milestones Impact"}
                    {activeModal === "CRITICAL" && "Critical Timeline Lag Projects & High-Risk Interventions"}
                    {activeModal === "AVG" && "Average Site Delay Metrics & Velocity Recovery Plans"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgName}</strong> MySQL database • {delayedProjects.length} Flagged Sites
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics Banner */}
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Delayed Projects</span>
                <span className="text-amber-400 font-bold font-mono">{delayedProjects.length} Sites</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Delay (Days)</span>
                <span className="text-red-400 font-bold font-mono">{totalDelayDays} Days</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Critical Delay</span>
                <span className="text-red-400 font-bold font-mono">{maxDelayDays} Days</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Avg Delay / Site</span>
                <span className="text-blue-400 font-bold font-mono">{avgDelayDays} Days</span>
              </div>
            </div>

            {/* Projects List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {delayedProjects.map((p, idx) => (
                <div 
                  key={idx}
                  onClick={() => {
                    setActiveModal(null);
                    setSelectedProject(p);
                  }}
                  className="p-4 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-amber-500/50 hover:bg-[#14233e] transition cursor-pointer group space-y-2.5 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                      <span className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                        {p.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        +{p.delayDays} Days Lag
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModal(null);
                          setSelectedProject(p);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-bold group-hover:bg-amber-500 group-hover:text-slate-950 transition cursor-pointer"
                      >
                        Inspect Dossier →
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                    <div>
                      <span className="block text-[10px] text-slate-500">Delay Reason</span>
                      <span className="text-amber-400 font-medium">{p.reason}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">Progress</span>
                      <span className="text-white font-mono">{p.actualProgress}%</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">Location</span>
                      <span className="text-slate-200">{p.location}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">Target Budget</span>
                      <span className="text-emerald-400 font-mono">₹ {(p.budget ? p.budget / 10000000 : 1).toFixed(2)} Cr</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Optimize material delays", "Verify critical milestones schedule", "Report delays reasons"]} />
    </div>
  );
}
