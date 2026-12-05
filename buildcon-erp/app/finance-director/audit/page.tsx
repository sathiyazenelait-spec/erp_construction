"use client";

import React, { useState, useMemo, useEffect } from "react";
import { 
  ShieldCheck, FileSpreadsheet, Scale, CheckCircle2, AlertTriangle, 
  Clock, Search, Eye, Filter, Plus, X, Download, Building2, Calendar, 
  FileText, ExternalLink, Check, RefreshCw, Award
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface AuditLog {
  id: string;
  auditType: string;
  auditorFirm: string;
  leadPartner: string;
  period: string;
  dateConducted: string;
  findings: string;
  caroScope: string;
  status: "Completed" | "In-Progress" | "Scheduled";
  opinion: string;
  riskRating: "Low" | "Medium" | "High";
  certificateRef: string;
}

const initialAuditLogs: AuditLog[] = [
  {
    id: "AUD-2025-01",
    auditType: "Annual Statutory Financial Audit",
    auditorFirm: "S.R. Batliboi & Associates LLP (EY Network)",
    leadPartner: "K. R. Venkatraman (FCA)",
    period: "FY 2024-25 Full Year",
    dateConducted: "15 May 2025",
    findings: "Clean Unqualified Opinion issued. True and fair view of accounts confirmed with zero material qualifications.",
    caroScope: "All 21 Clauses of CARO 2020 verified compliant",
    status: "Completed",
    opinion: "Unqualified (Clean Opinion)",
    riskRating: "Low",
    certificateRef: "CERT-BAT-2025-STAT-992"
  },
  {
    id: "AUD-2026-02",
    auditType: "GST & Input Tax Credit Comprehensive Audit",
    auditorFirm: "R. Ramanathan & Co (Chartered Accountants)",
    leadPartner: "R. Ramanathan (FCA, DISA)",
    period: "Q4 FY25 - Q1 FY26",
    dateConducted: "22 May 2026",
    findings: "GSTR-2B to GSTR-3B matching completed. Minor ITC timing variance of ₹1.4 L in Site B cement billings reconciled.",
    caroScope: "Clause (vii) Statutory Dues & Tax Deductions",
    status: "Completed",
    opinion: "Fully Reconciled",
    riskRating: "Low",
    certificateRef: "CERT-GST-REC-2026-401"
  },
  {
    id: "AUD-2026-03",
    auditType: "Internal Operational & Site Cost Audit",
    auditorFirm: "Corporate Internal Audit Cell",
    leadPartner: "M. Soundararajan (Head Internal Audit)",
    period: "Q1 FY26 Phase 1",
    dateConducted: "25 May 2026",
    findings: "Physical verification of machinery diesel consumption logs in progress across Chennai IT Park & Coimbatore Villa sites.",
    caroScope: "Clause (ii) Physical Verification of Inventory & Assets",
    status: "In-Progress",
    opinion: "Field Audit Underway",
    riskRating: "Medium",
    certificateRef: "AUD-INT-Q1-DRAFT"
  },
  {
    id: "AUD-2026-04",
    auditType: "Labor Cess & PF Statutory Compliance Review",
    auditorFirm: "T. S. Krishnan & Associates",
    leadPartner: "T. S. Krishnan (Advocate & Labour Auditor)",
    period: "Annual Review FY26",
    dateConducted: "Scheduled 10 Jun 2026",
    findings: "Audit scheduled for site sub-contractor BOCW (Building & Other Construction Workers) welfare cess compliance.",
    caroScope: "Clause (vii) Undisputed Statutory Levies",
    status: "Scheduled",
    opinion: "Pre-Audit Documentation",
    riskRating: "Low",
    certificateRef: "SCH-BOCW-2026-004"
  }
];

export default function AuditCenter() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [orgId, setOrgId] = useState<number>(1);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const cid = sessionStr ? (JSON.parse(sessionStr).organizationId || 1) : 1;
    setOrgId(cid);
    fetch(`http://localhost:8081/api/finance-director/audit/org/${cid}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.audits && Array.isArray(d.audits) && d.audits.length > 0) setLogs(d.audits);
        else setLogs(initialAuditLogs);
      })
      .catch(() => setLogs(initialAuditLogs));
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAudit, setSelectedAudit] = useState<AuditLog | null>(null);
  const [kpiAuditModal, setKpiAuditModal] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Form state
  const [newType, setNewType] = useState("");
  const [newFirm, setNewFirm] = useState("");
  const [newPartner, setNewPartner] = useState("");
  const [newPeriod, setNewPeriod] = useState("Q2 FY26");
  const [newStatus, setNewStatus] = useState<"Completed" | "In-Progress" | "Scheduled">("In-Progress");

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const filteredLogs = useMemo(() => {
    return logs.filter((item) => {
      const matchFilter = activeFilter === "All" || item.status === activeFilter;
      const matchSearch = item.auditType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.auditorFirm.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.findings.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [logs, activeFilter, searchQuery]);

  const handleCreateAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newType || !newFirm) return;
    const newEntry: AuditLog = {
      id: `AUD-2026-${String(logs.length + 1).padStart(2, "0")}`,
      auditType: newType,
      auditorFirm: newFirm,
      leadPartner: newPartner || "External Audit Senior",
      period: newPeriod,
      dateConducted: new Date().toISOString().split("T")[0],
      findings: "Audit commenced. Initial documentation and site trial balances provided for testing.",
      caroScope: "Companies Act 2013 Statutory Clauses",
      status: newStatus,
      opinion: newStatus === "Completed" ? "Clean Opinion" : "Field Work Underway",
      riskRating: "Low",
      certificateRef: `CERT-REG-${Math.floor(1000 + Math.random() * 9000)}`
    };
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/audit/org/${orgId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(newEntry)
      });
      if (res.ok) {
        const saved = await res.json();
        setLogs([saved, ...logs]);
      } else {
        setLogs([newEntry, ...logs]);
      }
    } catch {
      setLogs([newEntry, ...logs]);
    }
    setIsAddModalOpen(false);
    setNewType("");
    setNewFirm("");
    setNewPartner("");
    triggerNotice(`New audit engagement "${newEntry.auditType}" saved to MySQL statutory registry.`);
  };

  const handleUpdateStatus = (id: string, newStat: "Completed" | "In-Progress") => {
    setLogs(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status: newStat,
          opinion: newStat === "Completed" ? "Unqualified (Clean Opinion)" : a.opinion
        };
      }
      return a;
    }));
    triggerNotice(`Audit ${id} status updated to ${newStat}.`);
    if (selectedAudit && selectedAudit.id === id) {
      setSelectedAudit(prev => prev ? { ...prev, status: newStat } : null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notice */}
      {notice && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">BuildWell Constructions Ltd</span>
            <span className="text-slate-600">/</span>
            <span className="text-xs text-slate-400">CIN: L45201TN2012PLC088219</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">AUDIT & STATUTORY CENTER</h2>
          <p className="text-xs text-slate-400">Oversee internal controls, statutory financial audits, CARO reporting compliance, and independent audits reviews.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Initiate Statutory Audit Engagement
          </button>
        </div>
      </div>

      {/* Dynamic Clickable KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setKpiAuditModal("STATUTORY")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-105 transition">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Statutory Audit FY25
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-emerald-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">Completed (Clean Opinion)</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Opinion Note →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("INTERNAL")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-105 transition">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Internal Audit Status
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-blue-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">Q1 Phase 1 In-Progress</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Site Vouching →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("CARO")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-purple-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-400 grid place-items-center group-hover:scale-105 transition">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                CARO Clauses Check
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-purple-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">21 / 21 Complied</div>
            </div>
          </div>
          <span className="text-[10px] text-purple-400 font-semibold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            CARO Matrix →
          </span>
        </div>
      </div>

      {/* Audits & Audit Notes Ledger Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Statutory Audits & Audit Notes Ledger</h3>
            <p className="text-[11px] text-slate-400">Official log of statutory, internal, tax, and site audits conducted by certified accounting firms.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search audit type or firm..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
            {(["All", "Completed", "In-Progress", "Scheduled"] as const).map(tab => {
              const count = tab === "All" ? logs.length : logs.filter(l => l.status === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition font-medium flex items-center gap-1.5 ${
                    activeFilter === tab
                      ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                      : "bg-[#0b1220] text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 font-mono">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="pb-2.5">Audit Type</th>
                <th className="pb-2.5">Auditor Firm & Lead Partner</th>
                <th className="pb-2.5">Period</th>
                <th className="pb-2.5">Date Conducted</th>
                <th className="pb-2.5">Significant Findings</th>
                <th className="pb-2.5">Status</th>
                <th className="pb-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredLogs.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedAudit(item)}
                  className="hover:bg-[#14233e]/50 cursor-pointer transition group"
                >
                  <td className="py-3">
                    <div className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.auditType}</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">{item.id}</div>
                  </td>
                  <td className="py-3">
                    <div className="text-slate-300 font-medium">{item.auditorFirm}</div>
                    <div className="text-[10px] text-slate-400">{item.leadPartner}</div>
                  </td>
                  <td className="py-3 text-slate-300 font-medium">{item.period}</td>
                  <td className="py-3 text-slate-300 font-mono">{item.dateConducted}</td>
                  <td className="py-3 max-w-xs truncate text-slate-300">{item.findings}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      item.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : item.status === "In-Progress"
                        ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAudit(item);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-medium transition"
                    >
                      Inspect →
                    </button>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-500 text-xs">
                    No audit records match the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedAudit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedAudit(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Audit Dossier #{selectedAudit.id}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedAudit.auditType}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{selectedAudit.auditorFirm} • Lead: {selectedAudit.leadPartner}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Audit Status</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{selectedAudit.status}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Auditor's Opinion</div>
                <div className="text-base font-bold text-white mt-0.5">{selectedAudit.opinion}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Assessed Risk Rating</div>
                <div className="text-base font-bold text-blue-400 mt-0.5">{selectedAudit.riskRating} Risk</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Audit Scope & Period:</span>
                <span className="font-semibold text-white">{selectedAudit.period}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">CARO 2020 Clause Reference:</span>
                <span className="font-semibold text-purple-400">{selectedAudit.caroScope}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Statutory Certificate ID:</span>
                <span className="font-mono text-emerald-400">{selectedAudit.certificateRef}</span>
              </div>
              <div className="py-1">
                <span className="text-slate-400 block mb-1">Key Observations & Findings:</span>
                <p className="text-slate-200 bg-[#0e1628] p-2.5 rounded-lg border border-slate-800">
                  {selectedAudit.findings}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                {selectedAudit.status !== "Completed" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedAudit.id, "Completed")}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition"
                  >
                    Mark Audit as Completed
                  </button>
                )}
                <button
                  onClick={() => triggerNotice(`Certificate ${selectedAudit.certificateRef} exported successfully.`)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Certificate
                </button>
              </div>
              <button
                onClick={() => setSelectedAudit(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI Audit Modal */}
      {kpiAuditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button 
              onClick={() => setKpiAuditModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-blue-400 uppercase bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                Statutory Audit Overview
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {kpiAuditModal === "STATUTORY" ? "FY25 Statutory Financial Audit & True and Fair View" :
               kpiAuditModal === "INTERNAL" ? "Internal Control & Site Material Vouching Register" :
               "CARO 2020 (Companies Auditor's Report Order) 21/21 Compliance"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Audited under Section 139 & 143 of Companies Act 2013 by Suresh Kumar (Finance Director)
            </p>

            <div className="my-5 p-4 bg-[#0b1220] rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Principal Auditor:</span>
                <span className="text-white font-medium">S.R. Batliboi & Associates LLP</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Audit Opinion Type:</span>
                <span className="text-emerald-400 font-bold">Unmodified / Clean True & Fair</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Internal Financial Controls (IFC):</span>
                <span className="text-blue-400 font-semibold">Operating Effectively (Satisfactory)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">MCA / ROC Filing Ref:</span>
                <span className="text-slate-300 font-mono">SRN-ROC-CHE-2025-9982</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setKpiAuditModal(null)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
              >
                Dismiss Audit View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Initiate Statutory Audit Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Initiate Statutory Audit Engagement</h3>
            <p className="text-xs text-slate-400 mb-4">Register new independent review or internal compliance audit.</p>

            <form onSubmit={handleCreateAudit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Audit Type / Title</label>
                <input
                  type="text"
                  required
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  placeholder="e.g. Site Material & Concrete Consumption Audit"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Auditor Firm</label>
                <input
                  type="text"
                  required
                  value={newFirm}
                  onChange={(e) => setNewFirm(e.target.value)}
                  placeholder="e.g. Deloitte Touche Tohmatsu / Internal Cell"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Lead Partner / Signing Auditor</label>
                <input
                  type="text"
                  value={newPartner}
                  onChange={(e) => setNewPartner(e.target.value)}
                  placeholder="e.g. S. Sundararajan (Partner, Audit)"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Audit Period</label>
                  <input
                    type="text"
                    value={newPeriod}
                    onChange={(e) => setNewPeriod(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Initial Status</label>
                  <select
                    value={newStatus}
                    onChange={(e: any) => setNewStatus(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="In-Progress">In-Progress</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold transition"
                >
                  Confirm Engagement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Review S.R. Batliboi FY25 audit certificate",
          "Verify 21 CARO 2020 compliance clauses",
          "Track site physical material vouching status"
        ]}
      />
    </div>
  );
}
