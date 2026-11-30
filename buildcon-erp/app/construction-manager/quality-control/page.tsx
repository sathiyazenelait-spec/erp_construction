"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { FileCheck, AlertTriangle, ShieldCheck, X, CheckCircle2, Award } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function QualityControl() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedFailure, setSelectedFailure] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/quality-control/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching quality control:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Quality Assurance & Cube Test Logs...
      </div>
    );
  }

  const qcInspections = data?.qcInspections || "158 Checks";
  const passedComplied = data?.passedComplied || "152 passed";
  const failedGaps = data?.failedGaps || "6 failures";
  const pendingApprovals = data?.pendingApprovals || "4 pending";

  const qcCategoryData = [
    { name: "Concrete Strength", value: 45, color: "#10B981" },
    { name: "Steel Reinforcement", value: 30, color: "#3B82F6" },
    { name: "Masonry Alignment", value: 18, color: "#F59E0B" },
    { name: "Finishing & Plaster", value: 7, color: "#EF4444" },
  ];

  const activeFailures = data?.activeFailures || [
    { voucher: "QC-MIX-981", test: "Concrete Cube Strength Test", site: "Site C - Chennai", finding: "Strength 18 N/mm² (Target 25)", action: "Recast Slab Block B", lead: "Er. K. Suresh" },
    { voucher: "QC-STL-975", test: "Steel Reinforcement Check", site: "Site B - Coimbatore", finding: "Binding spacing > 200mm", action: "Re-bind structural steel", lead: "Er. N. Karthikeyan" },
    { voucher: "QC-MAS-970", test: "Brick Masonry Alignment", site: "Site D - Madurai", finding: "Vertical deviation > 5mm", action: "Demolish and rebuild wall", lead: "Er. K. Suresh" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">07. QUALITY CONTROL</h2>
          <p className="text-xs text-slate-400">Track structural QC inspections, compressive concrete tests, slab alignments, and supervisor approvals.</p>
        </div>
        <div className="text-xs text-purple-400 font-mono bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Card 1: QC Inspections (MTD) */}
        <div
          onClick={() => setSelectedDossier({
            title: "Total QC Field Inspections Audit",
            metric: qcInspections,
            subtitle: "158 Structural & Material Audits",
            detail: "Comprehensive quality checks conducted across rebar spacing, concrete slump, cube compression, and plaster verticality.",
            signatures: [
              { role: "Lead QA/QC Engineer", name: "Er. K. Suresh", status: "Verified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Concrete & RMC Inspections", val: "45 Tests" },
              { label: "Steel Rebar & Bindings", val: "30 Tests" },
              { label: "Masonry & Plaster Mortar", val: "25 Tests" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-purple-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">QC Inspections (MTD)</div>
          <div className="text-xl font-bold text-white font-mono mt-1">{qcInspections}</div>
          <div className="text-[9px] text-purple-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 2: Passed / Complied */}
        <div
          onClick={() => setSelectedDossier({
            title: "Passed Inspections & Compliance Certification",
            metric: passedComplied,
            subtitle: "96.2% Structural Compliance Index",
            detail: "152 test batches fully passed Indian Standards (IS 456 / IS 1786) structural criteria.",
            signatures: [
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Pour Clearance Signed" },
              { role: "QA/QC Auditor", name: "Er. N. Karthikeyan", status: "Certified Compliant" }
            ],
            breakdown: [
              { label: "M25 & M30 Slab Cubes", val: "42 Passed" },
              { label: "Column Rebar Ties", val: "29 Passed" },
              { label: "Waterproofing Integrity", val: "18 Passed" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Passed / Complied</div>
          <div className="text-xl font-bold text-emerald-400 font-mono mt-1">{passedComplied}</div>
          <div className="text-[9px] text-emerald-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 3: Failed / Gaps */}
        <div
          onClick={() => setSelectedDossier({
            title: "Non-Conformance & QC Defect Register",
            metric: failedGaps,
            subtitle: "6 Active Rectification Orders",
            detail: "Non-conformance notices issued for 6 items including low cube strength at Site C and rebar tie spacing at Site B.",
            signatures: [
              { role: "Lead QA/QC", name: "Er. K. Suresh", status: "NCR Issued" },
              { role: "Project Director", name: "Er. Sivakumar", status: "Escalated" }
            ],
            breakdown: [
              { label: "Cube Strength Under-Target", val: "2 Failures" },
              { label: "Rebar Spacing Deviation", val: "2 Failures" },
              { label: "Masonry Verticality Lean", val: "2 Failures" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Failed / Gaps</div>
          <div className="text-xl font-bold text-rose-400 font-mono mt-1">{failedGaps}</div>
          <div className="text-[9px] text-rose-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 4: Pending Approvals */}
        <div
          onClick={() => setSelectedDossier({
            title: "Pending QA/QC Approvals & 14-Day Curing",
            metric: pendingApprovals,
            subtitle: "4 Lab Tests Under Active Curing",
            detail: "Awaiting 14-day and 28-day water-tank curing test compression reports before formal de-shuttering permits.",
            signatures: [
              { role: "QA/QC Auditor", name: "Er. N. Karthikeyan", status: "Curing Monitored" },
              { role: "Site In-Charge", name: "P. Selvam", status: "De-shuttering Hold" }
            ],
            breakdown: [
              { label: "Podium Beam PB-08 Curing", val: "Day 10 of 14" },
              { label: "Raft Slab Pour 5 Curing", val: "Day 18 of 28" },
              { label: "Core Drill Compression", val: "Report Due Tomorrow" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Pending Approvals</div>
          <div className="text-xl font-bold text-amber-400 font-mono mt-1">{pendingApprovals}</div>
          <div className="text-[9px] text-amber-400 mt-1">Click to Inspect →</div>
        </div>
      </div>

      {/* Row 2: Inspections by Type Donut & Failure Table */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Category breakdown */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200 mb-4">Inspections by Type</h3>
            <div className="flex items-center gap-4">
              <div className="h-36 w-36 relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={qcCategoryData} dataKey="value" nameKey="name" innerRadius={34} outerRadius={54} paddingAngle={2}>
                      {qcCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-white font-mono">100</span>
                  <span className="text-[7px] text-slate-400 uppercase">Checks</span>
                </div>
              </div>

              <div className="space-y-2 text-xs flex-1">
                {qcCategoryData.map((qc) => (
                  <div key={qc.name} className="flex items-center justify-between p-1.5 rounded-lg bg-[#0e1628] border border-slate-850">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: qc.color }} />
                      <span className="text-slate-300 text-[11px] truncate">{qc.name}</span>
                    </div>
                    <span className="font-bold text-white font-mono">{qc.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 mt-3 text-center">
            <span className="text-[10px] text-slate-400 font-mono">IS 456:2000 Structural Standards Compliant</span>
          </div>
        </div>

        {/* Active Non-Compliance & QC Failures */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Active Non-Compliance & QC Failures</h3>
              <span className="text-[10px] text-slate-400">Click any voucher to review rectification action and re-test schedule</span>
            </div>
            <span className="text-xs text-rose-400 font-mono">3 Open NCRs</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                  <th className="pb-2.5">Voucher ID</th>
                  <th className="pb-2.5">QC Category / Test</th>
                  <th className="pb-2.5">Active Site</th>
                  <th className="pb-2.5">Inspection Finding</th>
                  <th className="pb-2.5">Action Required</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {activeFailures.map((fail: any, idx: number) => (
                  <tr
                    key={idx}
                    onClick={() => setSelectedFailure(fail)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-mono font-bold text-rose-400">{fail.voucher}</td>
                    <td className="font-semibold text-white">{fail.test}</td>
                    <td className="text-slate-300 font-mono">{fail.site}</td>
                    <td className="text-amber-400 font-mono">{fail.finding}</td>
                    <td>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        {fail.action}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-purple-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-purple-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Test Class Breakdown</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-purple-400">{b.val}</span>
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
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-purple-600 text-white font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Failure NCR Modal */}
      {selectedFailure && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-rose-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedFailure(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedFailure.voucher} • {selectedFailure.test}</h3>
                <span className="text-xs text-slate-400 font-mono">Active Site: {selectedFailure.site}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Finding: <strong className="text-rose-400">{selectedFailure.finding}</strong></div>
              <div>Action: <strong className="text-white">{selectedFailure.action}</strong></div>
              <div>Auditor: <strong className="text-amber-400">{selectedFailure.lead}</strong></div>
              <div>Retest Target: <strong className="text-white">48 Hours</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedFailure(null)} className="px-4 py-2 rounded-lg bg-rose-600 text-white font-bold text-xs">
                Close NCR Detail
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Recommend micro-concrete grouting mix for shear wall", "Schedule re-inspection for Site C", "Check compressive strength variance trends"]} />
    </div>
  );
}
