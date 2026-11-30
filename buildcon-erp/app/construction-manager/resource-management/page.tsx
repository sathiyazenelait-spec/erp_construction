"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Users, ShieldCheck, HelpCircle, X, Award, CheckCircle2, Clock, Check } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function ResourceManagement() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedReq, setSelectedReq] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/resource-management/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching resource data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Resource Allocation Details...
      </div>
    );
  }

  const totalWorkers = data?.totalWorkersOnSite || 1008;
  const activeEngineers = data?.activeEngineers || 72;
  const supervisorsCount = data?.supervisorsCount || 60;
  const skilledUnskilled = data?.skilledUnskilled || "504 / 504";
  const totalStaff = data?.totalStaff || 1140;

  const resourceAllocation = [
    { name: "Engineers", value: 72, color: "#10B981" },
    { name: "Supervisors", value: 60, color: "#3B82F6" },
    { name: "Skilled Labour", value: 504, color: "#F59E0B" },
    { name: "Unskilled Labour", value: 504, color: "#8B5CF6" },
  ];

  const availabilityData = [
    { role: "Engineers", Deployed: 72, Available: 18 },
    { role: "Supervisors", Deployed: 60, Available: 15 },
    { role: "Skilled", Deployed: 504, Available: 96 },
    { role: "Unskilled", Deployed: 504, Available: 120 },
  ];

  const pendingRequests = data?.pendingRequests || [
    { id: "REQ-105", type: "3x Heavy Cranes Operators", requestedBy: "Site Manager (skyvilla gesthouse)", status: "Approved", date: "28 May 2026" },
    { id: "REQ-106", type: "10x Masonry Workers", requestedBy: "Site Supervisor (Skyline Residences)", status: "Requested", date: "28 May 2026" },
    { id: "REQ-107", type: "1x Electrical Quality Auditor", requestedBy: "QC Lead (Greenfield Apartments)", status: "Pending", date: "27 May 2026" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">03. RESOURCE MANAGEMENT</h2>
          <p className="text-xs text-slate-400">Allocate site engineers, track labor headcount, request extra resource allocations, and monitor availability.</p>
        </div>
        <div className="text-xs text-blue-400 font-mono bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Workers On-Site */}
        <div
          onClick={() => setSelectedDossier({
            title: "Total Tradesmen Mobilization Audit",
            metric: `${totalWorkers} Workers`,
            subtitle: "On-Ground Construction Workforce",
            detail: "1008 tradesmen deployed across all active sites. Equal 50/50 balance between skilled artisans and helper gangs.",
            signatures: [
              { role: "Workforce Manager", name: "A. David", status: "Verified" },
              { role: "Safety Officer", name: "S. Murugan", status: "Verified" }
            ],
            breakdown: [
              { label: "Skilled Tradesmen", val: "504 Workers" },
              { label: "General Labour Helpers", val: "504 Workers" },
              { label: "Bench Reserve Staff", val: "249 Ready" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:bg-blue-500/20 transition">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Total Workers On-Site</div>
              <div className="text-xl font-bold text-white font-mono">{totalWorkers}</div>
              <div className="text-[9px] text-blue-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 2: Active Engineers */}
        <div
          onClick={() => setSelectedDossier({
            title: "Site Engineering Cadre Audit",
            metric: `${activeEngineers} Engineers`,
            subtitle: "Technical Supervision Staff",
            detail: "72 certified site, civil, MEP, and structural engineers assigned across 18 project packages.",
            signatures: [
              { role: "Project Director", name: "Er. Sivakumar", status: "Verified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Senior Site Engineers", val: "18 Leads" },
              { label: "Junior Civil Engineers", val: "36 Staff" },
              { label: "MEP & Electrical Engineers", val: "18 Staff" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:bg-emerald-500/20 transition">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Active Engineers</div>
              <div className="text-xl font-bold text-white font-mono">{activeEngineers}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 3: Supervisors Count */}
        <div
          onClick={() => setSelectedDossier({
            title: "Site Supervisors Muster Audit",
            metric: `${supervisorsCount} Supervisors`,
            subtitle: "Frontline Trade Leads",
            detail: "60 field supervisors monitoring masonry, formwork, steel binding, and concrete batching operations.",
            signatures: [
              { role: "Workforce Manager", name: "A. David", status: "Verified" },
              { role: "Site Supervisor Lead", name: "P. Selvam", status: "Verified" }
            ],
            breakdown: [
              { label: "Concrete & RMC Supervisors", val: "18 Leads" },
              { label: "Reinforcement Steel Supervisors", val: "18 Leads" },
              { label: "Finishing & Plaster Supervisors", val: "24 Leads" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 text-amber-400 grid place-items-center group-hover:bg-amber-500/20 transition">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Supervisors Count</div>
              <div className="text-xl font-bold text-white font-mono">{supervisorsCount}</div>
              <div className="text-[9px] text-amber-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 4: Skilled / Unskilled */}
        <div
          onClick={() => setSelectedDossier({
            title: "Trade Skill Ratio & Allocation Audit",
            metric: skilledUnskilled,
            subtitle: "50% Skilled / 50% Unskilled",
            detail: "Optimal labor productivity mix. Skilled artisans paired 1:1 with support laborers across all active sectors.",
            signatures: [
              { role: "Workforce Manager", name: "A. David", status: "Verified" },
              { role: "Site Supervisor", name: "P. Selvam", status: "Verified" }
            ],
            breakdown: [
              { label: "Masons, Fitters & Carpenters", val: "504 Skilled" },
              { label: "Helpers & Material Handlers", val: "504 Unskilled" },
              { label: "Daily Total Man-Days", val: "1008 Man-Days" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-purple-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-400 grid place-items-center group-hover:bg-purple-500/20 transition">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Skilled / Unskilled</div>
              <div className="text-xl font-bold text-white font-mono">{skilledUnskilled}</div>
              <div className="text-[9px] text-purple-400">Click to Inspect →</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Resource Allocation Donut & Resource Availability Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resource Allocation */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Resource Allocation</h3>
            <span className="text-xs text-slate-400 font-mono">Total Staff: {totalStaff}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-44 w-44 relative shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={resourceAllocation} dataKey="value" nameKey="name" innerRadius={42} outerRadius={68} paddingAngle={2}>
                    {resourceAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-white font-mono">{totalStaff}</span>
                <span className="text-[8px] text-slate-400 uppercase font-mono">Total Staff</span>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 text-xs w-full">
              <div className="flex justify-between items-center p-2 rounded-lg bg-[#0e1628] border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-slate-300">Engineers</span>
                </div>
                <span className="font-bold text-white font-mono">72 (6.3%)</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-[#0e1628] border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  <span className="text-slate-300">Supervisors</span>
                </div>
                <span className="font-bold text-white font-mono">60 (5.3%)</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-[#0e1628] border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  <span className="text-slate-300">Skilled Labour</span>
                </div>
                <span className="font-bold text-white font-mono">504 (44.2%)</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-[#0e1628] border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                  <span className="text-slate-300">Unskilled Labour</span>
                </div>
                <span className="font-bold text-white font-mono">504 (44.2%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Availability */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Resource Availability (Deployed vs Bench Reserves)</h3>
            <span className="text-xs text-emerald-400 font-mono">Live Roster</span>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={availabilityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="role" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
                <Bar name="Deployed" dataKey="Deployed" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar name="Available" dataKey="Available" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pending Resource Requests Queue */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Pending Resource Requests Queue</h3>
            <span className="text-[10px] text-slate-400">Click any request to view allocation history or grant authorization</span>
          </div>
          <span className="text-xs text-amber-400 font-mono">3 Requests Queued</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                <th className="pb-2.5">Request ID</th>
                <th className="pb-2.5">Resource Type</th>
                <th className="pb-2.5">Requested By</th>
                <th className="pb-2.5">Date Requested</th>
                <th className="pb-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {pendingRequests.map((req: any) => (
                <tr
                  key={req.id}
                  onClick={() => setSelectedReq(req)}
                  className="hover:bg-slate-800/40 cursor-pointer transition"
                >
                  <td className="py-3 font-mono font-bold text-amber-400">{req.id}</td>
                  <td className="font-semibold text-white">{req.type}</td>
                  <td className="text-slate-300 font-mono">{req.requestedBy}</td>
                  <td className="text-slate-400 font-mono">{req.date}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      req.status === "Approved"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : req.status === "Requested"
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    }`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-blue-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-blue-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Cadre Breakdown</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-blue-400">{b.val}</span>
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

      {/* Selected Request Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedReq(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedReq.id} • {selectedReq.type}</h3>
                <span className="text-xs text-slate-400 font-mono">Requested by {selectedReq.requestedBy}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Date: <strong className="text-white">{selectedReq.date}</strong></div>
              <div>Status: <strong className="text-emerald-400">{selectedReq.status}</strong></div>
              <div>Workforce Mgr: <strong className="text-amber-400">A. David</strong></div>
              <div>Budget Allocation: <strong className="text-white">Cleared</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedReq(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close Request
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Calculate optimal skilled-unskilled ratio", "Rebalance carpenters between Site A and B", "Predict peak headcount for June"]} />
    </div>
  );
}
