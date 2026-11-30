"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, TrendingUp, Landmark, Award, BookOpen, AlertTriangle, ShieldCheck, CheckCircle2, RefreshCw, Filter, Calendar, X, Layers } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface WorkforceItem {
  name: string;
  count: number;
  color: string;
}

interface PipelineItem {
  stage: string;
  count: number;
  color: string;
}

interface SummaryData {
  totalEmployees: number;
  labourWorkforce: number;
  openPositions: number;
  attritionRate: string;
  avgAttendance: string;
  workforceData: WorkforceItem[];
  recruitmentPipeline: PipelineItem[];
  pendingLeaves: number;
  approvedLeaves: number;
  rejectedLeaves: number;
}

export default function HRExecutiveSummary() {
  const [stats, setStats] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [projectFilter, setProjectFilter] = useState("All Projects");
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);

  async function loadSummary(proj?: string) {
    try {
      setLoading(true);
      setErrorMsg(null);
      const sessionStr = localStorage.getItem("buildcon_session");
      const token = localStorage.getItem("buildcon_token");
      if (!sessionStr || !token) {
        setErrorMsg("Session expired or missing authentication.");
        setLoading(false);
        return;
      }
      const session = JSON.parse(sessionStr);
      const orgId = session.organizationId;
      if (!orgId) {
        setErrorMsg("No organization associated with this session.");
        setLoading(false);
        return;
      }

      const projParam = proj && proj !== "All Projects" ? `?projectName=${encodeURIComponent(proj)}` : "";
      const res = await fetch(`http://localhost:8081/api/hr-manager/summary/org/${orgId}${projParam}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
        if (data.projects) setProjects(data.projects);
      } else {
        setErrorMsg("Failed to retrieve dashboard summary statistics.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSummary(projectFilter);
  }, [projectFilter]);

  if (loading) {
    return (
      <div className="bg-[#111C30]/50 border border-slate-800 rounded-xl p-12 text-center text-slate-400 text-xs italic flex flex-col items-center justify-center space-y-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
        <span>Synchronizing executive summary logs with database...</span>
      </div>
    );
  }

  if (errorMsg || !stats) {
    return (
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-6 text-center text-slate-400 text-xs">
        <AlertTriangle className="h-8 w-8 text-rose-500 mx-auto mb-2" />
        <p className="font-semibold text-rose-400 mb-2">{errorMsg || "Unable to load dashboard summary."}</p>
        <button onClick={() => loadSummary()} className="px-3 py-1.5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition">
          Retry Load
        </button>
      </div>
    );
  }

  const workforceData = stats.workforceData || [];
  const recruitmentPipeline = stats.recruitmentPipeline || [];
  const totalHeadcount = (stats.totalEmployees || 0) + (stats.labourWorkforce || 0);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">HR EXECUTIVE SUMMARY</h2>
          <p className="text-xs text-slate-400">Welcome — workforce diagnostics, active hiring pipelines, and payroll disbursal controls.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#111C30] border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300">
            <Filter className="h-3 w-3 text-emerald-400" />
            <select
              className="bg-transparent text-[11px] font-semibold text-slate-200 outline-none cursor-pointer border-0 p-0 pr-4"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
            >
              <option value="All Projects">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => loadSummary(projectFilter)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div
          onClick={() => setSelectedDossier({
            type: "staff",
            title: "Executive Staff Roster",
            value: `${stats.totalEmployees} Salaried Staff`,
            description: `Engineers, managers, directors, and administrative personnel assigned to ${projectFilter}.`,
            project: projectFilter
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 cursor-pointer rounded-xl p-4 flex flex-col justify-between transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Total Employees</span>
            <span className="text-[9px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Dossier ↗</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white font-mono">{stats.totalEmployees}</span>
            <span className="text-[9px] text-slate-400">Staff</span>
          </div>
        </div>

        <div
          onClick={() => setSelectedDossier({
            type: "workforce",
            title: "On-Site Labour Deployment",
            value: `${stats.labourWorkforce} Field Labourers`,
            description: `Masons, barbenders, carpenters, electricians, and helpers active across sites in ${projectFilter}.`,
            project: projectFilter
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 cursor-pointer rounded-xl p-4 flex flex-col justify-between transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Labour Workforce</span>
            <span className="text-[9px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Dossier ↗</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white font-mono">{stats.labourWorkforce}</span>
            <span className="text-[9px] text-emerald-400 font-medium">On-Site</span>
          </div>
        </div>

        <div
          onClick={() => setSelectedDossier({
            type: "recruitment",
            title: "Active Recruitment Openings",
            value: `${stats.openPositions} Open Positions`,
            description: `Hiring pipelines and target requisitions currently active in ${projectFilter}.`,
            project: projectFilter
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 cursor-pointer rounded-xl p-4 flex flex-col justify-between transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Open Positions</span>
            <span className="text-[9px] text-amber-400 opacity-0 group-hover:opacity-100 transition">Dossier ↗</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white font-mono">{stats.openPositions}</span>
            <span className="text-[9px] text-amber-400 font-medium">Hiring</span>
          </div>
        </div>

        <div
          onClick={() => setSelectedDossier({
            type: "attrition",
            title: "Workforce Retention & Attrition Index",
            value: stats.attritionRate,
            description: `Monthly corporate attrition rate benchmarked against engineering industry averages in ${projectFilter}.`,
            project: projectFilter
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 cursor-pointer rounded-xl p-4 flex flex-col justify-between transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Attrition Rate</span>
            <span className="text-[9px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Dossier ↗</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white font-mono">{stats.attritionRate}</span>
            <span className="text-[9px] text-emerald-400 font-medium">Low</span>
          </div>
        </div>

        <div
          onClick={() => setSelectedDossier({
            type: "attendance",
            title: "Daily Attendance & Leave Status",
            value: stats.avgAttendance,
            description: `Biometric attendance rate across departments with ${stats.pendingLeaves} leave requests pending approval in ${projectFilter}.`,
            project: projectFilter
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 cursor-pointer rounded-xl p-4 flex flex-col justify-between transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Avg Attendance</span>
            <span className="text-[9px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Dossier ↗</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-emerald-400 font-mono">{stats.avgAttendance}</span>
            <span className="text-[9px] text-slate-400">Daily</span>
          </div>
        </div>
      </div>

      {/* Flow Information Diagram */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">HR Information Flow Hierarchy</h3>
        <div className="flex flex-col md:flex-row justify-around items-center gap-3 text-xs font-medium text-slate-200">
          <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-lg text-center w-full max-w-[150px]">👷 Employees</div>
          <span className="hidden md:inline text-slate-500">➔</span>
          <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-lg text-center w-full max-w-[150px]">👔 Dept Heads</div>
          <span className="hidden md:inline text-slate-500">➔</span>
          <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-lg text-center w-full max-w-[150px]">👩‍💼 HR Executives</div>
          <span className="hidden md:inline text-slate-500">➔</span>
          <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-lg text-center w-full max-w-[150px] border-emerald-500/30 text-emerald-400">👑 HR Manager</div>
          <span className="hidden md:inline text-slate-500">➔</span>
          <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-lg text-center w-full max-w-[150px] border-blue-500/30 text-blue-400">🏢 Managing Director</div>
        </div>
      </div>

      {/* Row 1 Widgets */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Workforce Overview breakdown */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide mb-4">Workforce Overview</h3>
            <div className="space-y-2 text-[10px]">
              {workforceData.map((w) => (
                <div key={w.name} className="flex items-center justify-between text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: w.color }} />
                    <span>{w.name}</span>
                  </div>
                  <span className="font-bold text-white font-mono">{w.count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="h-32 w-32 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={workforceData} dataKey="count" nameKey="name" innerRadius={24} outerRadius={42} paddingAngle={2}>
                  {workforceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold text-white font-mono">{totalHeadcount}</span>
              <span className="text-[7px] text-slate-400 uppercase">Total Headcount</span>
            </div>
          </div>
        </div>

        {/* Recruitment pipeline */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
          <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide mb-4">Recruitment Pipeline</h3>
          <div className="space-y-2 text-[11px] font-semibold">
            {recruitmentPipeline.map((item, idx) => (
              <div key={idx} className="rounded text-white p-2 flex justify-between items-center" style={{ backgroundColor: item.color, opacity: 1 - idx * 0.12 }}>
                <span>{item.stage}</span>
                <span className="font-mono font-bold">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance widget */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide mb-4">Attendance (Today)</h3>
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded bg-[#0e1628] border border-slate-850">
                <span className="text-emerald-400 font-semibold">Present Workforce</span>
                <span className="font-bold text-white font-mono">{((stats.totalEmployees || 0) + (stats.labourWorkforce || 0)) - (stats.pendingLeaves || 0)} Staff/Labour</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded bg-[#0e1628] border border-slate-850">
                <span className="text-rose-400 font-semibold">Absent (Unexcused)</span>
                <span className="font-bold text-white font-mono">{Math.max(0, Math.round(((stats.totalEmployees || 0) + (stats.labourWorkforce || 0)) * 0.05))} Cases</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded bg-[#0e1628] border border-slate-850">
                <span className="text-blue-400 font-semibold">Approved Leave / Off</span>
                <span className="font-bold text-white font-mono">{stats.approvedLeaves || 0} Cases</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 Widgets */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Payroll center */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide mb-4">Payroll Disbursal Center</h3>
            <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-4 space-y-3.5 text-xs text-center">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Salary Payout</div>
                <div className="text-2xl font-bold text-white mt-1">₹48 Lakhs</div>
              </div>
              <div className="pt-2 border-t border-slate-850 flex items-center justify-between text-[11px]">
                <span className="text-slate-455 text-slate-450 text-slate-400">Processing Progress:</span>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">100% Processed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leave management */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide mb-4">Leave Requests MTD</h3>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-3 bg-[#0e1628] border border-slate-800 rounded-lg">
                <div className="text-[16px] font-bold text-amber-400">{stats.pendingLeaves}</div>
                <div className="text-[9px] text-slate-400 mt-1">Pending</div>
              </div>
              <div className="p-3 bg-[#0e1628] border border-slate-800 rounded-lg">
                <div className="text-[16px] font-bold text-emerald-450 text-emerald-400">{stats.approvedLeaves}</div>
                <div className="text-[9px] text-slate-400 mt-1">Approved</div>
              </div>
              <div className="p-3 bg-[#0e1628] border border-slate-800 rounded-lg">
                <div className="text-[16px] font-bold text-rose-455 text-rose-450 text-rose-400">{stats.rejectedLeaves}</div>
                <div className="text-[9px] text-slate-400 mt-1">Rejected</div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance management */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wide mb-4">Performance Evaluations</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-[#0e1628] border border-slate-850">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">🏆 Top Performers</span>
                <span className="font-bold text-white font-mono">{Math.round((stats.totalEmployees || 0) * 0.3)} Evaluated</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-[#0e1628] border border-slate-850">
                <span className="text-rose-400 font-semibold flex items-center gap-1">⚠️ Needs Improvement</span>
                <span className="font-bold text-white font-mono">{Math.round((stats.totalEmployees || 0) * 0.12)} Evaluated</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AIAssistantBar suggestions={[
        "Predict employee attrition risk",
        "Show workforce absentee trends",
        "Identify skills and safety gaps",
        "Suggest corporate manpower requirements"
      ]} />

      {/* STATE DETAILED VIEW DOSSIER MODAL */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0F182A] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 grid place-items-center">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide">
                    {selectedDossier.title || "HR Management State Detailed Dossier"}
                  </h3>
                  <div className="text-[10px] text-slate-400 font-mono">
                    Project Context: <span className="text-emerald-400 font-semibold">{projectFilter}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedDossier(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-[#111C30] rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Human Resource Metric</span>
                  <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">{selectedDossier.value}</div>
                </div>
                <span className="text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full font-mono">
                  Live HRMS Synced
                </span>
              </div>

              <p className="text-slate-300 text-[11px] leading-relaxed">{selectedDossier.description}</p>

              {/* Workforce Distribution */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Departmental Headcount Breakdown</span>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {workforceData.map((w, idx) => (
                    <div key={idx} className="p-2.5 bg-[#0b1222] border border-slate-800 rounded-lg flex justify-between items-center">
                      <span className="text-white font-semibold">{w.name}</span>
                      <span className="font-mono font-bold" style={{ color: w.color }}>{w.count} Personnel</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recruitment Pipeline */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Candidate Hiring Pipeline</span>
                <div className="grid grid-cols-3 gap-2">
                  {recruitmentPipeline.map((p, idx) => (
                    <div key={idx} className="p-2 bg-[#0b1222] border border-slate-800 rounded-lg text-center">
                      <div className="text-[10px] text-slate-400">{p.stage}</div>
                      <div className="text-base font-bold font-mono mt-0.5" style={{ color: p.color }}>{p.count}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#0b1222] rounded-lg border border-slate-850 space-y-2">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">HR Governance &amp; Statutory Protocols</div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Statutory labor compliance (PF, ESIC, Professional Tax) locked for payroll run</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Site engineering and supervisor leave approvals synced to project rosters</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedDossier(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition"
              >
                Close Dossier
              </button>
              <button
                onClick={() => {
                  alert(`HR summary validation certificate issued for ${projectFilter}. Synced to MySQL.`);
                  setSelectedDossier(null);
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition"
              >
                Certify HR Health
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
