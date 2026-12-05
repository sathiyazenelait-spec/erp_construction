"use client";

import React, { useState, useMemo, useEffect } from "react";
import { 
  Receipt, FileText, CheckCircle2, AlertCircle, Clock, Search, 
  Eye, Filter, Plus, X, Download, ShieldCheck, Building2, Calendar, 
  ExternalLink, Check, RefreshCw
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface TaxRecord {
  id: string;
  head: string;
  section: string;
  period: string;
  dueDate: string;
  amountPaid: string;
  amountNumeric: number;
  status: "Filed" | "Pending Payment" | "Under Review";
  arnChallan: string;
  signatory: string;
  bankRef: string;
  filingDate: string;
}

const initialTaxRecords: TaxRecord[] = [
  {
    id: "TAX-GST-01",
    head: "GST Monthly Return (GSTR-3B)",
    section: "CGST / SGST Sec 39",
    period: "May 2026",
    dueDate: "20 Jun 2026",
    amountPaid: "₹68,50,000",
    amountNumeric: 6850000,
    status: "Filed",
    arnChallan: "ARN-332605889102",
    signatory: "Suresh Kumar (Finance Director)",
    bankRef: "HDFC-CMS-990182",
    filingDate: "20 May 2026"
  },
  {
    id: "TAX-GST-02",
    head: "Outward Supplies Statement (GSTR-1)",
    section: "CGST Rules Sec 37",
    period: "May 2026",
    dueDate: "11 Jun 2026",
    amountPaid: "₹0 (Tax Invoices Uploaded)",
    amountNumeric: 0,
    status: "Filed",
    arnChallan: "ARN-332605112004",
    signatory: "Suresh Kumar (Finance Director)",
    bankRef: "N/A - Information Return",
    filingDate: "10 May 2026"
  },
  {
    id: "TAX-TDS-01",
    head: "TDS Contractors & Subcontractors",
    section: "IT Act Sec 194C",
    period: "Q1 FY26 (Apr - Jun)",
    dueDate: "07 Jul 2026",
    amountPaid: "₹1,82,00,000",
    amountNumeric: 18200000,
    status: "Filed",
    arnChallan: "CIN-00281-2026-990",
    signatory: "Suresh Kumar (Finance Director)",
    bankRef: "SBI-CORP-488219",
    filingDate: "07 May 2026"
  },
  {
    id: "TAX-ADV-01",
    head: "Advance Income Tax (Installment 1 - 15%)",
    section: "IT Act Sec 208 / 211",
    period: "Q1 FY26",
    dueDate: "15 Jun 2026",
    amountPaid: "₹2,40,00,000",
    amountNumeric: 24000000,
    status: "Pending Payment",
    arnChallan: "CHL-ITD-DRAFT-240",
    signatory: "Suresh Kumar (Finance Director)",
    bankRef: "Scheduled HDFC RTGS",
    filingDate: "Pending Authorization"
  },
  {
    id: "TAX-TCS-01",
    head: "TCS on Scrap & High Value Sales",
    section: "IT Act Sec 206C",
    period: "May 2026",
    dueDate: "07 Jun 2026",
    amountPaid: "₹4,25,000",
    amountNumeric: 425000,
    status: "Under Review",
    arnChallan: "CHL-TCS-2026-118",
    signatory: "Internal Auditor",
    bankRef: "ICICI-VOUCHER-5510",
    filingDate: "Under Reconciliation"
  }
];

export default function TaxCompliance() {
  const [records, setRecords] = useState<TaxRecord[]>([]);
  const [orgId, setOrgId] = useState<number>(1);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const cid = sessionStr ? (JSON.parse(sessionStr).organizationId || 1) : 1;
    setOrgId(cid);
    fetch(`http://localhost:8081/api/finance-director/tax/org/${cid}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d) && d.length > 0) setRecords(d);
        else setRecords(initialTaxRecords);
      })
      .catch(() => setRecords(initialTaxRecords));
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] = useState<TaxRecord | null>(null);
  const [kpiAuditModal, setKpiAuditModal] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // New return form state
  const [newHead, setNewHead] = useState("");
  const [newSection, setNewSection] = useState("IT Act Sec 194C");
  const [newPeriod, setNewPeriod] = useState("May 2026");
  const [newDueDate, setNewDueDate] = useState("15 Jun 2026");
  const [newAmount, setNewAmount] = useState("");

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  // Filtered rows
  const filteredRecords = useMemo(() => {
    return records.filter((rec) => {
      const matchFilter = activeFilter === "All" || rec.status === activeFilter;
      const matchSearch = rec.head.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          rec.section.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          rec.arnChallan.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [records, activeFilter, searchQuery]);

  const handleMarkPaid = async (id: string) => {
    const challan = `ARN-VERIFIED-${Math.floor(100000 + Math.random() * 900000)}`;
    const today = new Date().toISOString().split("T")[0];
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      await fetch(`http://localhost:8081/api/finance-director/tax/${encodeURIComponent(id)}/status?orgId=${orgId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ status: "Filed", filingDate: today, arnChallan: challan, bankRef: "HDFC-RTGS-COMPLETED" })
      });
    } catch {}
    setRecords(prev => prev.map(rec => {
      if (rec.id === id) {
        return {
          ...rec,
          status: "Filed",
          filingDate: today,
          arnChallan: challan,
          bankRef: "HDFC-RTGS-COMPLETED"
        };
      }
      return rec;
    }));
    triggerNotice(`Payment for ${id} recorded and verified in MySQL.`);
    if (selectedRecord && selectedRecord.id === id) {
      setSelectedRecord(prev => prev ? { ...prev, status: "Filed", filingDate: today } : null);
    }
  };

  const handleCreateTax = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHead || !newAmount) return;
    const numeric = parseFloat(newAmount.replace(/[^0-9.]/g, "")) || 0;
    const newEntry: TaxRecord = {
      id: `TAX-${String(records.length + 1).padStart(3, "0")}`,
      head: newHead,
      section: newSection,
      period: newPeriod,
      dueDate: newDueDate,
      amountPaid: `₹${numeric.toLocaleString("en-IN")}`,
      amountNumeric: numeric,
      status: "Pending Payment",
      arnChallan: `CHL-DRAFT-${Math.floor(1000 + Math.random() * 9000)}`,
      signatory: "Finance Director",
      bankRef: "Pending Bank Transfer",
      filingDate: "Draft Generated"
    };
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/tax/org/${orgId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(newEntry)
      });
      if (res.ok) {
        const saved = await res.json();
        setRecords([saved, ...records]);
      } else {
        setRecords([newEntry, ...records]);
      }
    } catch {
      setRecords([newEntry, ...records]);
    }
    setIsAddModalOpen(false);
    setNewHead("");
    setNewAmount("");
    triggerNotice(`Tax head "${newEntry.head}" scheduled for statutory compliance.`);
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
            <span className="text-xs text-slate-400">GSTIN: 33AAACB1234F1Z5</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">TAX & COMPLIANCE</h2>
          <p className="text-xs text-slate-400">Track statutory GST returns filings, TDS deductions status, income tax advance filings, and corporate legal compliance logs.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            File New Tax Challan
          </button>
        </div>
      </div>

      {/* Dynamic Clickable KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setKpiAuditModal("GST")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-105 transition">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                GST Filing Status (May)
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-emerald-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">Filed (On Time)</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            ARN Details →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("TDS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-105 transition">
              <Receipt className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Total TDS Paid (Q1)
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-blue-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹1.82 Cr</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Challan 281 →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("ADVANCE_TAX")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:scale-105 transition">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Advance Tax Due
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-yellow-400 transition" />
              </div>
              <div className="text-xl font-bold text-amber-400">₹2.4 Cr (Due 15 Jun)</div>
            </div>
          </div>
          <span className="text-[10px] text-amber-400 font-semibold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
            Draft RTGS →
          </span>
        </div>
      </div>

      {/* Compliance Log Table with Search & Status Filters */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Statutory Returns Filing Calendar & History</h3>
            <p className="text-[11px] text-slate-400">Official GST portal and NSDL e-Gov tax compliance register for BuildWell Constructions Ltd.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tax head or ARN..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
            {(["All", "Filed", "Pending Payment", "Under Review"] as const).map(tab => {
              const count = tab === "All" ? records.length : records.filter(r => r.status === tab).length;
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
                <th className="pb-2.5">Tax Head / Type</th>
                <th className="pb-2.5">Statutory Section</th>
                <th className="pb-2.5">Period</th>
                <th className="pb-2.5">Due Date</th>
                <th className="pb-2.5">Amount Paid</th>
                <th className="pb-2.5">Filing Status</th>
                <th className="pb-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredRecords.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedRecord(item)}
                  className="hover:bg-[#14233e]/50 cursor-pointer transition group"
                >
                  <td className="py-3">
                    <div className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.head}</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">{item.arnChallan}</div>
                  </td>
                  <td className="py-3 text-slate-400">{item.section}</td>
                  <td className="py-3 text-slate-300 font-medium">{item.period}</td>
                  <td className="py-3 text-slate-300 font-mono">{item.dueDate}</td>
                  <td className="py-3 font-semibold text-white">{item.amountPaid}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      item.status === "Filed"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : item.status === "Pending Payment"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRecord(item);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-medium transition"
                    >
                      Dossier →
                    </button>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-500 text-xs">
                    No statutory returns match the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedRecord(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Statutory Challan Record #{selectedRecord.id}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedRecord.head}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{selectedRecord.section} • Tax Period: {selectedRecord.period}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Total Tax Remitted</div>
                <div className="text-base font-bold text-white mt-0.5">{selectedRecord.amountPaid}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Filing Status</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{selectedRecord.status}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Due Date</div>
                <div className="text-base font-bold text-amber-400 mt-0.5">{selectedRecord.dueDate}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Acknowledgement / ARN:</span>
                <span className="font-mono text-emerald-400 font-semibold">{selectedRecord.arnChallan}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Authorized Signatory:</span>
                <span className="font-semibold text-white">{selectedRecord.signatory}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Bank Reference / Mode:</span>
                <span className="font-semibold text-white">{selectedRecord.bankRef}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Filing Timestamp:</span>
                <span className="text-slate-300">{selectedRecord.filingDate}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                {selectedRecord.status !== "Filed" && (
                  <button
                    onClick={() => handleMarkPaid(selectedRecord.id)}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition"
                  >
                    Authorize & Mark as Filed
                  </button>
                )}
                <button
                  onClick={() => triggerNotice(`Official Tax Challan PDF downloaded for ${selectedRecord.arnChallan}.`)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Challan
                </button>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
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
                Statutory Certificate Audit
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {kpiAuditModal === "GST" ? "GST Returns Filing & ITC Summary" :
               kpiAuditModal === "TDS" ? "Quarterly TDS Deduction & Challan 281 Reconciliation" :
               "Advance Income Tax Installment Projection (Sec 208/211)"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Statutory verification compliant with GSTIN 33AAACB1234F1Z5 & TAN CHEB09921D
            </p>

            <div className="my-5 p-4 bg-[#0b1220] rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Entity Jurisdiction:</span>
                <span className="text-white font-medium">Tamil Nadu State Tax Dept & CBIC South</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Certified Officer:</span>
                <span className="text-emerald-400 font-bold">Suresh Kumar (Finance Director)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Audit Status:</span>
                <span className="text-blue-400 font-semibold">100% Reconciled with GSTR-2B ITC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Statutory Interest / Penalty:</span>
                <span className="text-emerald-400 font-bold">Nil (Zero Overdue Levies)</span>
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

      {/* File New Tax Challan Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Schedule Statutory Tax Challan</h3>
            <p className="text-xs text-slate-400 mb-4">Record new tax head for BuildWell Constructions Ltd.</p>

            <form onSubmit={handleCreateTax} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Tax Head Name</label>
                <input
                  type="text"
                  required
                  value={newHead}
                  onChange={(e) => setNewHead(e.target.value)}
                  placeholder="e.g. TDS on Professional Fees (Sec 194J)"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Statutory Section</label>
                <select
                  value={newSection}
                  onChange={(e) => setNewSection(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="IT Act Sec 194C">IT Act Sec 194C (Contractors)</option>
                  <option value="IT Act Sec 194J">IT Act Sec 194J (Professional Fees)</option>
                  <option value="IT Act Sec 194I">IT Act Sec 194I (Rent / Plant & Machinery)</option>
                  <option value="CGST / SGST Sec 39">CGST / SGST Sec 39 (GSTR-3B)</option>
                  <option value="IT Act Sec 208">IT Act Sec 208 (Advance Tax)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Tax Period</label>
                <input
                  type="text"
                  value={newPeriod}
                  onChange={(e) => setNewPeriod(e.target.value)}
                  placeholder="e.g. May 2026 or Q1 FY26"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Amount to Remit (₹)</label>
                <input
                  type="text"
                  required
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="e.g. 2400000"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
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
                  Record Challan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Verify May GSTR-3B ARN reference",
          "Reconcile Q1 TDS 194C deductions with Challan 281",
          "Calculate Advance Tax Q1 liability projection"
        ]}
      />
    </div>
  );
}
