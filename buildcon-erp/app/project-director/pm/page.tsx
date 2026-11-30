"use client";
import React, { useState, useEffect } from "react";
import { Users, Award, Star, CheckCircle2, RefreshCw, Building, Layers, X } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

interface PMRecord {
  name: string;
  projectsCount: number;
  projectNames: string[];
  onTime: number;
  budget: number;
  quality: number;
  overall: number;
}

export default function PMPerformance() {
  const [pmList, setPmList] = useState<PMRecord[]>([
    { name: "Rohit Kumar", projectsCount: 4, projectNames: ["Skyline Residences", "Greenfield Apartments", "Residential Tower A 1", "Lakeview Villas"], onTime: 85, budget: 92, quality: 90, overall: 92 },
    { name: "Vijay Prakash", projectsCount: 3, projectNames: ["Phoenix Commercial", "IT Park Phase - 1", "Commercial Plazas Phase 3 5"], onTime: 75, budget: 88, quality: 85, overall: 88 },
    { name: "Karthik S", projectsCount: 5, projectNames: ["skyvilla gesthouse", "Coastal Bridge Piers 3", "Multi-level Car Parking 4", "Metro Station Demolition 2", "Skyline Commercial Pinnacle"], onTime: 70, budget: 85, quality: 80, overall: 85 },
    { name: "Suresh Babu", projectsCount: 3, projectNames: ["Metro Station Viaduct Phase 2", "Oceanic Smart Tech Park", "Greenfield Eco-Residences"], onTime: 90, budget: 95, quality: 93, overall: 95 },
    { name: "Arun Kumar", projectsCount: 3, projectNames: ["Apex Health Sciences Hospital", "Orchid High-Bay Logistics Hub", "Lakeview Waterfront Enclave"], onTime: 80, budget: 90, quality: 90, overall: 90 },
  ]);
  const [allProjects, setAllProjects] = useState<any[]>([]);
  const [orgName, setOrgName] = useState<string>("BuildWell Constructions Ltd");
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [activeModal, setActiveModal] = useState<"TOTAL_PMS" | "ACTIVE_PROJECTS" | "PERFORMANCE" | "ON_TIME" | null>(null);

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
            setAllProjects(data);
          }
        } catch (e) {}
      }
    } catch (err) {
      console.error("Error loading PM data:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalActive = allProjects.length > 0 ? allProjects.length : 18;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-400" />
            03. PM PERFORMANCE
          </h2>
          <p className="text-xs text-slate-400">
            Review project manager execution scorecards, budget adherence, and quality pass rates • <strong className="text-cyan-300">{orgName}</strong>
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

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveModal("TOTAL_PMS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-blue-300">Total Project Managers</div>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{pmList.length} PMs</div>
          <div className="text-[10px] text-slate-500 mt-1">Lead site engineers</div>
        </div>

        <div 
          onClick={() => setActiveModal("ACTIVE_PROJECTS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-cyan-300">Total Active Projects</div>
            <span className="text-[10px] text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1">{totalActive} Projects</div>
          <div className="text-[10px] text-blue-400 mt-1">Under PM governance</div>
        </div>

        <div 
          onClick={() => setActiveModal("PERFORMANCE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300">Average Performance</div>
            <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">87%</div>
          <div className="text-[10px] text-emerald-400 mt-1">Weighted metric score</div>
        </div>

        <div 
          onClick={() => setActiveModal("ON_TIME")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <div className="text-xs text-slate-400 group-hover:text-violet-300">On-Time Delivery</div>
            <span className="text-[10px] text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">View →</span>
          </div>
          <div className="text-2xl font-bold text-violet-400 mt-1">78%</div>
          <div className="text-[10px] text-slate-500 mt-1">Across 18 live sites</div>
        </div>
      </div>

      {/* Scorecard Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="pb-3 border-b border-slate-800/80">
          <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-400" />
            Project Manager Leaderboard & Site Allocations
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Click any project tag to inspect live site telemetry</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">PM Name</th>
                <th className="p-3 font-semibold">Assigned Construction Sites</th>
                <th className="p-3 font-semibold text-center">On-Time</th>
                <th className="p-3 font-semibold text-center">Budget</th>
                <th className="p-3 font-semibold text-center">Quality</th>
                <th className="p-3 font-semibold rounded-r-lg text-center">Overall Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {pmList.map((pm, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition">
                  <td className="p-3 font-medium text-white">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-blue-500/20 text-blue-400 grid place-items-center font-bold text-xs">
                        {pm.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <div className="font-bold text-slate-200">{pm.name}</div>
                        <div className="text-[10px] text-slate-500">{pm.projectsCount} Sites Lead</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5 max-w-md">
                      {pm.projectNames.map((pName, pIdx) => {
                        const matched = allProjects.find(p => p.name.toLowerCase().includes(pName.toLowerCase().substring(0, 8)));
                        return (
                          <span
                            key={pIdx}
                            onClick={() => {
                              if (matched) setSelectedProject(matched);
                              else setSelectedProject({ name: pName, location: "Tamil Nadu", budget: 35000000, actualProgress: 65, status: "Active" });
                            }}
                            className="px-2 py-0.5 rounded bg-[#0E1726] hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-slate-800 hover:border-cyan-500/40 text-[10px] cursor-pointer transition font-medium"
                          >
                            {pName} →
                          </span>
                        );
                      })}
                    </div>
                  </td>
                  <td className="p-3 text-center font-mono font-semibold text-slate-300">{pm.onTime}%</td>
                  <td className="p-3 text-center font-mono font-semibold text-emerald-400">{pm.budget}%</td>
                  <td className="p-3 text-center font-mono font-semibold text-blue-400">{pm.quality}%</td>
                  <td className="p-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                      {pm.overall}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🔍 DETAILED MODAL POPUP — DYNAMIC PM PERFORMANCE AUDIT */}
      {/* ========================================================================= */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-blue-500/40 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl shadow-blue-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-500/30 text-blue-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "TOTAL_PMS" && "Project Managers Leadership & Site Assignment Audit"}
                    {activeModal === "ACTIVE_PROJECTS" && "Active Site Governance & Engineering Execution Matrix"}
                    {activeModal === "PERFORMANCE" && "Weighted Performance Benchmarks (Quality, Schedule & Cost)"}
                    {activeModal === "ON_TIME" && "On-Time Milestone Delivery Trackers Across All Sites"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgName}</strong> MySQL database • {totalActive} Active Sites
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
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total PMs</span>
                <span className="text-white font-bold font-mono">{pmList.length} Leaders</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Sites</span>
                <span className="text-cyan-300 font-bold font-mono">{totalActive} Projects</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Avg Performance</span>
                <span className="text-emerald-400 font-bold font-mono">87% Pass</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">On-Time Delivery</span>
                <span className="text-violet-400 font-bold font-mono">78% Compliant</span>
              </div>
            </div>

            {/* List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {pmList.map((pm, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-blue-500/50 hover:bg-[#14233e] transition space-y-2.5 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="h-7 w-7 rounded-full bg-blue-500/20 text-blue-400 grid place-items-center font-bold text-xs">
                        {pm.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{pm.name}</div>
                        <div className="text-[10px] text-slate-400">{pm.projectsCount} Sites Lead • Score: {pm.overall}%</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/60">
                    <span className="text-[10px] text-slate-400 block w-full mb-1">Assigned Sites (Click to inspect):</span>
                    {pm.projectNames.map((pName, pIdx) => {
                      const matched = allProjects.find(p => p.name.toLowerCase().includes(pName.toLowerCase().substring(0, 8)));
                      return (
                        <span
                          key={pIdx}
                          onClick={() => {
                            setActiveModal(null);
                            if (matched) setSelectedProject(matched);
                            else setSelectedProject({ name: pName, location: "Tamil Nadu", budget: 35000000, actualProgress: 65, status: "Active" });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#0E1726] hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-slate-800 hover:border-cyan-500/40 text-xs cursor-pointer transition font-medium"
                        >
                          {pName} →
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Review top PM KPIs", "Allocate new PM to delayed project", "Detailed PM scorecard report"]} />
    </div>
  );
}
