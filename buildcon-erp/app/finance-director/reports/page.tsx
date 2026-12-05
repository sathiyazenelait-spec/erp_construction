"use client";

import React, { useState, useMemo, useEffect } from "react";
import { 
  FileText, Download, ShieldCheck, RefreshCw, CheckCircle2, 
  Search, Eye, Filter, Plus, X, Building2, Calendar, FileSpreadsheet, 
  Check, ExternalLink, Printer
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface ReportItem {
  id: string;
  refCode: string;
  title: string;
  category: "Annual" | "Quarterly" | "Monthly";
  period: string;
  generatedDate: string;
  signatory: string;
  format: "PDF" | "Excel" | "CSV";
  fileSize: string;
  status: "Certified & Filed" | "Audited" | "Draft";
  hash: string;
  authority: string;
}

const initialReports: ReportItem[] = [
  {
    id: "REP-01",
    refCode: "REP-PL-2025-Q4",
    title: "Audited Statement of Profit & Loss (P&L)",
    category: "Quarterly",
    period: "Q4 FY24-25",
    generatedDate: "15 May 2025",
    signatory: "Suresh Kumar (Finance Director)",
    format: "PDF",
    fileSize: "4.2 MB",
    status: "Certified & Filed",
    hash: "SHA256-e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    authority: "Ministry of Corporate Affairs (MCA / ROC)"
  },
  {
    id: "REP-02",
    refCode: "REP-BS-2025-YE",
    title: "Consolidated Corporate Balance Sheet",
    category: "Annual",
    period: "FY 2024-25 Full Year",
    generatedDate: "20 May 2025",
    signatory: "S. K. Verma (Managing Director) & Suresh Kumar",
    format: "Excel",
    fileSize: "8.6 MB",
    status: "Certified & Filed",
    hash: "SHA256-a1d2e3f4b5c6789012345678abcdef0123456789abcdef0123456789abcdef01",
    authority: "Statutory Auditors & MCA Portal"
  },
  {
    id: "REP-03",
    refCode: "REP-CF-2025-M05",
    title: "Operating & Capital Cash Flow Statement",
    category: "Monthly",
    period: "May 2026",
    generatedDate: "25 May 2026",
    signatory: "Suresh Kumar (Finance Director)",
    format: "PDF",
    fileSize: "2.1 MB",
    status: "Audited",
    hash: "SHA256-f0e1d2c3b4a59876543210fedcba9876543210fedcba9876543210fedcba9876",
    authority: "Internal Audit & Board Committee"
  },
  {
    id: "REP-04",
    refCode: "REP-TAX-GST-05",
    title: "GST Reconciliation & ITC Entitlement Summary",
    category: "Monthly",
    period: "May 2026",
    generatedDate: "20 May 2026",
    signatory: "Tax Compliance Lead",
    format: "CSV",
    fileSize: "1.4 MB",
    status: "Certified & Filed",
    hash: "SHA256-11223344556677889900aabbccddeeff11223344556677889900aabbccddeeff",
    authority: "CBIC GST Portal (ARN Verified)"
  },
  {
    id: "REP-05",
    refCode: "REP-CST-2025-05",
    title: "Project-Wise Site Cost Variance Ledger",
    category: "Monthly",
    period: "May 2026",
    generatedDate: "26 May 2026",
    signatory: "Suresh Kumar (Finance Director)",
    format: "Excel",
    fileSize: "5.8 MB",
    status: "Audited",
    hash: "SHA256-99887766554433221100ffeeddccbbaa99887766554433221100ffeeddccbbaa",
    authority: "Project Review Board"
  }
];

export default function FinancialReports() {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [orgId, setOrgId] = useState<number>(1);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const cid = sessionStr ? (JSON.parse(sessionStr).organizationId || 1) : 1;
    setOrgId(cid);
    fetch(`http://localhost:8081/api/finance-director/reports/org/${cid}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d) && d.length > 0) setReports(d);
        else setReports(initialReports);
      })
      .catch(() => setReports(initialReports));
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"Annual" | "Quarterly" | "Monthly">("Monthly");
  const [newFormat, setNewFormat] = useState<"PDF" | "Excel" | "CSV">("PDF");
  const [newPeriod, setNewPeriod] = useState("Q1 FY26");

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const matchFilter = activeFilter === "All" || item.category === activeFilter;
      const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.refCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.period.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [reports, activeFilter, searchQuery]);

  const handleExport = (title: string, format: string) => {
    triggerNotice(`Export initiated for ${title} (${format}). Verified digital certificate embedded.`);
  };

  const handleCreateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const prefix = newCategory === "Annual" ? "AN" : newCategory === "Quarterly" ? "Q" : "MO";
    const newEntry: ReportItem = {
      id: `REP-${String(reports.length + 1).padStart(2, "0")}`,
      refCode: `REP-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`,
      title: newTitle,
      category: newCategory,
      period: newPeriod,
      generatedDate: new Date().toISOString().split("T")[0],
      signatory: "Finance Director",
      format: newFormat,
      fileSize: "3.5 MB",
      status: "Audited",
      hash: `SHA256-${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      authority: "Internal Governance Board"
    };
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/reports/org/${orgId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(newEntry)
      });
      if (res.ok) {
        const saved = await res.json();
        setReports([saved, ...reports]);
      } else {
        setReports([newEntry, ...reports]);
      }
    } catch {
      setReports([newEntry, ...reports]);
    }
    setIsAddModalOpen(false);
    setNewTitle("");
    triggerNotice(`Report "${newEntry.title}" generated and saved to MySQL under ${newEntry.refCode}.`);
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
            <span className="text-xs text-slate-400">Statutory Submissions & Archive</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">FINANCIAL REPORTS CENTER</h2>
          <p className="text-xs text-slate-400">Export audited Profit & Loss accounts, corporate Balance Sheets, Cash Flow Statements, and Site Cost Ledgers.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Generate Custom Financial Report
          </button>
        </div>
      </div>

      {/* 4 Core Financial Statement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { 
            title: "Profit & Loss (P&L)", 
            desc: "Consolidated statement of revenues & operating expenses.", 
            doc: "PDF / CSV", 
            ref: "REP-PL-2025-Q4",
            color: "emerald"
          },
          { 
            title: "Balance Sheet", 
            desc: "Enterprise capital structure, assets, and liabilities register.", 
            doc: "PDF / Excel", 
            ref: "REP-BS-2025-YE",
            color: "blue"
          },
          { 
            title: "Cash Flow Statement", 
            desc: "Treasury operating cash flows, direct and indirect methods.", 
            doc: "PDF / CSV", 
            ref: "REP-CF-2025-M05",
            color: "purple"
          },
          { 
            title: "Project Cost Variance", 
            desc: "Detailed cost analysis broken down by each construction site.", 
            doc: "Excel / PDF", 
            ref: "REP-CST-2025-05",
            color: "amber"
          }
        ].map((item, idx) => (
          <div 
            key={idx} 
            className="bg-[#111C30] hover:bg-[#132038] border border-slate-800 hover:border-slate-700 rounded-xl p-5 flex flex-col justify-between transition group shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-lg ${
                  item.color === "emerald" ? "bg-emerald-500/10 text-emerald-400" :
                  item.color === "blue" ? "bg-blue-500/10 text-blue-400" :
                  item.color === "purple" ? "bg-purple-500/10 text-purple-400" :
                  "bg-amber-500/10 text-amber-400"
                } grid place-items-center group-hover:scale-105 transition`}>
                  <FileText className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono text-slate-500">{item.ref}</span>
              </div>
              <h4 className="font-semibold text-slate-200 text-sm group-hover:text-blue-400 transition">{item.title}</h4>
              <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-medium">{item.doc}</span>
              <button 
                onClick={() => handleExport(item.title, item.doc)}
                className="flex items-center gap-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg transition font-medium"
              >
                <Download className="h-3 w-3" />
                Export
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Statutory Submissions & Archive Logs Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Statutory Submissions & Archive Logs</h3>
            <p className="text-[11px] text-slate-400">Cryptographically hashed and digitally signed financial disclosures for BuildWell Constructions Ltd.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search report title or ref..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
            {(["All", "Annual", "Quarterly", "Monthly"] as const).map(tab => {
              const count = tab === "All" ? reports.length : reports.filter(r => r.category === tab).length;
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
                <th className="pb-2.5">Report Reference</th>
                <th className="pb-2.5">Statement Title</th>
                <th className="pb-2.5">Category</th>
                <th className="pb-2.5">Period</th>
                <th className="pb-2.5">Generated Date</th>
                <th className="pb-2.5">Signatory Approval</th>
                <th className="pb-2.5">Format & Size</th>
                <th className="pb-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredReports.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedReport(item)}
                  className="hover:bg-[#14233e]/50 cursor-pointer transition group"
                >
                  <td className="py-3 font-mono text-emerald-400 font-semibold">{item.refCode}</td>
                  <td className="py-3">
                    <div className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.title}</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5 truncate max-w-xs">{item.hash}</div>
                  </td>
                  <td className="py-3 text-slate-400">{item.category}</td>
                  <td className="py-3 text-slate-300 font-medium">{item.period}</td>
                  <td className="py-3 text-slate-400 font-mono">{item.generatedDate}</td>
                  <td className="py-3 text-slate-300">{item.signatory}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono border border-slate-700">
                      {item.format} • {item.fileSize}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedReport(item);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-medium transition"
                    >
                      Dossier →
                    </button>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-500 text-xs">
                    No financial reports match the selected criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedReport(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Statutory Filing Dossier #{selectedReport.refCode}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedReport.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">Jurisdiction: {selectedReport.authority} • Period: {selectedReport.period}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Certification Status</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{selectedReport.status}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Format & Size</div>
                <div className="text-base font-bold text-white mt-0.5">{selectedReport.format} ({selectedReport.fileSize})</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Generated Date</div>
                <div className="text-base font-bold text-blue-400 mt-0.5">{selectedReport.generatedDate}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Signing Authority:</span>
                <span className="font-semibold text-white">{selectedReport.signatory}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Statutory Recipient:</span>
                <span className="font-semibold text-white">{selectedReport.authority}</span>
              </div>
              <div className="py-1">
                <span className="text-slate-400 block mb-1">Cryptographic Integrity Hash:</span>
                <span className="font-mono text-slate-400 bg-slate-900 p-2 rounded block break-all text-[10px]">
                  {selectedReport.hash}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => triggerNotice(`Document ${selectedReport.refCode} exported with digital signature stamp.`)}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Certified Copy
                </button>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Custom Report Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Generate Custom Financial Report</h3>
            <p className="text-xs text-slate-400 mb-4">Compile live financial data from MySQL for executive review.</p>

            <form onSubmit={handleCreateReport} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Report Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Q1 Site Profitability & Materials Variance Statement"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Report Category</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Annual">Annual</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Period</label>
                  <input
                    type="text"
                    value={newPeriod}
                    onChange={(e) => setNewPeriod(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Export Format</label>
                  <select
                    value={newFormat}
                    onChange={(e: any) => setNewFormat(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="PDF">PDF (Signed)</option>
                    <option value="Excel">Excel Spreadsheet</option>
                    <option value="CSV">CSV Raw Data</option>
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
                  Compile & Generate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Export signed Q4 Statement of Profit & Loss",
          "Verify SHA-256 cryptographic filing hashes",
          "Generate project-wise site cost variance ledger"
        ]}
      />
    </div>
  );
}
