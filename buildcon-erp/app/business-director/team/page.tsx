"use client";
import React, { useState, useEffect } from "react";
import { Users, Award, TrendingUp, CheckCircle2, RefreshCw } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function TeamPerformance() {
  const [teamPerformance, setTeamPerformance] = useState<any[]>([
    { id: 1, name: "Arun Kumar", leads: 312, proposals: 45, wins: 12, value: "₹ 28.4 Cr", achieved: 126 },
    { id: 2, name: "Priya Sharma", leads: 299, proposals: 38, wins: 9, value: "₹ 22.7 Cr", achieved: 108 },
    { id: 3, name: "Vijay Prakash", leads: 245, proposals: 30, wins: 7, value: "₹ 18.5 Cr", achieved: 100 },
    { id: 4, name: "Karthik S", leads: 190, proposals: 26, wins: 8, value: "₹ 16.5 Cr", achieved: 92 },
    { id: 5, name: "Sneha Reddy", leads: 154, proposals: 22, wins: 5, value: "₹ 11.2 Cr", achieved: 88 },
  ]);

  const [kpi, setKpi] = useState({
    totalMembers: "15 Members",
    activeMembers: "15 Members",
    topPerformer: "Arun Kumar",
    teamAchievement: "118%"
  });

  const [loading, setLoading] = useState(false);
  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/team/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.team) setTeamPerformance(data.team);
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend team fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [activeKpiAudit, setActiveKpiAudit] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, [orgId]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">13. TEAM PERFORMANCE</h2>
          <p className="text-xs text-slate-400">Track and review sales team quotas, individual win values, and leads allocations</p>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* KPI Stats — Clickable */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveKpiAudit("Total Team Members")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Total Team Members</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{kpi.totalMembers}</div>
          <p className="text-[10px] text-slate-500 mt-1">Across regional branches</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Active This Month")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Active This Month</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1">{kpi.activeMembers}</div>
          <p className="text-[10px] text-slate-500 mt-1">All reps active in CRM</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Top Performer")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-emerald-300">
            <span>Top Performer</span>
            <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{kpi.topPerformer}</div>
          <p className="text-[10px] text-slate-500 mt-1">126% quota attainment</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Team Achievement")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-violet-300">
            <span>Team Achievement</span>
            <span className="text-[10px] text-violet-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-violet-400 mt-1">{kpi.teamAchievement}</div>
          <p className="text-[10px] text-slate-500 mt-1">Surpassing quarterly quota</p>
        </div>
      </div>

      {/* Team Table — Clickable rows */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">BDD Executive Leaderboard ({teamPerformance.length})</h3>
          <span className="text-[11px] text-slate-500 font-mono">Click member row for complete rep dossier</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/80 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Team Member</th>
                <th className="p-3 font-semibold text-center">Leads Handled</th>
                <th className="p-3 font-semibold text-center">Proposals Sent</th>
                <th className="p-3 font-semibold text-center">Deals Won</th>
                <th className="p-3 font-semibold text-right">Won Value</th>
                <th className="p-3 font-semibold text-right">Quota Achieved</th>
                <th className="p-3 font-semibold rounded-r-lg text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {teamPerformance.map((m, idx) => (
                <tr 
                  key={m.id || idx} 
                  onClick={() => setSelectedMember(m)}
                  className="hover:bg-slate-850/60 cursor-pointer transition"
                >
                  <td className="p-3 font-semibold text-white flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span className="hover:text-cyan-300 transition-colors">{m.name}</span>
                  </td>
                  <td className="p-3 text-center text-slate-300 font-mono">{m.leads}</td>
                  <td className="p-3 text-center text-slate-300 font-mono">{m.proposals}</td>
                  <td className="p-3 text-center text-emerald-400 font-bold font-mono">{m.wins}</td>
                  <td className="p-3 text-right font-mono font-bold text-white">{m.value}</td>
                  <td className="p-3 text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      m.achieved >= 100 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    }`}>
                      {m.achieved}%
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <span className="text-[10px] text-blue-400 hover:underline font-bold">Dossier →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MEMBER DOSSIER MODAL */}
      {selectedMember && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedMember(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedMember.name}</h3>
                  <span className="text-xs text-cyan-400 font-mono">Senior Business Development Executive</span>
                </div>
              </div>
              <button onClick={() => setSelectedMember(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Leads Handled</span>
                <span className="text-white font-mono font-bold text-sm">{selectedMember.leads}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Proposals Sent</span>
                <span className="text-blue-400 font-mono font-bold text-sm">{selectedMember.proposals}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Contracts Won</span>
                <span className="text-emerald-400 font-mono font-bold text-sm">{selectedMember.wins}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Total Deal Value</span>
                <span className="text-yellow-400 font-mono font-bold text-sm">{selectedMember.value}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Quota Achieved</span>
                <span className="text-violet-400 font-mono font-bold text-sm">{selectedMember.achieved}%</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Incentive Status</span>
                <span className="text-emerald-400 font-bold">Eligible (Tier-1)</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Territory & Sector Ownership</span>
              <p className="text-slate-300">
                Primary portfolio includes high-value institutional hospital projects, commercial office parks, and luxury villa projects across Tamil Nadu.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedMember(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI AUDIT MODAL */}
      {activeKpiAudit && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveKpiAudit(null)}
        >
          <div 
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">{activeKpiAudit} Audit Leaderboard</h3>
              </div>
              <button onClick={() => setActiveKpiAudit(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto">
              {teamPerformance.map((m, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-white">{m.name}</span>
                    <span className="text-slate-400 ml-2 font-mono">({m.wins} deals won)</span>
                  </div>
                  <div className="font-mono text-emerald-400 font-bold">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Team member bonus distribution", "Reallocate lead pipelines", "Top performers breakdown"]} />
    </div>
  );
}
