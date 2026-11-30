"use client";
import React, { useState, useEffect } from "react";
import { Trophy, Award, TrendingUp, DollarSign, RefreshCw, X, Target, CheckCircle2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function TargetsIncentives() {
  const [kpi, setKpi] = useState({
    targetRevenue: "₹ 15.0 Cr",
    achievedRevenue: "₹ 12.4 Cr (83%)",
    incentivesEarned: "₹ 2.45 Cr",
    teamLimit: "₹ 48.5 L"
  });

  const [monthlyProgress, setMonthlyProgress] = useState<any[]>([
    { title: "Projects Target", current: 10, target: 10, label: "10 / 10 Won (100%)", percent: 100, color: "emerald", details: "All 10 earmarked municipal and private tenders secured." },
    { title: "Revenue Target", current: 12.4, target: 15.0, label: "₹12.4 Cr / ₹15.0 Cr (83%)", percent: 83, color: "blue", details: "₹12.4 Cr billed with ₹2.6 Cr queued in closing milestones." },
    { title: "Qualified Leads Quota", current: 520, target: 600, label: "520 / 600 Leads (87%)", percent: 87, color: "amber", details: "520 pre-screened developer leads processed through CRM." },
    { title: "Tenders Won Rate", current: 4, target: 5, label: "4 / 5 Won (80%)", percent: 80, color: "violet", details: "4 EPC bids cleared and awarded with 1 awaiting final award." },
  ]);

  const [loading, setLoading] = useState(false);
  const [activeKpiAudit, setActiveKpiAudit] = useState<string | null>(null);
  const [selectedProgress, setSelectedProgress] = useState<any | null>(null);

  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/targets/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.kpi) setKpi(data.kpi);
        if (data.progress) setMonthlyProgress(data.progress);
      }
    } catch (err) {
      console.warn("Backend targets fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">12. TARGETS & INCENTIVES</h2>
          <p className="text-xs text-slate-400">Track company sales quotas, active incentive structures, and monthly milestones progress</p>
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

      {/* KPI Cards — Clickable to open audit */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveKpiAudit("Target Revenue")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Target Revenue</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{kpi.targetRevenue}</div>
          <p className="text-[10px] text-slate-500 mt-1">Quarterly company milestone</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Achieved Revenue")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-emerald-300">
            <span>Achieved Revenue</span>
            <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{kpi.achievedRevenue}</div>
          <p className="text-[10px] text-slate-500 mt-1">Confirmed billings</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Incentives Earned")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Incentives Earned</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1">{kpi.incentivesEarned}</div>
          <p className="text-[10px] text-slate-500 mt-1">Commission pool accrued</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Team Value Limit")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-violet-300">
            <span>Team Value Limit</span>
            <span className="text-[10px] text-violet-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{kpi.teamLimit}</div>
          <p className="text-[10px] text-slate-500 mt-1">Performance bonus cap</p>
        </div>
      </div>

      {/* Milestones and Structure */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Monthly Target Progress</h3>
            <span className="text-[11px] text-slate-500 font-mono">Click milestone for details</span>
          </div>
          <div className="space-y-4 text-xs">
            {monthlyProgress.map((m, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedProgress(m)}
                className="space-y-1.5 p-2.5 rounded-lg hover:bg-slate-850/60 cursor-pointer transition border border-transparent hover:border-slate-800"
              >
                <div className="flex justify-between">
                  <span className="text-slate-350 font-bold hover:text-cyan-300 transition-colors">{m.title}</span>
                  <span className="font-bold text-white font-mono">{m.label}</span>
                </div>
                <div className="h-2 bg-[#0E1726] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      m.color === "emerald" ? "bg-emerald-500" :
                      m.color === "blue" ? "bg-blue-500" :
                      m.color === "amber" ? "bg-amber-500" : "bg-violet-500"
                    }`}
                    style={{ width: `${Math.min(100, m.percent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incentive Structure */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Tiered Sales Commission Scheme</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-[#0e1628] rounded-lg border border-slate-850 flex justify-between items-center">
              <div>
                <span className="font-bold text-emerald-400 block">Tier 1: Up to ₹5.0 Cr</span>
                <span className="text-slate-400 text-[10px]">Standard institutional tender commission</span>
              </div>
              <span className="font-mono font-bold text-white text-sm">0.50%</span>
            </div>
            <div className="p-3 bg-[#0e1628] rounded-lg border border-slate-850 flex justify-between items-center">
              <div>
                <span className="font-bold text-blue-400 block">Tier 2: ₹5.0 Cr - ₹15.0 Cr</span>
                <span className="text-slate-400 text-[10px]">Commercial & high-rise contracts</span>
              </div>
              <span className="font-mono font-bold text-white text-sm">0.85%</span>
            </div>
            <div className="p-3 bg-[#0e1628] rounded-lg border border-slate-850 flex justify-between items-center">
              <div>
                <span className="font-bold text-amber-400 block">Tier 3: Above ₹15.0 Cr</span>
                <span className="text-slate-400 text-[10px]">Mega turnkey infrastructure wins</span>
              </div>
              <span className="font-mono font-bold text-white text-sm">1.25%</span>
            </div>
          </div>
        </div>
      </div>

      {/* MILESTONE AUDIT MODAL */}
      {selectedProgress && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedProgress(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Target className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedProgress.title}</h3>
                  <span className="text-xs text-cyan-400 font-mono">{selectedProgress.label}</span>
                </div>
              </div>
              <button onClick={() => setSelectedProgress(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Current Attainment</span>
                <span className="text-emerald-400 font-mono font-bold text-sm">{selectedProgress.percent}%</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Quota Category</span>
                <span className="text-white font-medium">{selectedProgress.color.toUpperCase()} Target</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Milestone Audit Notes</span>
              <p className="text-slate-300">
                {selectedProgress.details || "On track to complete milestone ahead of quarterly board review."}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedProgress(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Audit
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
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h3 className="text-base font-bold text-white">{activeKpiAudit} Audit</h3>
              </div>
              <button onClick={() => setActiveKpiAudit(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center">
                <span className="text-slate-400">Target Revenue:</span>
                <span className="font-mono font-bold text-white">{kpi.targetRevenue}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center">
                <span className="text-slate-400">Achieved Revenue:</span>
                <span className="font-mono font-bold text-emerald-400">{kpi.achievedRevenue}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center">
                <span className="text-slate-400">Accrued Commission Pool:</span>
                <span className="font-mono font-bold text-blue-400">{kpi.incentivesEarned}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center">
                <span className="text-slate-400">Team Value Cap:</span>
                <span className="font-mono font-bold text-yellow-400">{kpi.teamLimit}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Calculate quarterly commission", "Team members near quota target", "Target simulation sandbox"]} />
    </div>
  );
}
