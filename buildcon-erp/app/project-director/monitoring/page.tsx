"use client";
import React, { useState, useEffect } from "react";
import { Building, Filter, CheckCircle2, AlertTriangle, RefreshCw, Layers, MapPin, X, Activity } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

interface MonitoredProject {
  id: number;
  name: string;
  progress: number;
  time: "On Track" | "Delayed" | "Critical";
  cost: "On Budget" | "Over Budget";
  quality: "Good" | "At Risk";
  safety: "Good" | "At Risk";
  overall: "On Track" | "Delayed" | "Critical";
  location?: string;
  budget?: number;
  floors?: number;
  startDate?: string;
  endDate?: string;
}

const FALLBACK_MONITORED_PROJECTS: MonitoredProject[] = [
  { id: 1, name: "skyvilla gesthouse", progress: 60, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Chennai ECR Road", budget: 35000000, floors: 2 },
  { id: 2, name: "Skyline Residences", progress: 72, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Chennai OMR Road", budget: 55000000, floors: 14 },
  { id: 3, name: "Greenfield Apartments", progress: 48, time: "Delayed", cost: "Over Budget", quality: "Good", safety: "Good", overall: "Delayed", location: "Chennai West", budget: 28000000, floors: 8 },
  { id: 4, name: "Phoenix Commercial", progress: 30, time: "Delayed", cost: "Over Budget", quality: "At Risk", safety: "At Risk", overall: "Critical", location: "Chennai Central", budget: 85000000, floors: 20 },
  { id: 5, name: "Lakeview Villas", progress: 65, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "ECR Scenic", budget: 42000000, floors: 2 },
  { id: 6, name: "IT Park Phase - 1", progress: 35, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Siruseri IT corridor", budget: 120000000, floors: 12 },
  { id: 7, name: "Residential Tower A 1", progress: 78, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Location Area 1", budget: 10000000, floors: 2 },
  { id: 8, name: "Metro Station Demolition 2", progress: 81, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Location Area 43", budget: 20500000, floors: 4 },
  { id: 9, name: "Coastal Bridge Piers 3", progress: 84, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Location Area 85", budget: 31000000, floors: 6 },
  { id: 10, name: "Multi-level Car Parking 4", progress: 87, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Location Area 127", budget: 41500000, floors: 3 },
  { id: 11, name: "Commercial Plazas Phase 3 5", progress: 90, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Location Area 169", budget: 52000000, floors: 5 },
  { id: 12, name: "Skyline Commercial Pinnacle", progress: 58, time: "On Track", cost: "On Budget", quality: "Good", safety: "Good", overall: "On Track", location: "Chennai OMR Express", budget: 9500000, floors: 7 },
  { id: 13, name: "Greenfield Eco-Residences", progress: 42, time: "Delayed", cost: "Over Budget", quality: "Good", safety: "Good", overall: "Delayed", location: "Chennai Porur Lake", budget: 8500000, floors: 6 },
  { id: 14, name: "Oceanic Smart Tech Park", progress: 45, time: "Delayed", cost: "Over Budget", quality: "Good", safety: "Good", overall: "Delayed", location: "Siruseri IT corridor", budget: 11000000, floors: 10 },
  { id: 15, name: "Lakeview Waterfront Enclave", progress: 38, time: "Delayed", cost: "Over Budget", quality: "Good", safety: "Good", overall: "Delayed", location: "ECR Coastal Road", budget: 7200000, floors: 3 },
  { id: 16, name: "Metro Station Viaduct Phase 2", progress: 40, time: "Delayed", cost: "Over Budget", quality: "Good", safety: "Good", overall: "Delayed", location: "Mount Road Core", budget: 8800000, floors: 4 },
  { id: 17, name: "Apex Health Sciences Hospital", progress: 22, time: "Critical", cost: "Over Budget", quality: "At Risk", safety: "At Risk", overall: "Critical", location: "Guindy Institutional Hub", budget: 9800000, floors: 5 },
  { id: 18, name: "Orchid High-Bay Logistics Hub", progress: 18, time: "Critical", cost: "Over Budget", quality: "At Risk", safety: "At Risk", overall: "Critical", location: "Sriperumbudur SEZ", budget: 6400000, floors: 2 }
];

export default function ProjectMonitoring() {
  const [projectsList, setProjectsList] = useState<MonitoredProject[]>(FALLBACK_MONITORED_PROJECTS);
  const [orgName, setOrgName] = useState<string>("BuildWell Constructions Ltd");
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<"ALL" | "On Track" | "Delayed" | "Critical">("ALL");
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

      let loaded: MonitoredProject[] = [];
      if (pRes.status === "fulfilled" && pRes.value.ok) {
        try {
          const data = await pRes.value.json();
          if (Array.isArray(data) && data.length > 0) {
            loaded = data.map((p: any, idx: number) => {
              const statusRaw = (p.status || "Active").toLowerCase();
              let overall: "On Track" | "Delayed" | "Critical" = "On Track";
              let time: "On Track" | "Delayed" | "Critical" = "On Track";
              let cost: "On Budget" | "Over Budget" = "On Budget";
              let quality: "Good" | "At Risk" = "Good";
              let safety: "Good" | "At Risk" = "Good";

              if (statusRaw.includes("delay")) {
                overall = "Delayed";
                time = "Delayed";
                cost = "Over Budget";
              } else if (statusRaw.includes("crit") || statusRaw.includes("reject") || statusRaw.includes("susp")) {
                overall = "Critical";
                time = "Critical";
                cost = "Over Budget";
                quality = "At Risk";
                safety = "At Risk";
              }

              const prog = p.actualProgress !== undefined ? p.actualProgress : (overall === "Critical" ? 25 : overall === "Delayed" ? 45 : 70);

              return {
                id: p.id || idx + 1,
                name: p.name,
                progress: prog,
                time,
                cost,
                quality,
                safety,
                overall,
                location: p.location || "Tamil Nadu",
                budget: p.budget || 25000000,
                floors: p.floors || 4,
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
        setProjectsList(FALLBACK_MONITORED_PROJECTS);
      }
    } catch (err) {
      console.error("Error loading project monitoring data:", err);
      setProjectsList(FALLBACK_MONITORED_PROJECTS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalSites = projectsList.length;
  const onTrackSites = projectsList.filter(p => p.overall === "On Track").length;
  const delayedSites = projectsList.filter(p => p.overall === "Delayed").length;
  const criticalSites = projectsList.filter(p => p.overall === "Critical").length;

  const filteredProjects = filterStatus === "ALL"
    ? projectsList
    : projectsList.filter(p => p.overall === filterStatus);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-400" />
            02. PROJECT MONITORING
          </h2>
          <p className="text-xs text-slate-400">
            Live operational matrix across time, cost, quality and safety parameters • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterStatus(filterStatus === "ALL" ? "Delayed" : "ALL")}
            className="bg-[#111C30] hover:bg-slate-800 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 flex items-center gap-2 transition cursor-pointer"
          >
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            {filterStatus === "ALL" ? "Filter Delays" : "Clear Filter"}
          </button>
          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats row — Clickable Filter Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total */}
        <div 
          onClick={() => setFilterStatus("ALL")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            filterStatus === "ALL" ? "border-cyan-500 ring-1 ring-cyan-500/50 bg-[#12243d]" : "border-slate-800 hover:border-cyan-500/50"
          }`}
          title="Click to view all monitored sites"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">Total Monitored Sites</div>
            <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              {filterStatus === "ALL" ? "Selected ✓" : "View →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{totalSites} Sites</div>
          <div className="text-[10px] text-slate-400 mt-1">Multi-site telemetry</div>
        </div>

        {/* Card 2: On Track */}
        <div 
          onClick={() => setFilterStatus("On Track")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            filterStatus === "On Track" ? "border-emerald-500 ring-1 ring-emerald-500/50 bg-[#12243d]" : "border-slate-800 hover:border-emerald-500/50"
          }`}
          title="Click to inspect on-track projects"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">On Track</div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {filterStatus === "On Track" ? "Selected ✓" : "View →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{onTrackSites} Sites</div>
          <div className="text-[10px] text-emerald-400 mt-1">Timeline & budget compliant</div>
        </div>

        {/* Card 3: Delayed */}
        <div 
          onClick={() => setFilterStatus("Delayed")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            filterStatus === "Delayed" ? "border-amber-500 ring-1 ring-amber-500/50 bg-[#12243d]" : "border-slate-800 hover:border-amber-500/50"
          }`}
          title="Click to inspect delayed projects"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors">Delayed</div>
            <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              {filterStatus === "Delayed" ? "Selected ✓" : "View →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-amber-400 mt-1">{delayedSites} Sites</div>
          <div className="text-[10px] text-amber-400 mt-1">Timeline lag detected</div>
        </div>

        {/* Card 4: Critical */}
        <div 
          onClick={() => setFilterStatus("Critical")}
          className={`bg-[#111C30] hover:bg-[#14233e] border rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg ${
            filterStatus === "Critical" ? "border-red-500 ring-1 ring-red-500/50 bg-[#12243d]" : "border-slate-800 hover:border-red-500/50"
          }`}
          title="Click to inspect critical status projects"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-red-300 transition-colors">Critical Status</div>
            <span className="text-[10px] text-red-400 font-bold bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
              {filterStatus === "Critical" ? "Selected ✓" : "View →"}
            </span>
          </div>
          <div className="text-2xl font-bold text-red-400 mt-1">{criticalSites} Sites</div>
          <div className="text-[10px] text-red-400 mt-1">Immediate intervention needed</div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              <Layers className="h-4 w-4 text-emerald-400" />
              Live Operational Matrix
              <span className="text-xs font-normal text-slate-400">
                ({filteredProjects.length} {filterStatus === "ALL" ? "Sites Monitored" : `${filterStatus} Sites`})
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Click any row to inspect complete engineering, quality, and budget audit</p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(["ALL", "On Track", "Delayed", "Critical"] as const).map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filterStatus === st 
                    ? "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20" 
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {st === "ALL" ? `All (${projectsList.length})` : st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Project Name</th>
                <th className="p-3 font-semibold">Progress</th>
                <th className="p-3 font-semibold">Time</th>
                <th className="p-3 font-semibold">Cost</th>
                <th className="p-3 font-semibold">Quality</th>
                <th className="p-3 font-semibold">Safety</th>
                <th className="p-3 font-semibold rounded-r-lg">Overall Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredProjects.map((p, idx) => (
                <tr 
                  key={p.id || idx} 
                  onClick={() => setSelectedProject(p)}
                  className="hover:bg-slate-800/50 cursor-pointer transition group"
                >
                  <td className="p-3 font-medium text-white flex items-center gap-2">
                    <Building className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    <div>
                      <div className="group-hover:text-cyan-300 font-bold transition-colors">{p.name}</div>
                      <div className="text-[10px] text-slate-500">{p.location}</div>
                    </div>
                  </td>
                  <td className="p-3 font-mono font-semibold">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            p.overall === "Critical" ? "bg-red-500" : p.overall === "Delayed" ? "bg-amber-400" : "bg-emerald-400"
                          }`} 
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span>{p.progress}%</span>
                    </div>
                  </td>
                  <td className={`p-3 font-semibold ${p.time === "On Track" ? "text-emerald-400" : "text-amber-400"}`}>{p.time}</td>
                  <td className={`p-3 font-semibold ${p.cost === "On Budget" ? "text-emerald-400" : "text-red-400"}`}>{p.cost}</td>
                  <td className={`p-3 font-semibold ${p.quality === "Good" ? "text-emerald-400" : "text-red-400"}`}>{p.quality}</td>
                  <td className={`p-3 font-semibold ${p.safety === "Good" ? "text-emerald-400" : "text-red-400"}`}>{p.safety}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                      p.overall === "Critical" ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                      p.overall === "Delayed" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                      "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    }`}>
                      {p.overall}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Audit delay triggers", "QC inspection history", "Workforce logs"]} />
    </div>
  );
}
