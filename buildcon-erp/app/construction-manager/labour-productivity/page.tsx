"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { Award, Zap, HelpCircle, X, Users, AlertTriangle, TrendingUp } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function LabourProductivity() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedBlock, setSelectedBlock] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/labour-productivity/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching labour productivity:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Labour Productivity Analytics...
      </div>
    );
  }

  const overallIndex = data?.overallProductivityIndex || "78% (Requires Attention)";
  const highestOutput = data?.highestCategoryOutput || "Concrete Works (92%)";
  const lowestOutput = data?.lowestCategoryOutput || "MEP Works (61%)";
  const trend = data?.productivityTrend || [
    { date: "1 May", rate: 72 },
    { date: "5 May", rate: 75 },
    { date: "10 May", rate: 79 },
    { date: "15 May", rate: 81 },
    { date: "20 May", rate: 76 },
    { date: "25 May", rate: 78 }
  ];
  const lowBlocks = data?.lowPerformingBlocks || [
    { project: "skyvilla gesthouse", activity: "General Works", rate: 83, status: "Good", lead: "Er. Rajesh V." },
    { project: "Skyline Residences", activity: "General Works", rate: 83, status: "Good", lead: "S. Arun" },
    { project: "Greenfield Apartments", activity: "General Works", rate: 83, status: "Good", lead: "P. Selvam" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">04. LABOUR PRODUCTIVITY</h2>
          <p className="text-xs text-slate-400">Track labor outputs, work rates across concrete/masonry/finishing, and identify delay bottlenecks.</p>
        </div>
        <div className="text-xs text-amber-400 font-mono bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 3 Top Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Overall Productivity Index */}
        <div
          onClick={() => setSelectedDossier({
            title: "Overall Productivity Index Audit",
            metric: overallIndex,
            subtitle: "Site Labour Efficiency Rating",
            detail: "Aggregated productivity across all active tradesmen. 78% score indicates minor bottlenecks in MEP piping and joinery finishing.",
            signatures: [
              { role: "Workforce Manager", name: "A. David", status: "Verified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Concrete Works", val: "92% (Optimal)" },
              { label: "Masonry & Bricklaying", val: "83% (Good)" },
              { label: "MEP Piping & Cabling", val: "61% (Lagging)" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:bg-yellow-500/20 transition">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Overall Productivity Index</div>
              <div className="text-xl font-bold text-white font-mono">{overallIndex}</div>
              <div className="text-[9px] text-amber-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 2: Highest Category Output */}
        <div
          onClick={() => setSelectedDossier({
            title: "Highest Trade Productivity: Concrete",
            metric: highestOutput,
            subtitle: "RMC Pouring & Placement Efficiency",
            detail: "Mechanized boom placers and vibrator gangs achieved 92% throughput on Skyvilla and Skyline slab castings.",
            signatures: [
              { role: "Lead Concreting Engineer", name: "Er. Rajesh V.", status: "Verified" },
              { role: "Batching Plant Tech", name: "K. Ramanathan", status: "RMC Supplied" }
            ],
            breakdown: [
              { label: "Skyvilla Level 4 Slab", val: "94% Output" },
              { label: "Skyline Podium Beam", val: "91% Output" },
              { label: "Greenfield Raft Pour", val: "91% Output" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:bg-emerald-500/20 transition">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Highest Category Output</div>
              <div className="text-xl font-bold text-emerald-400 font-mono">{highestOutput}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 3: Lowest Category Output */}
        <div
          onClick={() => setSelectedDossier({
            title: "Lowest Trade Productivity: MEP Works",
            metric: lowestOutput,
            subtitle: "Electrical & Plumbing Bottleneck",
            detail: "MEP output currently lags at 61% due to conduit delivery delays and design coordination hold-ups on IT Park Phase - 1.",
            signatures: [
              { role: "MEP Engineer Lead", name: "K. Murugesan", status: "Action Plan Ready" },
              { role: "Workforce Manager", name: "A. David", status: "Extra Electricians Requested" }
            ],
            breakdown: [
              { label: "IT Park Conduit Laying", val: "58% Output" },
              { label: "Phoenix Commercial HVAC", val: "62% Output" },
              { label: "Oceanic Cable Tray Pulling", val: "63% Output" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:bg-rose-500/20 transition">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Lowest Category Output</div>
              <div className="text-xl font-bold text-rose-400 font-mono">{lowestOutput}</div>
              <div className="text-[9px] text-rose-400">Click to Inspect →</div>
            </div>
          </div>
        </div>
      </div>

      {/* Labour Productivity Trend Chart */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Labour Productivity Trend (Monthly %)</h3>
          <span className="text-xs text-blue-400 font-mono">Benchmark: 80%</span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
              <Area type="monotone" dataKey="rate" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#prodGrad)" name="Productivity %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Low Performing Site Blocks */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Low Performing Site Blocks</h3>
            <span className="text-[10px] text-slate-400">Click any block to inspect tradesmen gang productivity and root causes</span>
          </div>
          <span className="text-xs text-amber-400 font-mono">Audit Log</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lowBlocks.map((blk: any, idx: number) => (
            <div
              key={idx}
              onClick={() => setSelectedBlock(blk)}
              className="p-4 rounded-xl bg-[#0e1628] border border-slate-850 hover:border-amber-500/50 cursor-pointer transition space-y-2"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-white text-xs">{blk.project}</div>
                  <div className="text-[10px] text-slate-400">Activity: {blk.activity}</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {blk.status}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-850 font-mono text-xs">
                <span className="text-slate-400">Rate: <strong className="text-white">{blk.rate}%</strong></span>
                <span className="text-amber-400 text-[10px]">Lead: {blk.lead}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-amber-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Trade Breakdown</span>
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
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Block Detail Modal */}
      {selectedBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedBlock(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedBlock.project}</h3>
                <span className="text-xs text-slate-400 font-mono">Activity: {selectedBlock.activity} • Lead: {selectedBlock.lead}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Output Rate: <strong className="text-white">{selectedBlock.rate}%</strong></div>
              <div>Status: <strong className="text-emerald-400">{selectedBlock.status}</strong></div>
              <div>Overtime Permitted: <strong className="text-amber-400">Yes (2 Hours)</strong></div>
              <div>Supervisor: <strong className="text-white">{selectedBlock.lead}</strong></div>
            </div>
            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedBlock(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Suggest incentive scheme for MEP gang", "Review overtime policy vs budget", "Compare Chennai vs Madurai labour rates"]} />
    </div>
  );
}
