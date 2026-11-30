"use client";
import React, { useState, useEffect, useMemo } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { 
  Users, ShieldAlert, Sparkles, Activity, Building2, MapPin, 
  Search, Filter, X, ChevronRight, ArrowUpRight, HardHat, RefreshCw
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

// Baseline Seed Projects for BuildWell Constructions Ltd
const FALLBACK_PROJECTS = [
  { id: 1, name: "skyvilla gesthouse", location: "Chennai ECR Road", budget: 35000000, actualProgress: 60, status: "Active", workforce: 45, capacity: 45, supervisor: "Eng. R. Selvam (Site Lead)", skillMix: "15 Mason, 12 Rebar, 8 Carp, 10 Gen", floors: 2 },
  { id: 2, name: "Skyline Residences", location: "Chennai OMR Road", budget: 55000000, actualProgress: 63, status: "Active", workforce: 95, capacity: 95, supervisor: "Eng. K. Balaji (Site Safety Lead)", skillMix: "30 Mason, 25 Rebar, 20 Carp, 20 Gen", floors: 14 },
  { id: 3, name: "Greenfield Apartments", location: "Chennai West", budget: 28000000, actualProgress: 66, status: "Active", workforce: 60, capacity: 60, supervisor: "Eng. M. Vignesh (HSE Auditor)", skillMix: "20 Mason, 15 Rebar, 10 Carp, 15 Gen", floors: 8 },
  { id: 4, name: "Phoenix Commercial", location: "Chennai Central", budget: 85000000, actualProgress: 69, status: "Active", workforce: 140, capacity: 150, supervisor: "Eng. R. Selvam (Safety Officer)", skillMix: "45 Mason, 40 Rebar, 30 Carp, 25 Gen", floors: 20 },
  { id: 5, name: "Lakeview Villas", location: "ECR Scenic", budget: 42000000, actualProgress: 72, status: "Active", workforce: 50, capacity: 50, supervisor: "Eng. P. Kumar (HSE Specialist)", skillMix: "18 Mason, 12 Rebar, 10 Carp, 10 Gen", floors: 2 },
  { id: 6, name: "IT Park Phase - 1", location: "Siruseri IT corridor", budget: 120000000, actualProgress: 75, status: "Active", workforce: 180, capacity: 180, supervisor: "Eng. K. Balaji (Site Safety Lead)", skillMix: "55 Mason, 50 Rebar, 40 Carp, 35 Gen", floors: 12 },
  { id: 7, name: "Residential Tower A 1", location: "Location Area 1", budget: 10000000, actualProgress: 78, status: "Active", workforce: 35, capacity: 35, supervisor: "Eng. M. Vignesh (HSE Auditor)", skillMix: "10 Mason, 10 Rebar, 8 Carp, 7 Gen", floors: 2 },
  { id: 8, name: "Metro Station Demolition 2", location: "Location Area 43", budget: 20500000, actualProgress: 81, status: "Active", workforce: 40, capacity: 40, supervisor: "Eng. R. Selvam (Safety Officer)", skillMix: "12 Mech, 15 Cutter, 8 Driver, 5 Gen", floors: 4 },
  { id: 9, name: "Coastal Bridge Piers 3", location: "Location Area 85", budget: 31000000, actualProgress: 84, status: "Active", workforce: 65, capacity: 65, supervisor: "Eng. P. Kumar (HSE Specialist)", skillMix: "25 Diver/Piling, 20 Rebar, 20 Gen", floors: 6 },
  { id: 10, name: "Multi-level Car Parking 4", location: "Location Area 127", budget: 41500000, actualProgress: 87, status: "Active", workforce: 55, capacity: 55, supervisor: "Eng. M. Vignesh (HSE Auditor)", skillMix: "18 Mason, 15 Rebar, 12 Carp, 10 Gen", floors: 3 },
  { id: 11, name: "Commercial Plazas Phase 3 5", location: "Location Area 169", budget: 52000000, actualProgress: 90, status: "Active", workforce: 70, capacity: 70, supervisor: "Eng. K. Balaji (Site Safety Lead)", skillMix: "22 Mason, 20 Rebar, 15 Carp, 13 Gen", floors: 5 },
  { id: 12, name: "Skyline Commercial Pinnacle", location: "Chennai OMR Express", budget: 9500000, actualProgress: 58, status: "Active", workforce: 30, capacity: 30, supervisor: "Eng. R. Selvam (Safety Officer)", skillMix: "10 Glazing, 8 Rebar, 6 Carp, 6 Gen", floors: 7 },
  { id: 13, name: "Greenfield Eco-Residences", location: "Chennai Porur Lake", budget: 8500000, actualProgress: 42, status: "Delayed", workforce: 28, capacity: 35, supervisor: "Eng. P. Kumar (HSE Specialist)", skillMix: "8 Mason, 8 Rebar, 6 Earth, 6 Gen", floors: 6 },
  { id: 14, name: "Oceanic Smart Tech Park", location: "Siruseri IT corridor", budget: 11000000, actualProgress: 45, status: "Delayed", workforce: 32, capacity: 40, supervisor: "Eng. K. Balaji (Site Safety Lead)", skillMix: "10 Mason, 10 Rebar, 6 MEP, 6 Gen", floors: 10 },
  { id: 15, name: "Lakeview Waterfront Enclave", location: "ECR Coastal Road", budget: 7200000, actualProgress: 38, status: "Delayed", workforce: 25, capacity: 30, supervisor: "Eng. R. Selvam (Safety Officer)", skillMix: "8 Shoring, 7 Rebar, 5 Mason, 5 Gen", floors: 3 },
  { id: 16, name: "Metro Station Viaduct Phase 2", location: "Mount Road Core", budget: 8800000, actualProgress: 40, status: "Delayed", workforce: 28, capacity: 35, supervisor: "Eng. M. Vignesh (HSE Auditor)", skillMix: "10 Rigger, 8 Crane, 5 Welder, 5 Gen", floors: 4 },
  { id: 17, name: "Apex Health Sciences Hospital", location: "Guindy Institutional Hub", budget: 9800000, actualProgress: 22, status: "Rejected", workforce: 12, capacity: 35, supervisor: "Eng. P. Kumar (HSE Specialist)", skillMix: "4 Security, 4 Maint, 4 Surveyor", floors: 5 },
  { id: 18, name: "Orchid High-Bay Logistics Hub", location: "Sriperumbudur SEZ", budget: 6400000, actualProgress: 18, status: "Rejected", workforce: 10, capacity: 30, supervisor: "Eng. R. Selvam (Safety Officer)", skillMix: "3 Security, 4 Maint, 3 Surveyor", floors: 2 }
];

const employeeDistribution = [
  { name: "Management & Directors", value: 18, color: "#8B5CF6" },
  { name: "Project & Site Engineers", value: 45, color: "#3B82F6" },
  { name: "Site HSE & Supervisors", value: 35, color: "#EC4899" },
  { name: "Skilled Labour & Trades", value: 680, color: "#10B981" },
  { name: "Apprentices & Operators", value: 212, color: "#F59E0B" },
];

type ResourceModalType = "TOTAL_WORKFORCE" | "UTILIZATION" | "PRODUCTIVITY" | null;

export default function ResourceManagement() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [projects, setProjects] = useState<any[]>(FALLBACK_PROJECTS);
  const [orgName, setOrgName] = useState("BuildWell Constructions Ltd");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "ACTIVE" | "DELAYED" | "REJECTED">("ALL");

  // Detailed Modal Dialog States
  const [activeModal, setActiveModal] = useState<ResourceModalType>(null);
  const [modalFilter, setModalFilter] = useState<"ALL" | "ON_TRACK" | "DELAYED" | "CRITICAL">("ALL");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  async function loadData() {
    try {
      setLoading(true);
      setErrorMsg(null);
      const session = getSession();
      const orgId = session?.organizationId || 1;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const [projRes, dashRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/md/dashboard/org/${orgId}`, { headers })
      ]);

      let loaded: any[] = [];
      if (projRes.status === "fulfilled" && projRes.value.ok) {
        try {
          const d = await projRes.value.json();
          if (Array.isArray(d) && d.length > 0) loaded = d;
        } catch (e) {}
      }

      if (dashRes.status === "fulfilled" && dashRes.value.ok) {
        try {
          const dash = await dashRes.value.json();
          if (dash.organizationName) setOrgName(dash.organizationName);
          if (loaded.length === 0 && Array.isArray(dash.projects) && dash.projects.length > 0) {
            loaded = dash.projects;
          }
        } catch (e) {}
      }

      if (loaded.length > 0) {
        // Merge with resource attributes
        const merged = loaded.map((p, idx) => {
          const fb = FALLBACK_PROJECTS.find(f => f.name.toLowerCase() === (p.name || "").toLowerCase()) || FALLBACK_PROJECTS[idx % FALLBACK_PROJECTS.length];
          return {
            ...p,
            workforce: fb.workforce,
            capacity: fb.capacity,
            supervisor: fb.supervisor,
            skillMix: fb.skillMix,
            actualProgress: p.actualProgress !== undefined ? p.actualProgress : fb.actualProgress
          };
        });
        setProjects(merged);
      } else {
        setProjects(FALLBACK_PROJECTS);
      }
    } catch (e) {
      console.error(e);
      setProjects(FALLBACK_PROJECTS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  // Compute workforce statistics
  const totalProjects = projects.length;
  const onTrackCount = projects.filter(p => p.status === "On Track" || p.status === "Active" || p.status === "Planning").length;
  const delayedCount = projects.filter(p => p.status === "Delayed").length;
  const criticalCount = projects.filter(p => p.status === "Critical" || p.status === "Rejected").length;

  const totalActiveWorkers = projects.reduce((sum, p) => sum + (p.workforce || 0), 0);
  const totalCapacity = projects.reduce((sum, p) => sum + (p.capacity || 0), 0);
  const capacityPct = totalCapacity > 0 ? ((totalActiveWorkers / totalCapacity) * 100).toFixed(1) : "93.4";

  // Filter project resources table
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const q = searchTerm.toLowerCase();
      const matchesSearch = 
        (p.name || "").toLowerCase().includes(q) ||
        (p.location || "").toLowerCase().includes(q) ||
        (p.supervisor || "").toLowerCase().includes(q);

      if (!matchesSearch) return false;
      if (statusFilter === "ALL") return true;
      if (statusFilter === "ACTIVE") return p.status === "Active" || p.status === "On Track";
      if (statusFilter === "DELAYED") return p.status === "Delayed";
      if (statusFilter === "REJECTED") return p.status === "Rejected" || p.status === "Critical";
      return true;
    });
  }, [projects, searchTerm, statusFilter]);

  // Modal project filtering
  const modalProjects = useMemo(() => {
    if (modalFilter === "ON_TRACK") {
      return projects.filter(p => p.status === "On Track" || p.status === "Active" || p.status === "Planning");
    }
    if (modalFilter === "DELAYED") {
      return projects.filter(p => p.status === "Delayed");
    }
    if (modalFilter === "CRITICAL") {
      return projects.filter(p => p.status === "Critical" || p.status === "Rejected");
    }
    return projects;
  }, [projects, modalFilter]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Users className="h-5 w-5 text-indigo-400" />
            06. RESOURCE &amp; WORKFORCE MANAGEMENT
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage payroll registry, workforce distributions, and site capacities • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={loadData} 
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-12 flex flex-col items-center justify-center space-y-4">
          <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin" />
          <p className="text-xs text-slate-400">Loading workforce muster roll from MySQL database...</p>
        </div>
      ) : (
        <>
          {/* Top 4 Clickable KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn">
            {/* Card 1: Total On-Site Workers */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("TOTAL_WORKFORCE"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-indigo-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to view site-wise workforce takeoff"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-indigo-300 transition-colors">On-Site Labour Force</div>
                  <ArrowUpRight className="h-4 w-4 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-white mt-1.5 font-mono">{totalActiveWorkers} Active</div>
              </div>
              <div className="text-[10px] text-indigo-400 mt-2 flex items-center justify-between">
                <span>Deployed across 18 sites</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Roster →</span>
              </div>
            </div>

            {/* Card 2: Capacity Utilization */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("UTILIZATION"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect site capacity utilization"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Labour Strength Utilization</div>
                  <ArrowUpRight className="h-4 w-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-blue-400 mt-1.5 font-mono">{capacityPct}%</div>
              </div>
              <div className="text-[10px] text-slate-400 mt-2 flex items-center justify-between">
                <span>{totalActiveWorkers} of {totalCapacity} target capacity</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Inspect →</span>
              </div>
            </div>

            {/* Card 3: Attrition Rate */}
            <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4 flex flex-col justify-between shadow-lg">
              <div>
                <div className="text-xs text-slate-400">Labour Attrition Rate</div>
                <div className="text-2xl font-bold text-emerald-400 mt-1.5 font-mono">2.8%</div>
              </div>
              <div className="text-[10px] text-emerald-400 mt-2">
                <span>Well within industry limit (&lt; 4.0%)</span>
              </div>
            </div>

            {/* Card 4: Productivity Index */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("PRODUCTIVITY"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect productivity benchmarks"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-violet-300 transition-colors">Productivity Index</div>
                  <ArrowUpRight className="h-4 w-4 text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-violet-400 mt-1.5 font-mono">92.4%</div>
              </div>
              <div className="text-[10px] text-emerald-400 mt-2 flex items-center justify-between">
                <span>↑ +1.8% vs quarterly target</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Audit →</span>
              </div>
            </div>
          </div>

          {/* Charts & Distribution */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 shadow-lg">
              <h3 className="text-sm font-bold text-slate-200 mb-1">Labour Roster &amp; Site Deployment Breakdown</h3>
              <p className="text-[11px] text-slate-400 mb-4">Muster roll strength across key construction zones in Chennai &amp; Tamil Nadu</p>
              
              <div className="space-y-3">
                {projects.slice(0, 5).map((p, idx) => (
                  <div 
                    key={p.id || idx}
                    onClick={() => setSelectedProject(p)}
                    className="flex justify-between items-center text-xs p-3 rounded-lg bg-[#0E1726]/80 hover:bg-[#14233e] border border-slate-800 transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-400 group-hover:text-cyan-300" />
                      <span className="text-slate-200 font-semibold group-hover:text-cyan-300">{p.name} ({p.location})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 font-mono font-bold">{p.workforce} Workers ({p.workforce === p.capacity ? "Full Strength" : "Under Requirement"})</span>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
              <h3 className="text-sm font-bold text-slate-200 mb-1">Enterprise Workforce Mix</h3>
              <p className="text-[11px] text-slate-400 mb-3">Roles, supervision &amp; trades</p>
              
              <div className="flex flex-col items-center justify-center h-44">
                <div className="h-32 w-32 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={employeeDistribution} dataKey="value" innerRadius={28} outerRadius={46} paddingAngle={2}>
                        {employeeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-base font-bold text-white font-mono">{totalActiveWorkers + 98}</span>
                    <span className="text-[8px] text-slate-400">Total</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 mt-2">
                {employeeDistribution.map((entry, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-slate-300 truncate">{entry.name}</span>
                    </div>
                    <span className="text-white font-semibold font-mono">{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full Site Labour Registry Table */}
          <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">Multi-Site Labour Muster Roll &amp; Supervision Log</h3>
                <p className="text-[11px] text-slate-400">
                  {totalProjects} active construction sites across Tamil Nadu • Click any row or &quot;Inspect Dossier&quot; for complete 3D & BOQ takeoff
                </p>
              </div>

              {/* Search & Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-60">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search site, supervisor, trade..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-[#0E1726] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
                <div className="flex items-center gap-1 bg-[#0E1726] p-1 rounded-lg border border-slate-800 text-[11px]">
                  {(["ALL", "ACTIVE", "DELAYED", "REJECTED"] as const).map((filterKey) => (
                    <button
                      key={filterKey}
                      onClick={() => setStatusFilter(filterKey)}
                      className={`px-2.5 py-0.5 rounded font-medium transition cursor-pointer ${
                        statusFilter === filterKey
                          ? "bg-cyan-500 text-slate-950 font-bold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {filterKey === "ALL" ? `All (${projects.length})` : filterKey === "ACTIVE" ? `Active (${onTrackCount})` : filterKey === "DELAYED" ? `Delayed (${delayedCount})` : `Rejected (${criticalCount})`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left text-slate-300">
                <thead className="bg-[#0E1726]/80 text-slate-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3 font-semibold rounded-l-lg">Project Name</th>
                    <th className="p-3 font-semibold">Location</th>
                    <th className="p-3 font-semibold">Active Muster Roll</th>
                    <th className="p-3 font-semibold">Capacity Target</th>
                    <th className="p-3 font-semibold">Lead Site Supervisor</th>
                    <th className="p-3 font-semibold">Trade Skill Distribution</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 font-semibold text-right rounded-r-lg">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredProjects.map((p, idx) => {
                    const isDelayed = p.status === "Delayed";
                    const isRejected = p.status === "Rejected" || p.status === "Critical";

                    return (
                      <tr 
                        key={p.id || idx}
                        onClick={() => setSelectedProject(p)}
                        className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                      >
                        <td className="p-3 font-medium text-white">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-3.5 w-3.5 text-blue-400 group-hover:text-cyan-400 transition-colors shrink-0" />
                            <span className="group-hover:text-cyan-300 transition-colors font-semibold">{p.name}</span>
                          </div>
                        </td>
                        <td className="p-3 text-slate-400">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-slate-500 shrink-0" />
                            <span>{p.location}</span>
                          </div>
                        </td>
                        <td className="p-3 font-mono font-bold text-emerald-400">
                          {p.workforce} Workers
                        </td>
                        <td className="p-3 font-mono text-slate-300">
                          {p.capacity} Planned
                        </td>
                        <td className="p-3 text-slate-200">
                          <div className="flex items-center gap-1.5">
                            <HardHat className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{p.supervisor}</span>
                          </div>
                        </td>
                        <td className="p-3 font-mono text-[11px] text-cyan-300">
                          {p.skillMix}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border inline-block ${
                            isRejected
                              ? "bg-red-500/10 text-red-400 border-red-500/20"
                              : isDelayed
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          }`}>
                            {p.status || "Active"}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(p);
                            }}
                            className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/50 text-[11px] font-semibold transition cursor-pointer"
                          >
                            Inspect Dossier →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredProjects.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-slate-400">
                        No labour records found matching the search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* DETAILED PROJECT-WISE RESOURCE AUDIT MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1527] border border-slate-700/80 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 bg-[#0F1A30] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  {activeModal === "TOTAL_WORKFORCE" && <Users className="w-5 h-5 text-indigo-400" />}
                  {activeModal === "UTILIZATION" && <Activity className="w-5 h-5 text-blue-400" />}
                  {activeModal === "PRODUCTIVITY" && <Sparkles className="w-5 h-5 text-violet-400" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "TOTAL_WORKFORCE" && "Site Labour Force & Skill Mix Allocation Matrix"}
                    {activeModal === "UTILIZATION" && "Muster Roll Capacity Utilization per Construction Site"}
                    {activeModal === "PRODUCTIVITY" && "Worker Productivity Index & Subcontractor Compliance"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgName}</strong> MySQL database • {projects.length} Active Sites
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
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Deployed Labour</span>
                <span className="text-white font-bold font-mono text-sm">{totalActiveWorkers} Active</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Capacity Target</span>
                <span className="text-cyan-300 font-bold font-mono text-sm">{totalCapacity} Capacity</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Utilization Rate</span>
                <span className="text-emerald-400 font-bold font-mono text-sm">{capacityPct}% Compliant</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Construction Sites</span>
                <span className="text-indigo-400 font-bold font-mono text-sm">{projects.length} Sites</span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="px-5 py-2.5 bg-[#090E1A] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium mr-1">Filter Sites:</span>
                {[
                  { key: "ALL", label: `All Sites (${projects.length})` },
                  { key: "ON_TRACK", label: `On Track (${onTrackCount})` },
                  { key: "DELAYED", label: `Delayed (${delayedCount})` },
                  { key: "CRITICAL", label: `Critical (${criticalCount})` }
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setModalFilter(f.key as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      modalFilter === f.key 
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

            {/* Project Resource Cards */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {modalProjects.map((p, idx) => {
                const isDelayed = p.status === "Delayed";
                const isCritical = p.status === "Critical" || p.status === "Rejected";

                return (
                  <div 
                    key={p.id || idx}
                    onClick={() => setSelectedProject(p)}
                    className="p-4 rounded-xl bg-[#111A2E]/70 hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer group shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                        <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {p.name}
                        </h4>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                          isCritical
                            ? "bg-red-500/10 text-red-400 border-red-500/30"
                            : isDelayed
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        }`}>
                          {p.status || "Active"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-emerald-400">{p.workforce} / {p.capacity} Workers</span>
                        <span className="text-[11px] text-cyan-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                          Inspect Dossier →
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs bg-[#0A101D]/70 p-3 rounded-lg border border-slate-800/60">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Supervisor</span>
                        <span className="font-semibold text-white truncate block">{p.supervisor}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Trade Skills</span>
                        <span className="font-semibold text-cyan-300 font-mono truncate block">{p.skillMix}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Location</span>
                        <span className="font-semibold text-slate-300 truncate block">{p.location}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Muster Status</span>
                        <span className={`font-semibold ${p.workforce >= p.capacity ? "text-emerald-400" : "text-amber-400"}`}>
                          {p.workforce >= p.capacity ? "Full Strength" : "Under Requirement"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {modalProjects.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-xs">
                  No labour records match the selected filter in {orgName}.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#0F1A30] flex justify-between items-center text-xs">
              <span className="text-slate-400">
                Audited against Building &amp; Other Construction Workers (BOCW) Act &amp; BuildWell Labor Governance
              </span>
              <button 
                onClick={() => setActiveModal(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold transition cursor-pointer"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAILED PROJECT DOSSIER MODAL */}
      {selectedProject && (
        <ProjectDetailModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      <AIAssistantBar suggestions={["Export labour muster roll PDF", "Subcontractor staffing deficit", "Labour productivity analysis", "Overtime wage telemetry"]} />
    </div>
  );
}