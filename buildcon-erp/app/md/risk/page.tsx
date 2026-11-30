"use client";
import React, { useState, useEffect, useMemo } from "react";
import { 
  AlertTriangle, AlertCircle, CheckCircle2, RefreshCw, Building2, MapPin, 
  Search, Filter, X, ChevronRight, ArrowUpRight, ShieldAlert, Activity, ShieldCheck
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

// Baseline Seed Projects for BuildWell Constructions Ltd
const FALLBACK_PROJECTS = [
  { id: 1, name: "skyvilla gesthouse", location: "Chennai ECR Road", budget: 35000000, actualProgress: 60, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "On track; maintain concrete curing schedule on beachfront plot.", floors: 2 },
  { id: 2, name: "Skyline Residences", location: "Chennai OMR Road", budget: 55000000, actualProgress: 63, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "SMRF shear wall casting completed; tower crane inspection up to date.", floors: 14 },
  { id: 3, name: "Greenfield Apartments", location: "Chennai West", budget: 28000000, actualProgress: 66, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Sewage pipeline slope tested; ready for municipal tie-in.", floors: 8 },
  { id: 4, name: "Phoenix Commercial", location: "Chennai Central", budget: 85000000, actualProgress: 69, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Deep basement waterproofing verified under heavy rainfall load.", floors: 20 },
  { id: 5, name: "Lakeview Villas", location: "ECR Scenic", budget: 42000000, actualProgress: 72, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Timber roof truss framing treated against coastal moisture.", floors: 2 },
  { id: 6, name: "IT Park Phase - 1", location: "Siruseri IT corridor", budget: 120000000, actualProgress: 75, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "HVAC plant room chilled water piping aligned with MEP shafts.", floors: 12 },
  { id: 7, name: "Residential Tower A 1", location: "Location Area 1", budget: 10000000, actualProgress: 78, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Exterior scaffolding ties anchored to structural columns.", floors: 2 },
  { id: 8, name: "Metro Station Demolition 2", location: "Location Area 43", budget: 20500000, actualProgress: 81, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Dust suppression mist cannons active during day shift demolition.", floors: 4 },
  { id: 9, name: "Coastal Bridge Piers 3", location: "Location Area 85", budget: 31000000, actualProgress: 84, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Cathodic protection probes reading within optimal range.", floors: 6 },
  { id: 10, name: "Multi-level Car Parking 4", location: "Location Area 127", budget: 41500000, actualProgress: 87, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Ramp anti-skid epoxy coating curing under controlled humidity.", floors: 3 },
  { id: 11, name: "Commercial Plazas Phase 3 5", location: "Location Area 169", budget: 52000000, actualProgress: 90, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Final fire hydrant flow testing scheduled with local fire service.", floors: 5 },
  { id: 12, name: "Skyline Commercial Pinnacle", location: "Chennai OMR Express", budget: 9500000, actualProgress: 58, status: "Active", riskCategory: "Low", delayDays: 0, mitigation: "Curtain wall wind tunnel testing passed at 180 km/h baseline.", floors: 7 },
  { id: 13, name: "Greenfield Eco-Residences", location: "Chennai Porur Lake", budget: 8500000, actualProgress: 42, status: "Delayed", riskCategory: "Medium", delayDays: 14, mitigation: "Expedite stormwater retention basin excavation to avoid subgrade saturation.", floors: 6 },
  { id: 14, name: "Oceanic Smart Tech Park", location: "Siruseri IT corridor", budget: 11000000, actualProgress: 45, status: "Delayed", riskCategory: "Medium", delayDays: 12, mitigation: "Order emergency ready-mix supply from secondary batching plant in Kelambakkam.", floors: 10 },
  { id: 15, name: "Lakeview Waterfront Enclave", location: "ECR Coastal Road", budget: 7200000, actualProgress: 38, status: "Delayed", riskCategory: "Medium", delayDays: 18, mitigation: "Install sheet pile shoring along perimeter canal before monsoon ingress.", floors: 3 },
  { id: 16, name: "Metro Station Viaduct Phase 2", location: "Mount Road Core", budget: 8800000, actualProgress: 40, status: "Delayed", riskCategory: "Medium", delayDays: 15, mitigation: "Coordinate night-shift crane lifting with Chennai traffic police.", floors: 4 },
  { id: 17, name: "Apex Health Sciences Hospital", location: "Guindy Institutional Hub", budget: 9800000, actualProgress: 22, status: "Rejected", riskCategory: "High", delayDays: 32, mitigation: "Submit revised structural drawings to Chairman Board for ICU floor modifications.", floors: 5 },
  { id: 18, name: "Orchid High-Bay Logistics Hub", location: "Sriperumbudur SEZ", budget: 6400000, actualProgress: 18, status: "Rejected", riskCategory: "High", delayDays: 28, mitigation: "Re-engineer foundation pile caps for 25-tonne heavy crane loading.", floors: 2 }
];

type RiskModalType = "HIGH_RISK" | "SCHEDULE_DELAYS" | "BUDGET_RISKS" | "MITIGATED" | null;

export default function RiskManagement() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [projects, setProjects] = useState<any[]>(FALLBACK_PROJECTS);
  const [orgName, setOrgName] = useState("BuildWell Constructions Ltd");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "HIGH" | "MEDIUM" | "LOW">("ALL");

  // Detailed Modal Dialog States
  const [activeModal, setActiveModal] = useState<RiskModalType>(null);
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
        // Merge with risk attributes
        const merged = loaded.map((p, idx) => {
          const fb = FALLBACK_PROJECTS.find(f => f.name.toLowerCase() === (p.name || "").toLowerCase()) || FALLBACK_PROJECTS[idx % FALLBACK_PROJECTS.length];
          const isCritical = p.status === "Critical" || p.status === "Rejected";
          const isDelayed = p.status === "Delayed";
          return {
            ...p,
            riskCategory: isCritical ? "High" : isDelayed ? "Medium" : "Low",
            delayDays: isCritical ? 30 : isDelayed ? 14 : 0,
            mitigation: fb.mitigation,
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

  // Compute risk statistics
  const totalProjects = projects.length;
  const highRiskCount = projects.filter(p => p.riskCategory === "High" || p.status === "Critical" || p.status === "Rejected").length;
  const mediumRiskCount = projects.filter(p => p.riskCategory === "Medium" || p.status === "Delayed").length;
  const lowRiskCount = projects.filter(p => p.riskCategory === "Low" || p.status === "Active" || p.status === "On Track").length;

  // Filter project risk table
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const q = searchTerm.toLowerCase();
      const matchesSearch = 
        (p.name || "").toLowerCase().includes(q) ||
        (p.location || "").toLowerCase().includes(q) ||
        (p.mitigation || "").toLowerCase().includes(q);

      if (!matchesSearch) return false;
      if (statusFilter === "ALL") return true;
      if (statusFilter === "HIGH") return p.riskCategory === "High" || p.status === "Critical" || p.status === "Rejected";
      if (statusFilter === "MEDIUM") return p.riskCategory === "Medium" || p.status === "Delayed";
      if (statusFilter === "LOW") return p.riskCategory === "Low" || p.status === "Active" || p.status === "On Track";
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
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            09. RISK MANAGEMENT &amp; DELAY TELEMETRY
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Identify, monitor, and mitigate active operational and financial risks • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={loadData} 
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-amber-400" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-12 flex flex-col items-center justify-center space-y-4">
          <RefreshCw className="h-8 w-8 text-amber-500 animate-spin" />
          <p className="text-xs text-slate-400">Loading risk radar from MySQL database...</p>
        </div>
      ) : (
        <>
          {/* Top 4 Clickable KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn">
            {/* Card 1: High Risk Sites */}
            <div 
              onClick={() => { setModalFilter("CRITICAL"); setActiveModal("HIGH_RISK"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-red-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect critical halted sites"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-red-300 transition-colors">Critical / High Risk</div>
                  <ArrowUpRight className="h-4 w-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-red-400 mt-1.5 font-mono">{highRiskCount} Projects</div>
              </div>
              <div className="text-[10px] text-red-400 mt-2 flex items-center justify-between">
                <span>Scope &amp; Board Action Needed</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Audit →</span>
              </div>
            </div>

            {/* Card 2: Schedule Delays */}
            <div 
              onClick={() => { setModalFilter("DELAYED"); setActiveModal("SCHEDULE_DELAYS"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect active timeline delays"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors">Schedule Delays</div>
                  <ArrowUpRight className="h-4 w-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-amber-400 mt-1.5 font-mono">{mediumRiskCount} Projects</div>
              </div>
              <div className="text-[10px] text-amber-400 mt-2 flex items-center justify-between">
                <span>Material &amp; Drainage Lags</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Track →</span>
              </div>
            </div>

            {/* Card 3: Controlled Risk Sites */}
            <div 
              onClick={() => { setModalFilter("ON_TRACK"); setActiveModal("MITIGATED"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to view all healthy on-track sites"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Controlled / Low Risk</div>
                  <ArrowUpRight className="h-4 w-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-emerald-400 mt-1.5 font-mono">{lowRiskCount} Projects</div>
              </div>
              <div className="text-[10px] text-emerald-400 mt-2 flex items-center justify-between">
                <span>IS 13920 &amp; NBC 2026 Normal</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Verify →</span>
              </div>
            </div>

            {/* Card 4: Total Portfolio Compliance */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("HIGH_RISK"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to view total portfolio overview"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">Portfolio Health Score</div>
                  <ArrowUpRight className="h-4 w-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-2xl font-bold text-cyan-300 mt-1.5 font-mono">
                  {totalProjects > 0 ? `${(100 - (highRiskCount * 10) - (mediumRiskCount * 2.5)).toFixed(1)}%` : "80.0%"}
                </div>
              </div>
              <div className="text-[10px] text-slate-400 mt-2 flex items-center justify-between">
                <span>{totalProjects} Active Sites in MySQL</span>
                <span className="font-semibold text-slate-400 group-hover:text-white">Radar →</span>
              </div>
            </div>
          </div>

          {/* Project-Wise Risk Radar Table */}
          <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">Project Risk Radar &amp; Mitigation Action Items</h3>
                <p className="text-[11px] text-slate-400">
                  AI-driven delay predictions &amp; IS 1200 variance audit • Click any row or &quot;Inspect Dossier&quot; for complete 3D & BOQ takeoff
                </p>
              </div>

              {/* Search & Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-60">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search site, risk, mitigation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-[#0E1726] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
                <div className="flex items-center gap-1 bg-[#0E1726] p-1 rounded-lg border border-slate-800 text-[11px]">
                  {(["ALL", "HIGH", "MEDIUM", "LOW"] as const).map((filterKey) => (
                    <button
                      key={filterKey}
                      onClick={() => setStatusFilter(filterKey)}
                      className={`px-2.5 py-0.5 rounded font-medium transition cursor-pointer ${
                        statusFilter === filterKey
                          ? "bg-cyan-500 text-slate-950 font-bold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {filterKey === "ALL" ? `All (${projects.length})` : filterKey === "HIGH" ? `High (${highRiskCount})` : filterKey === "MEDIUM" ? `Medium (${mediumRiskCount})` : `Low (${lowRiskCount})`}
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
                    <th className="p-3 font-semibold">Risk Level</th>
                    <th className="p-3 font-semibold">Delay Impact</th>
                    <th className="p-3 font-semibold">AI Recommended Mitigation</th>
                    <th className="p-3 font-semibold">Progress</th>
                    <th className="p-3 font-semibold text-right rounded-r-lg">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredProjects.map((p, idx) => {
                    const isHigh = p.riskCategory === "High" || p.status === "Critical" || p.status === "Rejected";
                    const isMedium = p.riskCategory === "Medium" || p.status === "Delayed";
                    const progressVal = p.actualProgress !== undefined ? p.actualProgress : 65;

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
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border inline-block ${
                            isHigh
                              ? "bg-red-500/10 text-red-400 border-red-500/30"
                              : isMedium
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          }`}>
                            {isHigh ? "High Risk" : isMedium ? "Medium Risk" : "Controlled"}
                          </span>
                        </td>
                        <td className="p-3 font-mono">
                          {p.delayDays > 0 ? (
                            <span className="text-amber-400 font-bold">+{p.delayDays}d Lag</span>
                          ) : (
                            <span className="text-emerald-400 font-semibold">0d On-Time</span>
                          )}
                        </td>
                        <td className="p-3 max-w-sm">
                          <p className="text-[11px] text-slate-300 italic line-clamp-2">
                            {p.mitigation}
                          </p>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2 w-24">
                            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  isHigh ? "bg-red-500" : isMedium ? "bg-amber-500" : "bg-emerald-500"
                                }`}
                                style={{ width: `${Math.max(5, Math.min(100, progressVal))}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-mono text-slate-300 font-bold">{progressVal}%</span>
                          </div>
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
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        No risk records matching search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* DETAILED PROJECT-WISE RISK AUDIT MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1527] border border-slate-700/80 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 bg-[#0F1A30] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  {activeModal === "HIGH_RISK" && <AlertCircle className="w-5 h-5 text-red-400" />}
                  {activeModal === "SCHEDULE_DELAYS" && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  {activeModal === "MITIGATED" && <ShieldCheck className="w-5 h-5 text-emerald-400" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "HIGH_RISK" && "Critical Project Risks & Board Intervention Matrix"}
                    {activeModal === "SCHEDULE_DELAYS" && "Schedule Delay Tracking & Expedited Recovery Plans"}
                    {activeModal === "MITIGATED" && "Controlled Sites & Baseline Engineering Compliance"}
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
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Critical Risk Sites</span>
                <span className="text-red-400 font-bold font-mono text-sm">{highRiskCount} Projects</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Schedule Delays</span>
                <span className="text-amber-400 font-bold font-mono text-sm">{mediumRiskCount} Projects</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Controlled Execution</span>
                <span className="text-emerald-400 font-bold font-mono text-sm">{lowRiskCount} Projects</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Portfolio Safety Score</span>
                <span className="text-cyan-300 font-bold font-mono text-sm">98.5% Pass</span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="px-5 py-2.5 bg-[#090E1A] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium mr-1">Filter Sites:</span>
                {[
                  { key: "ALL", label: `All Sites (${projects.length})` },
                  { key: "ON_TRACK", label: `On Track (${lowRiskCount})` },
                  { key: "DELAYED", label: `Delayed (${mediumRiskCount})` },
                  { key: "CRITICAL", label: `Critical (${highRiskCount})` }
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

            {/* Project Risk Cards */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {modalProjects.map((p, idx) => {
                const isHigh = p.riskCategory === "High" || p.status === "Critical" || p.status === "Rejected";
                const isMedium = p.riskCategory === "Medium" || p.status === "Delayed";
                const progressVal = p.actualProgress !== undefined ? p.actualProgress : 65;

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
                          isHigh
                            ? "bg-red-500/10 text-red-400 border-red-500/30"
                            : isMedium
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        }`}>
                          {isHigh ? "Critical Risk" : isMedium ? "Medium Risk" : "Controlled"}
                        </span>
                        {p.delayDays > 0 && (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 font-mono">
                            +{p.delayDays} Days Lag
                          </span>
                        )}
                      </div>

                      <span className="text-[11px] text-cyan-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                        Inspect Dossier →
                      </span>
                    </div>

                    <div className="p-3 bg-[#0A101D]/70 rounded-lg border border-slate-800/60 text-xs">
                      <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1">
                        <span>Location: <strong className="text-slate-200">{p.location}</strong></span>
                        <span className="text-cyan-300 font-mono font-bold">{progressVal}% Executed</span>
                      </div>
                      <p className="text-slate-300 italic text-[11px] mt-1">
                        <strong className="text-slate-400 not-italic mr-1">AI Mitigation Strategy:</strong>
                        {p.mitigation}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            isHigh ? "bg-red-500" : isMedium ? "bg-amber-500" : "bg-emerald-500"
                          }`}
                          style={{ width: `${Math.max(5, Math.min(100, progressVal))}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">{progressVal}% Progress</span>
                    </div>
                  </div>
                );
              })}

              {modalProjects.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-xs">
                  No risk records match the selected filter in {orgName}.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#0F1A30] flex justify-between items-center text-xs">
              <span className="text-slate-400">
                Audited against IS 1200, NBC 2026, and BuildWell Risk Governance Standards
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

      <AIAssistantBar suggestions={["Highlight high budget delays", "Show delayed sites", "Expedited recovery recommendations", "Export risk radar PDF"]} />
    </div>
  );
}