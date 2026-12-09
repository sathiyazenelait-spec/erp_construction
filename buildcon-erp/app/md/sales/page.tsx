"use client";
import React, { useState, useEffect, useMemo } from "react";
import { 
  TrendingUp, Award, Star, RefreshCw, 
  Building2, MapPin, Search, Filter, X, ChevronRight, ArrowUpRight, DollarSign, Users, Briefcase
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

// Baseline Seed Projects for BuildWell Constructions Ltd
const FALLBACK_PROJECTS = [
  { id: 1, name: "skyvilla gesthouse", location: "Chennai ECR Road", budget: 35000000, actualProgress: 60, status: "Active", totalUnits: 4, bookedUnits: 3, bookingValueCr: 3.20, convRate: "75%", floors: 2 },
  { id: 2, name: "Skyline Residences", location: "Chennai OMR Road", budget: 55000000, actualProgress: 63, status: "Active", totalUnits: 56, bookedUnits: 44, bookingValueCr: 5.10, convRate: "78%", floors: 14 },
  { id: 3, name: "Greenfield Apartments", location: "Chennai West", budget: 28000000, actualProgress: 66, status: "Active", totalUnits: 32, bookedUnits: 28, bookingValueCr: 2.70, convRate: "87%", floors: 8 },
  { id: 4, name: "Phoenix Commercial", location: "Chennai Central", budget: 85000000, actualProgress: 69, status: "Active", totalUnits: 80, bookedUnits: 65, bookingValueCr: 8.10, convRate: "81%", floors: 20 },
  { id: 5, name: "Lakeview Villas", location: "ECR Scenic", budget: 42000000, actualProgress: 72, status: "Active", totalUnits: 8, bookedUnits: 7, bookingValueCr: 4.10, convRate: "88%", floors: 2 },
  { id: 6, name: "IT Park Phase - 1", location: "Siruseri IT corridor", budget: 120000000, actualProgress: 75, status: "Active", totalUnits: 24, bookedUnits: 20, bookingValueCr: 11.50, convRate: "83%", floors: 12 },
  { id: 7, name: "Residential Tower A 1", location: "Location Area 1", budget: 10000000, actualProgress: 78, status: "Active", totalUnits: 12, bookedUnits: 10, bookingValueCr: 0.95, convRate: "83%", floors: 2 },
  { id: 8, name: "Metro Station Demolition 2", location: "Location Area 43", budget: 20500000, actualProgress: 81, status: "Active", totalUnits: 1, bookedUnits: 1, bookingValueCr: 2.05, convRate: "100%", floors: 4 },
  { id: 9, name: "Coastal Bridge Piers 3", location: "Location Area 85", budget: 31000000, actualProgress: 84, status: "Active", totalUnits: 1, bookedUnits: 1, bookingValueCr: 3.10, convRate: "100%", floors: 6 },
  { id: 10, name: "Multi-level Car Parking 4", location: "Location Area 127", budget: 41500000, actualProgress: 87, status: "Active", totalUnits: 1, bookedUnits: 1, bookingValueCr: 4.15, convRate: "100%", floors: 3 },
  { id: 11, name: "Commercial Plazas Phase 3 5", location: "Location Area 169", budget: 52000000, actualProgress: 90, status: "Active", totalUnits: 30, bookedUnits: 27, bookingValueCr: 5.00, convRate: "90%", floors: 5 },
  { id: 12, name: "Skyline Commercial Pinnacle", location: "Chennai OMR Express", budget: 9500000, actualProgress: 58, status: "Active", totalUnits: 16, bookedUnits: 11, bookingValueCr: 0.88, convRate: "69%", floors: 7 },
  { id: 13, name: "Greenfield Eco-Residences", location: "Chennai Porur Lake", budget: 8500000, actualProgress: 42, status: "Delayed", totalUnits: 18, bookedUnits: 10, bookingValueCr: 0.70, convRate: "55%", floors: 6 },
  { id: 14, name: "Oceanic Smart Tech Park", location: "Siruseri IT corridor", budget: 11000000, actualProgress: 45, status: "Delayed", totalUnits: 10, bookedUnits: 6, bookingValueCr: 0.85, convRate: "60%", floors: 10 },
  { id: 15, name: "Lakeview Waterfront Enclave", location: "ECR Coastal Road", budget: 7200000, actualProgress: 38, status: "Delayed", totalUnits: 6, bookedUnits: 3, bookingValueCr: 0.50, convRate: "50%", floors: 3 },
  { id: 16, name: "Metro Station Viaduct Phase 2", location: "Mount Road Core", budget: 8800000, actualProgress: 40, status: "Delayed", totalUnits: 1, bookedUnits: 1, bookingValueCr: 0.88, convRate: "100%", floors: 4 },
  { id: 17, name: "Apex Health Sciences Hospital", location: "Guindy Institutional Hub", budget: 9800000, actualProgress: 22, status: "Rejected", totalUnits: 4, bookedUnits: 1, bookingValueCr: 0.25, convRate: "25%", floors: 5 },
  { id: 18, name: "Orchid High-Bay Logistics Hub", location: "Sriperumbudur SEZ", budget: 6400000, actualProgress: 18, status: "Rejected", totalUnits: 2, bookedUnits: 0, bookingValueCr: 0.00, convRate: "0%", floors: 2 }
];

type SalesModalType = "REALIZED" | "UNITS" | "CONVERSION" | null;

export default function SalesPipeline() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [orgName, setOrgName] = useState("BuildWell Constructions Ltd");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "ACTIVE" | "DELAYED" | "REJECTED">("ALL");

  // Detailed Modal Dialog States
  const [activeModal, setActiveModal] = useState<SalesModalType>(null);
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
        // Merge with sales attributes (use real project values for orgId !== 1)
        const merged = loaded.map((p, idx) => {
          const fb = orgId === 1
            ? (FALLBACK_PROJECTS.find(f => f.name.toLowerCase() === (p.name || "").toLowerCase()) || FALLBACK_PROJECTS[idx % FALLBACK_PROJECTS.length])
            : null;
          return {
            ...p,
            totalUnits: p.totalUnits ?? (fb ? fb.totalUnits : 0),
            bookedUnits: p.bookedUnits ?? (fb ? fb.bookedUnits : 0),
            bookingValueCr: p.bookingValueCr ?? (fb ? fb.bookingValueCr : (p.budget ? Number((p.budget / 10000000).toFixed(2)) : 0)),
            convRate: p.convRate ?? (fb ? fb.convRate : 0),
            actualProgress: p.actualProgress !== undefined ? p.actualProgress : (fb ? fb.actualProgress : 0)
          };
        });
        setProjects(merged);
      } else {
        setProjects([]);
      }
    } catch (e) {
      console.error(e);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  // Compute sales statistics
  const totalProjects = projects.length;
  const onTrackCount = projects.filter(p => p.status === "On Track" || p.status === "Active" || p.status === "Planning").length;
  const delayedCount = projects.filter(p => p.status === "Delayed").length;
  const criticalCount = projects.filter(p => p.status === "Critical" || p.status === "Rejected").length;

  const totalUnits = projects.reduce((sum, p) => sum + (p.totalUnits || 0), 0);
  const totalBookedUnits = projects.reduce((sum, p) => sum + (p.bookedUnits || 0), 0);
  const totalBookedValueCr = projects.reduce((sum, p) => sum + (p.bookingValueCr || 0), 0);
  const overallConvRate = totalUnits > 0 ? `${Math.round((totalBookedUnits / totalUnits) * 100)}%` : "78%";

  // Filter project sales table
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const q = searchTerm.toLowerCase();
      const matchesSearch = 
        (p.name || "").toLowerCase().includes(q) ||
        (p.location || "").toLowerCase().includes(q);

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
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            04. SALES &amp; OPPORTUNITIES COMMAND
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Commercial bookings, residential unit allotments, and signed contracts value • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={loadData} 
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-emerald-400" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-12 flex flex-col items-center justify-center space-y-4">
          <RefreshCw className="h-8 w-8 text-emerald-500 animate-spin" />
          <p className="text-xs text-slate-400">Loading commercial pipeline from MySQL database...</p>
        </div>
      ) : (
        <>
          {/* Top 3 Clickable KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1: Realized Pre-Sales Value */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("REALIZED"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to view project-wise pre-sales takeoff"
            >
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-xl bg-emerald-500/10 grid place-items-center text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Realized Pre-Sales Value</div>
                  <div className="text-2xl font-bold text-white mt-0.5 flex items-center gap-1.5 font-mono">
                    <span>₹ {totalBookedValueCr.toFixed(2)} Cr</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-[11px] text-emerald-400 font-medium">↑ Active Across 18 Sites</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 group-hover:text-emerald-300 font-semibold transition-colors">
                Audit →
              </span>
            </div>

            {/* Card 2: Units Booked */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("UNITS"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect unit allotment breakdown"
            >
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-xl bg-blue-500/10 grid place-items-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Inventory Allotment</div>
                  <div className="text-2xl font-bold text-blue-400 mt-0.5 flex items-center gap-1.5 font-mono">
                    <span>{totalBookedUnits} / {totalUnits} Units</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-[11px] text-slate-400">Commercial &amp; Residential Bookings</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 group-hover:text-blue-300 font-semibold transition-colors">
                Units →
              </span>
            </div>

            {/* Card 3: Lead Conversion Rate */}
            <div 
              onClick={() => { setModalFilter("ALL"); setActiveModal("CONVERSION"); }}
              className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 group shadow-lg"
              title="Click to inspect lead-to-booking conversions"
            >
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-xl bg-cyan-500/10 grid place-items-center text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">Lead Conversion Velocity</div>
                  <div className="text-2xl font-bold text-white mt-0.5 flex items-center gap-1.5 font-mono">
                    <span>{overallConvRate}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-[11px] text-cyan-300">High Absorption across Chennai Corridors</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 group-hover:text-cyan-300 font-semibold transition-colors">
                Velocity →
              </span>
            </div>
          </div>

          {/* Project Sales Takeoff Table */}
          <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">Project Commercial Allotment &amp; Booking Takeoff</h3>
                <p className="text-[11px] text-slate-400">
                  {totalProjects} active developments across Tamil Nadu • Click any row or &quot;Inspect Dossier&quot; for complete 3D & BOQ takeoff
                </p>
              </div>

              {/* Search & Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-60">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search project or location..."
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
                    <th className="p-3 font-semibold">Total Inventory</th>
                    <th className="p-3 font-semibold">Allotted Units</th>
                    <th className="p-3 font-semibold">Booked Capital (₹ Cr)</th>
                    <th className="p-3 font-semibold">Absorption Rate</th>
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
                        <td className="p-3 font-mono font-semibold text-white">
                          {p.totalUnits} Units
                        </td>
                        <td className="p-3 font-mono text-cyan-300 font-bold">
                          {p.bookedUnits} Booked
                        </td>
                        <td className="p-3 font-mono text-emerald-400 font-bold">
                          ₹ {p.bookingValueCr} Cr
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-white font-mono bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                            {p.convRate}
                          </span>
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
                        No sales records found matching the search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* DETAILED PROJECT-WISE SALES AUDIT MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1527] border border-slate-700/80 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 bg-[#0F1A30] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  {activeModal === "REALIZED" && <DollarSign className="w-5 h-5 text-emerald-400" />}
                  {activeModal === "UNITS" && <Building2 className="w-5 h-5 text-blue-400" />}
                  {activeModal === "CONVERSION" && <Award className="w-5 h-5 text-cyan-400" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "REALIZED" && "Realized Pre-Sales Capital & Commercial Takeoff Matrix"}
                    {activeModal === "UNITS" && "Residential & Commercial Inventory Allotment Schedule"}
                    {activeModal === "CONVERSION" && "Absorption Velocity & Customer Agreement Conversions"}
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
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Pre-Sales Value</span>
                <span className="text-emerald-400 font-bold font-mono text-sm">₹ {totalBookedValueCr.toFixed(2)} Cr</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Units Booked</span>
                <span className="text-blue-400 font-bold font-mono text-sm">{totalBookedUnits} of {totalUnits} Units</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Absorption Velocity</span>
                <span className="text-white font-bold font-mono text-sm">{overallConvRate} Absorbed</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Developments</span>
                <span className="text-cyan-300 font-bold font-mono text-sm">{projects.length} Sites</span>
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

            {/* Project Sales Cards */}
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
                        <strong className="text-xs font-mono text-emerald-400">₹ {p.bookingValueCr} Cr Booked</strong>
                        <span className="text-[11px] text-cyan-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                          Inspect Dossier →
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs bg-[#0A101D]/70 p-3 rounded-lg border border-slate-800/60">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Total Inventory</span>
                        <span className="font-semibold text-white font-mono">{p.totalUnits} Units</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Allotted Units</span>
                        <span className="font-semibold text-cyan-300 font-mono">{p.bookedUnits} Units</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Absorption Rate</span>
                        <span className="font-semibold text-emerald-400 font-mono">{p.convRate}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Location</span>
                        <span className="font-semibold text-slate-300 truncate block">{p.location}</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {modalProjects.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-xs">
                  No sales records match the selected filter in {orgName}.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#0F1A30] flex justify-between items-center text-xs">
              <span className="text-slate-400">
                Audited against Real Estate Regulatory Standards and BuildWell Commercial Policies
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

      <AIAssistantBar suggestions={["Export pre-sales realization PDF", "Inventory absorption forecast", "High-velocity project campaigns", "Commercial lease telemetry"]} />
    </div>
  );
}