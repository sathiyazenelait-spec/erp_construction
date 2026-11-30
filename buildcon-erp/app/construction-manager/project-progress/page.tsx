"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { TrendingUp, Clock, AlertTriangle, X, Download, ShieldCheck, Users, Eye, CheckCircle2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function ProjectProgress() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/project-progress/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching project progress:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Project Progress Analytics...
      </div>
    );
  }

  const avgProgress = data?.averagePortfolioProgress || "61.3%";
  const onTrackText = data?.projectsOnTrack || "0% (0 Sites)";
  const criticalDelays = data?.criticalDelays || 5;
  const progressTrend = data?.progressTrend || [
    { m: "Jan", Planned: 20, Actual: 18 },
    { m: "Feb", Planned: 35, Actual: 32 },
    { m: "Mar", Planned: 50, Actual: 48 },
    { m: "Apr", Planned: 65, Actual: 61 },
    { m: "May", Planned: 75, Actual: 71 },
    { m: "Jun", Planned: 85, Actual: 76 }
  ];
  const projects = data?.projects || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">01. PROJECT PROGRESS</h2>
          <p className="text-xs text-slate-400">Detailed overview of target completions, milestone progress trends, and variances across active sites.</p>
        </div>
        <div className="text-xs text-amber-400 font-mono bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 3 Top Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Average Portfolio Progress */}
        <div
          onClick={() => setSelectedDossier({
            title: "Average Portfolio Progress Audit",
            metric: avgProgress,
            subtitle: "Overall Portfolio Completion Rate",
            detail: "Aggregated physical completion index computed across all 18 active construction projects.",
            signatures: [
              { role: "Project Director", name: "Er. Sivakumar", status: "Verified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Commercial Developments (6 Sites)", val: "78.2% Avg" },
              { label: "Residential Enclaves (7 Sites)", val: "68.4% Avg" },
              { label: "Infrastructure Viaducts (5 Sites)", val: "38.6% Avg" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:bg-blue-500/20 transition">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-medium">Average Portfolio Progress</div>
              <div className="text-xl font-bold text-white font-mono">{avgProgress}</div>
              <div className="text-[9px] text-blue-400 mt-0.5">Click for Audit Dossier →</div>
            </div>
          </div>
          <span className="text-xs text-slate-500 group-hover:text-blue-400">Inspect</span>
        </div>

        {/* Card 2: Projects On Track */}
        <div
          onClick={() => setSelectedDossier({
            title: "Projects On Track & Adherence Audit",
            metric: onTrackText,
            subtitle: "Sites Matching 100% Target Milestone",
            detail: "Currently all 18 sites are experiencing minor to critical variances (-2% to -15%) due to monsoon delays and material supply cycles.",
            signatures: [
              { role: "Workforce Manager", name: "A. David", status: "Muster Variance Logged" },
              { role: "Safety Officer", name: "S. Murugan", status: "Weather Stoppages Cleared" }
            ],
            breakdown: [
              { label: "Minor Delays (-2% to -5%)", val: "13 Sites" },
              { label: "Critical Delays (-10% to -15%)", val: "5 Sites" },
              { label: "Zero-Lag Projects", val: "0 Sites" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:bg-emerald-500/20 transition">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-medium">Projects On Track</div>
              <div className="text-xl font-bold text-white font-mono">{onTrackText}</div>
              <div className="text-[9px] text-emerald-400 mt-0.5">Click for Audit Dossier →</div>
            </div>
          </div>
          <span className="text-xs text-slate-500 group-hover:text-emerald-400">Inspect</span>
        </div>

        {/* Card 3: Critical Delays */}
        <div
          onClick={() => setSelectedDossier({
            title: "Critical Delays & Recovery Plan",
            metric: `${criticalDelays} Projects`,
            subtitle: "Sites with Variance >= -10%",
            detail: "5 sites require fast-track concreting and double-shift workforce allocations to recover milestones.",
            signatures: [
              { role: "Project Director", name: "Er. Sivakumar", status: "Fast-Track Clearance" },
              { role: "Lead QA/QC", name: "Er. K. Suresh", status: "Curing Verified" }
            ],
            breakdown: [
              { label: "Greenfield Eco-Residences", val: "-15% (Waterproofing)" },
              { label: "Oceanic Smart Tech Park", val: "-15% (Piling Rig Delay)" },
              { label: "Lakeview Waterfront Enclave", val: "-15% (Dewatering)" },
              { label: "Metro Station Viaduct Phase 2", val: "-15% (Traffic Diversion)" },
              { label: "Apex Health Sciences Hospital", val: "-10% (Rock Blasting)" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:bg-rose-500/20 transition">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-medium">Critical Delays</div>
              <div className="text-xl font-bold text-rose-400 font-mono">{criticalDelays} Projects</div>
              <div className="text-[9px] text-rose-400 mt-0.5">Click for Audit Dossier →</div>
            </div>
          </div>
          <span className="text-xs text-slate-500 group-hover:text-rose-400">Inspect</span>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Milestone Progress Trend (Planned vs Actual %)</h3>
          <span className="text-[10px] text-slate-400 font-mono">Consolidated Multi-Site S-Curve</span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={progressTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="plannedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
              <Area name="Planned Progress" type="monotone" dataKey="Planned" stroke="#3B82F6" strokeWidth={1.5} fillOpacity={1} fill="url(#plannedGrad)" />
              <Area name="Actual Progress" type="monotone" dataKey="Actual" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#actualGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Project Milestones Status Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Detailed Project Milestones Status</h3>
            <span className="text-[10px] text-slate-400">Click any row to inspect site engineer dossier and blueprint milestones</span>
          </div>
          <span className="text-xs text-amber-400 font-mono">{projects.length} Sites Tracked</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                <th className="pb-2.5">Project Name</th>
                <th className="pb-2.5">Planned Progress</th>
                <th className="pb-2.5">Actual Progress</th>
                <th className="pb-2.5">Variance</th>
                <th className="pb-2.5">Status</th>
                <th className="pb-2.5">Site Location</th>
                <th className="pb-2.5">Site In-Charge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {projects.map((p: any, idx: number) => {
                const isCritical = p.status === "Critical" || p.variance.includes("-10%") || p.variance.includes("-15%");
                return (
                  <tr
                    key={p.id || idx}
                    onClick={() => setSelectedProject(p)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-semibold text-white">{p.name}</td>
                    <td className="text-slate-350 font-mono">{p.plannedProgress}%</td>
                    <td className="text-white font-bold font-mono">{p.actualProgress}%</td>
                    <td className={`font-semibold font-mono ${isCritical ? "text-rose-400" : "text-amber-400"}`}>
                      {p.variance}
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        isCritical
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="text-slate-400 font-mono">{p.site}</td>
                    <td className="text-amber-300 font-mono">{p.inCharge}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-blue-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">Org: BuildWell Constructions Ltd • MySQL Live</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-blue-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Sector Breakdown</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-amber-400">{b.val}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              {selectedDossier.signatures.map((sig: any, idx: number) => (
                <div key={idx} className="p-2 rounded-lg bg-[#0e1628] text-xs font-mono">
                  <div className="text-amber-400 text-[10px]">{sig.role}</div>
                  <div className="text-white font-bold">{sig.name}</div>
                  <div className="text-emerald-400 text-[9px]">✓ {sig.status}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-blue-600 text-white font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Row Click Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedProject.name}</h3>
                <span className="text-xs text-slate-400 font-mono">{selectedProject.site} • {selectedProject.status}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-[#111C30] border border-slate-800">
                <div className="text-[10px] text-slate-400">Planned</div>
                <div className="text-lg font-bold text-white">{selectedProject.plannedProgress}%</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#111C30] border border-slate-800">
                <div className="text-[10px] text-slate-400">Actual</div>
                <div className="text-lg font-bold text-amber-400">{selectedProject.actualProgress}%</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#111C30] border border-slate-800">
                <div className="text-[10px] text-slate-400">Variance</div>
                <div className="text-lg font-bold text-rose-400">{selectedProject.variance}</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#111C30] border border-slate-800 space-y-1 text-xs">
              <div className="text-slate-400">Site Engineer In-Charge: <strong className="text-white">{selectedProject.inCharge}</strong></div>
              <div className="text-slate-400">Recovery Recommendation: Deploy extra shift concreting crew and expedite store indents.</div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedProject(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close Milestone Detail
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Export progress audit log", "Compare Chennai vs Madurai site progress", "Check delayed tasks detail"]} />
    </div>
  );
}
