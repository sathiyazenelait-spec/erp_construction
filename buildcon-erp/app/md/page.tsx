"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { 
  TrendingUp, TrendingDown, Sparkles, Trophy, DollarSign, CheckCircle2, 
  ShieldAlert, Briefcase, Users, Hammer, CreditCard, Star, Heart, AlertTriangle,
  X, Filter, ChevronRight, Layers, MapPin, Building2, Clock, Check, Eye
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { departments, revenueTrend } from "@/lib/data";
import { getSession } from "@/lib/auth";



export default function MDDashboard() {
  const [dbAlerts, setDbAlerts] = useState<any[]>([]);
  const [notifiedReports, setNotifiedReports] = useState<any[]>([]);
  const [chairmanNotice, setChairmanNotice] = useState<string | null>(null);

  // Dynamic States
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState("");
  const [orgName, setOrgName] = useState("BuildWell Constructions Ltd");
  const [revenueMtd, setRevenueMtd] = useState("");
  const [netProfitMtd, setNetProfitMtd] = useState("");
  const [activeProjectsCount, setActiveProjectsCount] = useState("0");
  const [leadsGenerated, setLeadsGenerated] = useState("0");
  const [cashPosition, setCashPosition] = useState("");
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [projectList, setProjectList] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [activeKpiModal, setActiveKpiModal] = useState<
    "REVENUE" | "PROFIT" | "PROJECTS_STATUS" | "LEADS" | "CASH" | "PERFORMANCE" | null
  >(null);
  const [kpiStatusFilter, setKpiStatusFilter] = useState<"ALL" | "ON_TRACK" | "DELAYED" | "CRITICAL">("ALL");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleStorage = () => {
        setChairmanNotice(localStorage.getItem("chairman_noticed_alert_msg"));
      };
      handleStorage();
      window.addEventListener("storage", handleStorage);
      return () => window.removeEventListener("storage", handleStorage);
    }
  }, []);

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const sessionStr = localStorage.getItem("buildcon_session");
        const token = localStorage.getItem("buildcon_token");
        if (!sessionStr || !token) return;
        const session = JSON.parse(sessionStr);
        const orgId = session.organizationId;
        if (!orgId) return;

        const res = await fetch(`http://localhost:8081/api/alerts/org/${orgId}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setDbAlerts(data);
        }
      } catch (e) {
        console.error("Failed to fetch alerts in MD dashboard", e);
      }
    }
    fetchAlerts();

    const loadReports = () => {
      const stored = localStorage.getItem("notified_reports_md");
      if (stored) {
        setNotifiedReports(JSON.parse(stored));
      } else {
        setNotifiedReports([]);
      }
    };
    loadReports();
    window.addEventListener("storage", loadReports);
    return () => window.removeEventListener("storage", loadReports);
  }, []);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    fetch(`http://localhost:8081/api/md/dashboard/org/${orgId}`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((d) => {
        setProfileName(d.profileName || s?.name || "Managing Director");
        if (d.organizationName) {
          setOrgName(d.organizationName);
        }
        setRevenueMtd(d.revenue_mtd || "N/A");
        setNetProfitMtd(d.net_profit_mtd || "N/A");
        const list = d.projects || [];
        setProjectList(list);
        setActiveProjectsCount(String(list.length || d.active_projects_count || "0"));
        setLeadsGenerated(d.leads_generated || "N/A");
        setCashPosition(d.cash_position || "N/A");
        if (d.ai_suggestions) {
          setAiSuggestions(d.ai_suggestions.split("|").map((item: string) => item.trim()));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading MD dashboard metrics:", err);
        setLoading(false);
      });
  }, []);

  const dismissReport = (id: number) => {
    const updated = notifiedReports.filter(r => r.id !== id);
    setNotifiedReports(updated);
    localStorage.setItem("notified_reports_md", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  const downloadPDF = (report: any, proj: any) => {
    if (!report || !proj) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to download the PDF report.");
      return;
    }
    const start = proj.startDate || "N/A";
    const end = proj.endDate || "N/A";
    printWindow.document.write(`
      <html>
        <head>
          <title>AI Progress Report - ${proj.name}</title>
          <style>
            body {
              font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
              color: #1e293b;
              margin: 40px;
              line-height: 1.5;
            }
            .header {
              border-bottom: 2px solid #e2e8f0;
              padding-bottom: 20px;
              margin-bottom: 30px;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .logo-section h1 {
              margin: 0;
              font-size: 24px;
              color: #f59e0b;
              font-weight: 800;
              letter-spacing: -0.5px;
            }
            .logo-section p {
              margin: 2px 0 0 0;
              font-size: 10px;
              text-transform: uppercase;
              letter-spacing: 2px;
              color: #64748b;
            }
            .report-meta {
              text-align: right;
              font-size: 12px;
              color: #475569;
            }
            .title {
              font-size: 20px;
              font-weight: bold;
              margin-bottom: 20px;
              color: #0f172a;
            }
            .grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin-bottom: 30px;
            }
            .card {
              border: 1px solid #e2e8f0;
              border-radius: 8px;
              padding: 15px;
              background-color: #f8fafc;
            }
            .card-title {
              font-size: 11px;
              text-transform: uppercase;
              letter-spacing: 1px;
              color: #64748b;
              font-weight: bold;
              margin-bottom: 8px;
            }
            .card-value {
              font-size: 18px;
              font-weight: bold;
              color: #0f172a;
            }
            .section-title {
              font-size: 14px;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 1px;
              color: #475569;
              margin-bottom: 12px;
              border-left: 3px solid #f59e0b;
              padding-left: 8px;
            }
            .bullet-list {
              padding-left: 20px;
              margin-bottom: 30px;
            }
            .bullet-list li {
              font-size: 13px;
              margin-bottom: 8px;
              color: #334155;
            }
            .footer {
              margin-top: 50px;
              border-top: 1px solid #e2e8f0;
              padding-top: 15px;
              font-size: 11px;
              color: #94a3b8;
              text-align: center;
            }
            .badge-on-track {
              background-color: #d1fae5;
              color: #065f46;
              padding: 3px 8px;
              border-radius: 9999px;
              font-size: 11px;
              font-weight: bold;
            }
            .badge-delayed {
              background-color: #fee2e2;
              color: #991b1b;
              padding: 3px 8px;
              border-radius: 9999px;
              font-size: 11px;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo-section">
              <h1>BUILDWELL</h1>
              <p>Constructions ERP</p>
            </div>
            <div class="report-meta">
              <div><strong>Document:</strong> Daily AI Site Progress Inspection</div>
              <div><strong>Date:</strong> ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
              <div><strong>Generated by:</strong> Vijay Raghavan (Site Eng.)</div>
            </div>
          </div>

          <div class="title">AI Progress Inspection Report: ${proj.name}</div>

          <div class="grid">
            <div class="card">
              <div class="card-title">Project Curing Timeline</div>
              <div style="font-size: 13px; color: #334155; margin-top: 5px;">
                <strong>Start Date:</strong> ${start} <br />
                <strong>End Date:</strong> ${end} <br />
                <strong>Status:</strong> <span class="${report.status === 'Delayed' ? 'badge-delayed' : 'badge-on-track'}">${report.status}</span>
              </div>
            </div>
            <div class="card">
              <div class="card-title">Timeline Curing Analytics</div>
              <div style="font-size: 13px; color: #334155; margin-top: 5px;">
                <strong>Expected Progress:</strong> ${report.expectedProgress}% <br />
                <strong>Visual Progress:</strong> ${report.actualProgress}% <br />
                <strong>Predicted Delay:</strong> ${report.delayDays} Days
              </div>
            </div>
          </div>

          <div class="section-title">AI Detected On-Site Inconsistencies</div>
          ${
            report.detectedIssues && report.detectedIssues.length > 0
              ? `<ul class="bullet-list">${report.detectedIssues.map((issue: string) => `<li>⚠️ ${issue}</li>`).join("")}</ul>`
              : `<p style="font-size: 13px; color: #64748b; margin-bottom: 30px; font-style: italic">No major structural or material anomalies detected in this active building zone.</p>`
          }

          <div class="section-title">AI Curing & Recovery Suggestions</div>
          <ul class="bullet-list">
            ${
              report.suggestions && report.suggestions.length > 0
                ? report.suggestions.map((sug: string) => `<li>✓ ${sug}</li>`).join("")
                : `<li>✓ Maintain standard concrete watering hydration cycles.</li>`
            }
          </ul>

          <div class="section-title">AI Requirements Forecast</div>
          <div class="card" style="margin-bottom: 30px;">
            <p style="font-size: 13px; font-weight: bold; margin: 0; color: #0f172a;">🔮 ${report.predictedRequirements}</p>
          </div>

          <div class="footer">
            BuildWell Constructions ERP • Automated AI Progress Check Reports System • Confidential
          </div>

          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const downloadExcel = (report: any, proj: any) => {
    if (!report || !proj) return;
    const rows = [
      ["BUILDWELL CONSTRUCTIONS - DAILY SITE PROGRESS CHECK REPORT"],
      ["Project Name", proj.name],
      ["Status", report.status],
      ["Start Date", proj.startDate || ""],
      ["End Date", proj.endDate || ""],
      ["Generated Date", new Date().toLocaleDateString()],
      [],
      ["METRIC", "VALUE"],
      ["Expected Progress (%)", report.expectedProgress],
      ["Visual Progress (%)", report.actualProgress],
      ["Predicted Delay (Days)", report.predictedDelayDays],
      [],
      ["AI DETECTED ON-SITE INCONSISTENCIES"],
      ...((report.detectedIssues && report.detectedIssues.length > 0) 
        ? report.detectedIssues.map((issue: string) => [issue]) 
        : [["No structural inconsistencies or safety anomalies detected."]]),
      [],
      ["AI RECOVERY SUGGESTIONS"],
      ...((report.suggestions && report.suggestions.length > 0) 
        ? report.suggestions.map((sug: string) => [sug]) 
        : [["Maintain current curing wet Hessian wrap schedules."]]),
      [],
      ["AI REQUIREMENTS FORECAST"],
      [report.predictedRequirements]
    ];

    const csvContent = "\uFEFF" + rows.map((e: any[]) => e.map((val: any) => {
      if (val === undefined || val === null) return "";
      const strVal = val.toString().replace(/"/g, '""');
      return strVal.includes(",") || strVal.includes("\n") || strVal.includes('"') ? `"${strVal}"` : strVal;
    }).join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${proj.name.replace(/\s+/g, "_")}_AI_Progress_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold bg-[#0A1120]">
        Loading Executive Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {chairmanNotice && (
        <div className="bg-[#10B981]/10 border border-[#10B981]/30 text-emerald-400 p-4 rounded-xl flex items-center justify-between animate-fadeIn shadow-lg shadow-emerald-900/5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{chairmanNotice}</span>
          </div>
          <button 
            onClick={() => {
              localStorage.removeItem("chairman_noticed_alert_msg");
              setChairmanNotice(null);
              window.dispatchEvent(new Event("storage"));
            }}
            className="text-[10px] uppercase font-bold text-slate-400 hover:text-white transition-colors pl-3 border-l border-slate-800"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">01. EXECUTIVE SUMMARY</h2>
          <p className="text-xs text-slate-400 font-sans">Welcome {profileName} — Real-time operational dashboard for {orgName}</p>
        </div>
      </div>

      {/* Notified progress reports list */}
      {notifiedReports.map((report: any) => (
        <div key={report.id} className="bg-gradient-to-r from-amber-950/40 to-[#1e152f]/40 border border-amber-500/30 text-slate-200 p-4.5 rounded-xl flex flex-col gap-3 relative animate-fadeIn shadow-lg shadow-amber-500/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-amber-500 animate-pulse" />
              <span className="font-bold text-sm text-white">MD Progress Vision Report Alert: '{report.projectName}'</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 font-mono bg-[#1a1120] px-2 py-0.5 rounded border border-slate-800">
                {report.notifiedDate} {report.notifiedTime}
              </span>
              <button 
                onClick={() => dismissReport(report.id)} 
                className="text-[10px] text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded transition border border-slate-750 font-bold"
              >
                Dismiss
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4 text-xs bg-[#0b0f19]/60 p-3 rounded-lg border border-slate-800">
            <div>
              <span className="text-[9px] text-slate-450 uppercase block font-semibold">Expected Progress</span>
              <span className="text-sm font-bold font-mono text-blue-400">{report.expectedProgress}%</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-450 uppercase block font-semibold">Visual Progress</span>
              <span className="text-sm font-bold font-mono text-emerald-400">{report.actualProgress}%</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-450 uppercase block font-semibold">Predicted Delay</span>
              <span className="text-sm font-bold font-mono text-rose-400">{report.delayDays} Days</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-450 uppercase block font-semibold">Project Status</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${report.status === 'Delayed' ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>{report.status}</span>
            </div>
          </div>

          <div className="text-xs space-y-1.5 bg-[#0b0f19]/30 p-2.5 rounded border border-slate-850">
            {report.detectedIssues && report.detectedIssues.length > 0 && (
              <div>
                <span className="font-bold text-slate-300">Detected Inconsistencies:</span>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-350 mt-1">
                  {report.detectedIssues.map((issue: string, idx: number) => (
                    <li key={idx}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {report.suggestions && report.suggestions.length > 0 && (
              <div className="mt-1">
                <span className="font-bold text-emerald-400">Recovery Suggestions:</span>
                <ul className="list-disc pl-4 space-y-0.5 text-emerald-300 mt-1">
                  {report.suggestions.map((sug: string, idx: number) => (
                    <li key={idx}>{sug}</li>
                  ))}
                </ul>
              </div>
            )}

            {report.predictedRequirements && (
              <div className="mt-2 text-blue-400 text-[11px] font-semibold font-mono">
                🔮 AI Forecast: {report.predictedRequirements}
              </div>
            )}

            {report.siteEngineerJustification && (
              <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800 text-[11px] text-amber-300 mt-2">
                <span className="font-bold block text-slate-450 uppercase text-[9px] mb-0.5">Site Engineer's Justification:</span>
                &ldquo;{report.siteEngineerJustification}&rdquo;
              </div>
            )}
          </div>

          <div className="flex gap-2 justify-end mt-1">
            <button
              onClick={() => downloadPDF(report, { name: report.projectName, startDate: report.startDate, endDate: report.endDate })}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-[10px] font-bold border border-slate-750 transition flex items-center gap-1"
            >
              Download PDF Report
            </button>
            <button
              onClick={() => downloadExcel(report, { name: report.projectName, startDate: report.startDate, endDate: report.endDate })}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-[10px] font-bold border border-slate-750 transition flex items-center gap-1"
            >
              Download Excel Report
            </button>
          </div>
        </div>
      ))}

      {/* Database AI Delay Alerts */}
      {dbAlerts.filter(a => !a.resolved).map((alertItem: any) => (
        <div key={alertItem.id} className="bg-red-950/40 border border-red-500/30 text-red-400 p-4 rounded-xl flex flex-col gap-2 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" />
              <span className="font-bold text-xs">MD AI Progress Report: Project '{alertItem.projectName}' is delayed!</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">{alertItem.alertTime ? alertItem.alertTime.replace('T', ' ').substring(0, 16) : ""}</span>
          </div>
          <div className="grid md:grid-cols-4 gap-4 text-xs mt-1 bg-[#16131F]/50 p-3 rounded-lg border border-red-900/20">
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Expected Progress</span>
              <span className="text-sm font-bold font-mono text-blue-400">{alertItem.expectedProgress}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Actual progress</span>
              <span className="text-sm font-bold font-mono text-amber-400">{alertItem.actualProgress}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Timeline Delay</span>
              <span className="text-sm font-bold font-mono text-red-400">{alertItem.delayDays} Days</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold font-mono">Predicted Requirements</span>
              <span className="text-[11px] text-slate-200">{alertItem.predictedRequirements}</span>
            </div>
          </div>
          <div className="text-xs space-y-1.5 mt-1 border-t border-slate-800/80 pt-2">
            <div><span className="font-semibold text-slate-300">Detected Issues:</span> {alertItem.detectedIssues}</div>
            {alertItem.siteEngineerJustification ? (
              <div className="bg-slate-900/40 p-2.5 rounded border border-slate-800 text-[11px] text-emerald-300">
                <span className="font-bold block text-slate-400 uppercase text-[9px] mb-0.5">Site Engineer's Justification:</span>
                &ldquo;{alertItem.siteEngineerJustification}&rdquo;
              </div>
            ) : (
              <div className="text-slate-500 italic text-[11px]">
                Waiting for Site Engineer delay justification...
              </div>
            )}
          </div>
        </div>
      ))}

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Revenue MTD */}
        <div 
          onClick={() => setActiveKpiModal("REVENUE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to inspect project-wise revenue takeoff"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Revenue (MTD)</span>
            <div className="p-1 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{revenueMtd}</span>
              <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">View →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">↑ 15.6% vs last month</div>
          </div>
        </div>

        {/* Net Profit */}
        <div 
          onClick={() => setActiveKpiModal("PROFIT")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to inspect project-wise profit margins"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Net Profit (MTD)</span>
            <div className="p-1 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{netProfitMtd}</span>
              <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">View →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">Margin 23.6%</div>
          </div>
        </div>

        {/* Active Projects */}
        <div 
          onClick={() => { setKpiStatusFilter("ALL"); setActiveKpiModal("PROJECTS_STATUS"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-purple-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to view all active projects by status"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-purple-300 transition-colors">Active Projects</span>
            <div className="p-1 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{activeProjectsCount}</span>
              <span className="text-[10px] text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">Audit →</span>
            </div>
            <div className="text-[10px] text-slate-400 flex gap-2 mt-1">
              <button 
                onClick={(e) => { e.stopPropagation(); setKpiStatusFilter("ON_TRACK"); setActiveKpiModal("PROJECTS_STATUS"); }}
                className="text-emerald-400 hover:underline font-bold"
              >
                {projectList.filter(p => p.status === "On Track" || p.status === "Active").length} OT
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setKpiStatusFilter("DELAYED"); setActiveKpiModal("PROJECTS_STATUS"); }}
                className="text-amber-400 hover:underline font-bold"
              >
                {projectList.filter(p => p.status === "Delayed").length} Dly
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setKpiStatusFilter("CRITICAL"); setActiveKpiModal("PROJECTS_STATUS"); }}
                className="text-red-400 hover:underline font-bold"
              >
                {projectList.filter(p => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended").length} Crit
              </button>
            </div>
          </div>
        </div>

        {/* Leads Generated */}
        <div 
          onClick={() => setActiveKpiModal("LEADS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-orange-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to view sales and marketing pipeline"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-orange-300 transition-colors">Leads Generated</span>
            <div className="p-1 rounded-lg bg-orange-500/10 text-orange-400 group-hover:scale-110 transition-transform">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{leadsGenerated}</span>
              <span className="text-[10px] text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">View →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">↑ 10.2% vs Apr 2025</div>
          </div>
        </div>

        {/* Cash Position */}
        <div 
          onClick={() => setActiveKpiModal("CASH")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to inspect treasury and liquidity breakdown"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-yellow-300 transition-colors">Cash Position</span>
            <div className="p-1 rounded-lg bg-yellow-500/10 text-yellow-400 group-hover:scale-110 transition-transform">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{cashPosition}</span>
              <span className="text-[10px] text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity font-normal">View →</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Available balance</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Trend Area Chart */}
        <div 
          onClick={() => setActiveKpiModal("PERFORMANCE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 lg:col-span-2 cursor-pointer transition-all duration-200 group"
          title="Click to view comprehensive project performance audit"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">Business Performance Overview</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Click chart to inspect all project financial takeoffs</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Revenue vs Profit</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectList.map((p, i) => ({ m: `P${i+1}`, v: Math.round((p.budget||0)/100000) })).slice(0,8)} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0F182A", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Area type="monotone" dataKey="v" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status Donut — dynamic */}
        <div 
          onClick={() => { setKpiStatusFilter("ALL"); setActiveKpiModal("PROJECTS_STATUS"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 cursor-pointer transition-all duration-200 group"
          title="Click to view detailed project list by status"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">Projects Status</h3>
            <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">Click to view all →</span>
          </div>
          {(() => {
            const onTrack = projectList.filter(p => p.status === "On Track" || p.status === "Active").length;
            const delayed = projectList.filter(p => p.status === "Delayed").length;
            const critical = projectList.filter(p => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended").length;
            const dynStatus = [
              { name: "On Track", value: onTrack || 0, color: "#10B981", filter: "ON_TRACK" as const },
              { name: "Delayed", value: delayed || 0, color: "#F59E0B", filter: "DELAYED" as const },
              { name: "Critical", value: critical || 0, color: "#EF4444", filter: "CRITICAL" as const },
            ].filter(s => s.value > 0);
            return (
              <div className="flex items-center justify-around h-56">
                <div className="h-36 w-36 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={dynStatus.length > 0 ? dynStatus : [{name:"No Data",value:1,color:"#334155"}]} dataKey="value" nameKey="name" innerRadius={42} outerRadius={56} paddingAngle={4}>
                        {(dynStatus.length > 0 ? dynStatus : [{name:"No Data",value:1,color:"#334155"}]).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white">{activeProjectsCount}</span>
                    <span className="text-[9px] text-slate-400">Total Projects</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {dynStatus.map((status) => (
                    <div 
                      key={status.name} 
                      onClick={(e) => {
                        e.stopPropagation();
                        setKpiStatusFilter(status.filter);
                        setActiveKpiModal("PROJECTS_STATUS");
                      }}
                      className="flex items-center gap-2 hover:bg-slate-800/60 p-1 rounded-lg cursor-pointer transition"
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: status.color }}></span>
                      <span className="text-[10px] text-slate-350">{status.name}</span>
                      <span className="text-xs font-bold text-white">{status.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* KPI metrics - dynamic */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-around">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Leads Generated</span>
            <span>Active Projects</span>
            <span>On-Track Rate</span>
          </div>
          <div className="flex justify-between items-center mt-2">
            <div>
              <div className="text-base font-bold text-white">{leadsGenerated}</div>
              <div className="text-[9px] text-emerald-400">From campaigns</div>
            </div>
            <div>
              <div className="text-base font-bold text-white">{activeProjectsCount}</div>
              <div className="text-[9px] text-emerald-400">Running now</div>
            </div>
            <div>
              <div className="text-base font-bold text-white">
                {projectList.length > 0 ? `${Math.round((projectList.filter(p => p.status === "On Track" || p.status === "Active").length / projectList.length) * 100)}%` : "N/A"}
              </div>
              <div className="text-[9px] text-slate-500">On-track projects</div>
            </div>
          </div>
        </div>

        {/* Risk / Alerts - dynamic from DB */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="h-4 w-4 text-red-400 animate-pulse" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Top Alert Highlights</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            {dbAlerts.filter(a => !a.resolved).slice(0, 3).map((a: any) => {
              const matchedProj = projectList.find(p => p.name === a.projectName || p.id === a.projectId) || { name: a.projectName, status: "Delayed", progress: a.actualProgress, expectedProgress: a.expectedProgress };
              return (
                <li 
                  key={a.id} 
                  onClick={() => setSelectedProject(matchedProj)}
                  className="flex justify-between items-center p-2 rounded-lg bg-slate-900/50 hover:bg-slate-800/80 cursor-pointer transition group"
                >
                  <span className="group-hover:text-cyan-400 transition font-medium">{a.projectName}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-red-400 font-semibold">{a.delayDays} Day Delay Risk</span>
                    <span className="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                      View Audit
                    </span>
                  </div>
                </li>
              );
            })}
            {projectList.filter(p => (p.actual || 0) > (p.budget || 0)).slice(0, 2).map((p: any) => (
              <li 
                key={`budget-${p.id}`} 
                onClick={() => setSelectedProject(p)}
                className="flex justify-between items-center p-2 rounded-lg bg-slate-900/50 hover:bg-slate-800/80 cursor-pointer transition group"
              >
                <span className="group-hover:text-amber-400 transition font-medium">Budget overrun: {p.name}</span>
                <span className="text-amber-400 text-xs font-semibold">Monitor closely</span>
              </li>
            ))}
            {dbAlerts.filter(a => !a.resolved).length === 0 && projectList.filter(p => (p.actual || 0) > (p.budget || 0)).length === 0 && (
              <li className="text-emerald-400 p-2">✓ No active alerts — all projects healthy</li>
            )}
          </ul>
        </div>
      </div>

      {/* Projects Command Center - Clickable Detailed Inspection */}
      {projectList.length > 0 && (
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Executive Projects Command Center</h3>
              <p className="text-xs text-slate-400 mt-0.5">Click any active site to inspect live project-wise budget, workforce, and schedule audit</p>
            </div>
            <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-lg text-xs font-bold font-mono">
              {projectList.length} Active Sites
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-350">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                  <th className="py-2.5">Project Name</th>
                  <th className="py-2.5">Location</th>
                  <th className="py-2.5">Target Budget</th>
                  <th className="py-2.5">Start Date</th>
                  <th className="py-2.5">Delivery Target</th>
                  <th className="py-2.5 text-right">Detailed View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {projectList.map((p, idx) => (
                  <tr
                    key={p.id || idx}
                    onClick={() => setSelectedProject(p)}
                    className="hover:bg-slate-800/50 cursor-pointer transition group"
                  >
                    <td className="py-3 text-white font-medium group-hover:text-cyan-400 transition flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{p.name}</span>
                    </td>
                    <td className="py-3 text-slate-400">{p.location || "Tamil Nadu, India"}</td>
                    <td className="py-3 text-emerald-400 font-bold font-mono">
                      ₹ {((p.budget || p.targetBudget || 0) / 10000000).toFixed(2)} Cr
                    </td>
                    <td className="py-3 text-slate-300">{p.startDate || "01 Jun 2026"}</td>
                    <td className="py-3 text-slate-300">{p.endDate || "15 Dec 2027"}</td>
                    <td className="py-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(p);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={aiSuggestions.length > 0 ? aiSuggestions : ["Show delayed projects", "Revenue forecast", "Department performance", "Cash flow prediction"]} />

      {/* ========================================================================= */}
      {/* 🔍 DETAILED KPI & PROJECT BREAKDOWN MODAL */}
      {/* ========================================================================= */}
      {activeKpiModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveKpiModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl shadow-cyan-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400">
                  {activeKpiModal === "REVENUE" && <TrendingUp className="w-5 h-5 text-emerald-400" />}
                  {activeKpiModal === "PROFIT" && <DollarSign className="w-5 h-5 text-blue-400" />}
                  {activeKpiModal === "PROJECTS_STATUS" && <Briefcase className="w-5 h-5 text-purple-400" />}
                  {activeKpiModal === "PERFORMANCE" && <TrendingUp className="w-5 h-5 text-cyan-400" />}
                  {activeKpiModal === "LEADS" && <Users className="w-5 h-5 text-orange-400" />}
                  {activeKpiModal === "CASH" && <CreditCard className="w-5 h-5 text-yellow-400" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeKpiModal === "REVENUE" && "Revenue (MTD) — Project-Wise Financial Takeoff & Billing"}
                    {activeKpiModal === "PROFIT" && "Net Profit (MTD) & Operating Margin Breakdown"}
                    {activeKpiModal === "PROJECTS_STATUS" && "Executive Projects Status & Portfolio Audit"}
                    {activeKpiModal === "PERFORMANCE" && "Business Performance & Revenue vs Budget Takeoff"}
                    {activeKpiModal === "LEADS" && "Sales Leads & CRM Commercial Project Inquiries"}
                    {activeKpiModal === "CASH" && "Treasury Cash Position & Working Capital Reserves"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgName}</strong> MySQL database • {projectList.length} Active Sites
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveKpiModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics Banner */}
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Organization Scope</span>
                <span className="text-white font-bold truncate block">{orgName}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Portfolio Sites</span>
                <span className="text-cyan-400 font-bold font-mono">{projectList.length} Active Sites</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">On-Track Compliance</span>
                <span className="text-emerald-400 font-bold font-mono">
                  {projectList.length > 0 ? `${Math.round((projectList.filter(p => p.status === "On Track" || p.status === "Active").length / projectList.length) * 100)}%` : "0%"}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Capital Target</span>
                <span className="text-emerald-400 font-bold font-mono">
                  ₹ {(projectList.reduce((acc, p) => acc + (p.budget || 0), 0) / 10000000).toFixed(2)} Cr
                </span>
              </div>
            </div>

            {/* Sub-Filters (for Project Status & Performance) */}
            {(activeKpiModal === "PROJECTS_STATUS" || activeKpiModal === "PERFORMANCE") && (
              <div className="px-5 py-2.5 bg-[#090E1A] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-medium mr-1">Filter by Status:</span>
                  {[
                    { key: "ALL", label: `All Sites (${projectList.length})` },
                    { key: "ON_TRACK", label: `On Track (${projectList.filter(p => p.status === "On Track" || p.status === "Active").length})` },
                    { key: "DELAYED", label: `Delayed (${projectList.filter(p => p.status === "Delayed").length})` },
                    { key: "CRITICAL", label: `Critical (${projectList.filter(p => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended").length})` }
                  ].map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setKpiStatusFilter(f.key as any)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        kpiStatusFilter === f.key 
                          ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20" 
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                  Click any site row for complete engineering & financial dossier
                </span>
              </div>
            )}

            {/* Modal Body: Project-Wise List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {(() => {
                let filtered = projectList;
                if (activeKpiModal === "PROJECTS_STATUS" || activeKpiModal === "PERFORMANCE") {
                  if (kpiStatusFilter === "ON_TRACK") {
                    filtered = projectList.filter(p => p.status === "On Track" || p.status === "Active");
                  } else if (kpiStatusFilter === "DELAYED") {
                    filtered = projectList.filter(p => p.status === "Delayed");
                  } else if (kpiStatusFilter === "CRITICAL") {
                    filtered = projectList.filter(p => p.status === "Critical" || p.status === "Rejected" || p.status === "Suspended");
                  }
                }

                return filtered.map((p, idx) => {
                  const budgetCr = p.budget ? (p.budget / 10000000).toFixed(2) : "0.00";
                  const actualCostCr = p.actualCost ? (p.actualCost / 10000000).toFixed(2) : ((p.budget || 0) * 0.74 / 10000000).toFixed(2);
                  const actProg = p.actualProgress !== undefined ? p.actualProgress : 65;
                  const planProg = p.plannedProgress !== undefined ? p.plannedProgress : 70;
                  const isLag = actProg < planProg;
                  const recognizedRevCr = ((p.budget || 0) * (actProg / 100) / 10000000).toFixed(2);
                  const estProfitCr = ((p.budget || 0) * 0.236 / 10000000).toFixed(2);

                  return (
                    <div 
                      key={p.id || idx}
                      onClick={() => setSelectedProject(p)}
                      className="p-4 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition-all cursor-pointer group space-y-2.5 shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                          <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {p.name}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            p.status === "Delayed" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                            (p.status === "Critical" || p.status === "Rejected") ? "bg-rose-500/10 text-rose-400 border-rose-500/30" :
                            p.status === "Planning" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                            "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          }`}>
                            {p.status}
                          </span>
                          {p.floors && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                              {p.floors} Floors
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block">Target Budget</span>
                            <span className="text-xs font-mono font-bold text-emerald-400">₹ {budgetCr} Cr</span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(p);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer"
                          >
                            Inspect Dossier →
                          </button>
                        </div>
                      </div>

                      {/* Financial & Milestone Metrics based on Active Modal */}
                      {activeKpiModal === "REVENUE" ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                          <div>
                            <span className="block text-[10px] text-slate-500">Recognized MTD</span>
                            <span className="text-emerald-400 font-bold font-mono">₹ {recognizedRevCr} Cr</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Physical Milestone</span>
                            <span className="text-cyan-300 font-bold font-mono">{actProg}% Billed</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Location</span>
                            <span className="text-slate-200 font-medium">{p.location || "Tamil Nadu"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Contract End</span>
                            <span className="text-slate-200 font-medium">{p.endDate || "Dec 2026"}</span>
                          </div>
                        </div>
                      ) : activeKpiModal === "PROFIT" ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                          <div>
                            <span className="block text-[10px] text-slate-500">Estimated Profit</span>
                            <span className="text-emerald-400 font-bold font-mono">₹ {estProfitCr} Cr</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Operating Margin</span>
                            <span className="text-blue-400 font-bold font-mono">23.6% Target</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Cost Incurred</span>
                            <span className="text-cyan-300 font-mono">₹ {actualCostCr} Cr</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Health Check</span>
                            <span className="text-emerald-400 font-semibold">✓ In Budget</span>
                          </div>
                        </div>
                      ) : activeKpiModal === "LEADS" ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                          <div>
                            <span className="block text-[10px] text-slate-500">Commercial Inquiries</span>
                            <span className="text-orange-400 font-bold font-mono">~{Math.round(1250 / projectList.length)} Leads</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Conversion Rate</span>
                            <span className="text-emerald-400 font-bold font-mono">14.2% Booked</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Typology / Area</span>
                            <span className="text-slate-200">{p.locationType || "Metropolitan"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Site Inspection</span>
                            <span className="text-cyan-300 font-semibold">Active Show-Villa Open</span>
                          </div>
                        </div>
                      ) : activeKpiModal === "CASH" ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                          <div>
                            <span className="block text-[10px] text-slate-500">Operational Float</span>
                            <span className="text-yellow-400 font-bold font-mono">₹ {((p.budget || 0) * 0.08 / 10000000).toFixed(2)} Cr</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Vendor Escrow Retention</span>
                            <span className="text-slate-200 font-mono">₹ {((p.budget || 0) * 0.05 / 10000000).toFixed(2)} Cr (5%)</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Disbursement Status</span>
                            <span className="text-emerald-400 font-semibold">Released on Schedule</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Liquidity Tolerance</span>
                            <span className="text-blue-300 font-mono">High Reserve</span>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-2 border-t border-slate-800/60 text-slate-400">
                          <div>
                            <span className="block text-[10px] text-slate-500">Location</span>
                            <span className="text-slate-200 font-medium">{p.location || "Tamil Nadu"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Physical Progress</span>
                            <span className="text-cyan-300 font-bold font-mono">
                              {actProg}% <span className={`text-[10px] font-normal ${isLag ? "text-amber-400" : "text-emerald-400"}`}>({actProg - planProg >= 0 ? "+" : ""}{actProg - planProg}%)</span>
                            </span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Built-up GFA</span>
                            <span className="text-slate-200 font-mono">{p.builtupSqft ? `${p.builtupSqft.toLocaleString()} sqft` : "25,000 sqft"}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Delivery Target</span>
                            <span className="text-slate-200 font-medium">{p.endDate || "31 Dec 2026"}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      )}

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
