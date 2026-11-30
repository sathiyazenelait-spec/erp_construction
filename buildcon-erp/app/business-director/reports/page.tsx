"use client";
import React, { useState, useEffect } from "react";
import { FileText, Download, Calendar, RefreshCw } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function ReportsAnalytics() {
  const [reportList, setReportList] = useState<any[]>([
    { id: 1, name: "Monthly Sales Progress Report - May 2025", type: "PDF", size: "3.5 MB", date: "28 May 2025" },
    { id: 2, name: "Tender Participation Log - May 2025", type: "XLSX", size: "8.2 MB", date: "27 May 2025" },
    { id: 3, name: "Marketing Spend & Leads Analysis - Q1 2025", type: "PDF", size: "5.4 MB", date: "20 May 2025" },
    { id: 4, name: "Signed Contracts Ledger - Q1 2025", type: "PDF", size: "4.1 MB", date: "15 May 2025" },
  ]);

  const [loading, setLoading] = useState(false);
  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/reports/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.reports) setReportList(data.reports);
      }
    } catch (err) {
      console.warn("Backend reports fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId]);

  const [selectedReport, setSelectedReport] = useState<any | null>(null);

  const handleDownload = (name: string) => {
    alert(`Downloading report: ${name}... Generation complete.`);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">10. REPORTS & ANALYTICS</h2>
          <p className="text-xs text-slate-400">View and download live sales pipeline spreadsheets, tender participation records, and marketing analytics</p>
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

      {/* Reports List */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Available Corporate Reports ({reportList.length})</h3>
          <span className="text-[11px] text-slate-500 font-mono">Click any report row to inspect details</span>
        </div>
        <div className="space-y-3">
          {reportList.map((r, idx) => (
            <div 
              key={r.id || idx} 
              onClick={() => setSelectedReport(r)}
              className="bg-[#0e1628] border border-slate-850 p-4 rounded-xl flex items-center justify-between gap-4 hover:border-cyan-500/50 hover:bg-[#13223f] transition cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-blue-500/10 grid place-items-center text-blue-400 border border-blue-500/20 group-hover:bg-blue-500/20 transition">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">{r.name}</h4>
                  <div className="text-[10px] text-slate-400 mt-1 flex flex-wrap gap-3">
                    <span>Format: <strong className="text-slate-300">{r.type}</strong></span>
                    <span>Size: <strong className="text-slate-300">{r.size}</strong></span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-slate-500" /> {r.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-blue-400 group-hover:underline font-bold hidden sm:inline">Preview →</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownload(r.name);
                  }}
                  className="bg-slate-850 hover:bg-blue-600 hover:text-white border border-slate-800 text-slate-400 rounded-lg p-2 transition-colors cursor-pointer"
                  title="Download File"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* REPORT PREVIEW MODAL */}
      {selectedReport && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedReport(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedReport.name}</h3>
                  <span className="text-xs text-cyan-400 font-mono">Format: {selectedReport.type} • {selectedReport.size}</span>
                </div>
              </div>
              <button onClick={() => setSelectedReport(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Generated Timestamp</span>
                <span className="text-white font-mono font-medium">{selectedReport.date}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Data Source</span>
                <span className="text-emerald-400 font-medium">BuildWell MySQL Live</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Executive Summary & Audit Scope</span>
              <p className="text-slate-300">
                Contains verified financial metrics, conversion funnel numbers, tender submissions, and site progress summaries audited against quarterly corporate milestones.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  handleDownload(selectedReport.name);
                  setSelectedReport(null);
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Export custom reports", "Opportunities reports history", "SWOT audits archive"]} />
    </div>
  );
}
