"use client";
import React, { useState, useEffect } from "react";
import { ShieldCheck, Users, HelpCircle, AlertTriangle, X, CheckCircle2, Award } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function SafetyCenter() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedAudit, setSelectedAudit] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/safety-center/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching safety center:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading HSE Safety Audits & Compliance Records...
      </div>
    );
  }

  const safetyScore = data?.safetyScore || "96% (Excellent)";
  const ppeRate = data?.ppeComplianceRate || "97%";
  const toolboxCompleted = data?.toolboxTalksCompleted || "100%";
  const majorIncidents = data?.majorIncidents || "0 Incidents";

  const audits = data?.safetyAudits || [
    { date: "28 May 2025", site: "Skyline Residences", topic: "Working at Heights safety guidance", ppe: "98%", nearMiss: 0, health: "Excellent", officer: "S. Murugan" },
    { date: "28 May 2025", site: "Greenfield Apartments", topic: "Electrical safety earthing checks", ppe: "97%", nearMiss: 1, health: "Excellent", officer: "S. Murugan" },
    { date: "27 May 2025", site: "Phoenix Commercial", topic: "Heavy crane rigging protocols", ppe: "92%", nearMiss: 3, health: "Warning Alert", officer: "P. Vignesh" },
    { date: "26 May 2025", site: "Lakeview Villas", topic: "General site housekeeping hazards", ppe: "99%", nearMiss: 0, health: "Excellent", officer: "S. Murugan" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">09. SAFETY CENTER</h2>
          <p className="text-xs text-slate-400">Manage site toolbox safety talks, PPE audits, fire safety drills compliance, and incident reports.</p>
        </div>
        <div className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Card 1: Safety Score */}
        <div
          onClick={() => setSelectedDossier({
            title: "Corporate HSE Safety Score Audit",
            metric: safetyScore,
            subtitle: "Corporate Safety Rating (BuildWell Index)",
            detail: "Computed across daily toolboxes, PPE gear inspections, perimeter barricading, and zero lost-time accidents.",
            signatures: [
              { role: "Safety In-Charge", name: "S. Murugan", status: "Verified" },
              { role: "Safety Inspector", name: "P. Vignesh", status: "Verified" }
            ],
            breakdown: [
              { label: "Daily Toolbox Safety Compliance", val: "100%" },
              { label: "PPE Inspection Passing Grade", val: "97%" },
              { label: "First Aid & Fire Drills", val: "100% Ready" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Safety Score</div>
          <div className="text-xl font-bold text-emerald-400 font-mono mt-1">{safetyScore}</div>
          <div className="text-[9px] text-emerald-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 2: PPE Compliance Rate */}
        <div
          onClick={() => setSelectedDossier({
            title: "PPE Gear Compliance Audit",
            metric: ppeRate,
            subtitle: "Hard Hats, Vests, Harnesses & Boots",
            detail: "Mandatory personal protective equipment compliance logged at 97% during daily morning gate checks.",
            signatures: [
              { role: "Safety In-Charge", name: "S. Murugan", status: "Certified" },
              { role: "Workforce Manager", name: "A. David", status: "Enforced" }
            ],
            breakdown: [
              { label: "Working at Heights Harness Cleared", val: "98% Passed" },
              { label: "Steel Toe Boots Compliance", val: "99% Passed" },
              { label: "Eye & Ear Safety Gear", val: "94% Passed" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">PPE Compliance Rate</div>
          <div className="text-xl font-bold text-white font-mono mt-1">{ppeRate}</div>
          <div className="text-[9px] text-blue-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 3: Toolbox Talks Completed */}
        <div
          onClick={() => setSelectedDossier({
            title: "Morning Shift Toolbox Talks Audit",
            metric: toolboxCompleted,
            subtitle: "100% Shift Briefings Conducted",
            detail: "All 18 site shifts conducted mandatory 15-minute hazard prevention toolbox briefings before work commencements.",
            signatures: [
              { role: "Safety Officer", name: "S. Murugan", status: "100% Attended" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Working at Heights Briefings", val: "8 Sites" },
              { label: "Deep Excavation & Shoring", val: "5 Sites" },
              { label: "Crane Rigging & Signalman", val: "5 Sites" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Toolbox Talks Completed</div>
          <div className="text-xl font-bold text-white font-mono mt-1">{toolboxCompleted}</div>
          <div className="text-[9px] text-emerald-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 4: Major Incidents */}
        <div
          onClick={() => setSelectedDossier({
            title: "Major HSE Incidents & Lost Time Injuries",
            metric: majorIncidents,
            subtitle: "Zero Serious Incidents Reported",
            detail: "Zero lost-time injuries (LTI) recorded across all 18 project parcels during the current calendar month.",
            signatures: [
              { role: "Safety Officer", name: "S. Murugan", status: "Zero Incident Certified" },
              { role: "Project Director", name: "Er. Sivakumar", status: "Verified" }
            ],
            breakdown: [
              { label: "Lost Time Injuries (LTI)", val: "0" },
              { label: "Near-Miss Hazard Reports", val: "4 (Resolved)" },
              { label: "Cumulative Safe Hours", val: "1,240,000 Hours" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Major Incidents</div>
          <div className="text-xl font-bold text-emerald-400 font-mono mt-1">{majorIncidents}</div>
          <div className="text-[9px] text-emerald-400 mt-1">Click to Inspect →</div>
        </div>
      </div>

      {/* Site Safety Audits & Incident Register Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Site Safety Audits & Incident Register</h3>
            <span className="text-[10px] text-slate-400">Click any row to review inspection checklist, photo attachments, and safety officer signoff</span>
          </div>
          <span className="text-xs text-emerald-400 font-mono">Safety Officer: S. Murugan</span>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                <th className="pb-2.5">Audit Date</th>
                <th className="pb-2.5">Active Site</th>
                <th className="pb-2.5">Toolbox Topic</th>
                <th className="pb-2.5">PPE Compliance</th>
                <th className="pb-2.5">Near Misses Reported</th>
                <th className="pb-2.5">Safety Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {audits.map((a: any, idx: number) => {
                const isWarning = a.health.includes("Warning");
                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedAudit(a)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 text-slate-400 font-mono">{a.date}</td>
                    <td className="font-semibold text-white">{a.site}</td>
                    <td className="text-slate-300">{a.topic}</td>
                    <td className="text-emerald-400 font-mono font-bold">{a.ppe}</td>
                    <td className="text-amber-400 font-mono font-bold">{a.nearMiss}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        isWarning
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {a.health}
                      </span>
                    </td>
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
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-emerald-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Compliance Index</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-emerald-400">{b.val}</span>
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
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audit Detail Modal */}
      {selectedAudit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedAudit(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedAudit.site} • Safety Audit</h3>
                <span className="text-xs text-slate-400 font-mono">Audited on {selectedAudit.date}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Topic: <strong className="text-white">{selectedAudit.topic}</strong></div>
              <div>PPE Compliance: <strong className="text-emerald-400 text-base">{selectedAudit.ppe}</strong></div>
              <div>Near Misses: <strong className="text-amber-400">{selectedAudit.nearMiss} Reported</strong></div>
              <div>Safety Officer: <strong className="text-white">{selectedAudit.officer}</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedAudit(null)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs">
                Close Audit Detail
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Check scaffolding harness inspection logs", "Schedule electrical fire safety drill", "Export monthly HSE compliance report"]} />
    </div>
  );
}
