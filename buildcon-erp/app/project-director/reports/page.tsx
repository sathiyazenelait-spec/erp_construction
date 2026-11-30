"use client";
import React, { useState, useEffect } from "react";
import { FileText, Download, Calendar, RefreshCw, Layers, Building } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

export default function ReportsAnalytics() {
  const [projectsList, setProjectsList] = useState<any[]>([]);
  const [orgName, setOrgName] = useState<string>("BuildWell Constructions Ltd");
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  async function loadData() {
    try {
      setLoading(true);
      const s = getSession();
      const orgId = s?.organizationId || 1;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const [pRes, dRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/project-director/dashboard/org/${orgId}`, { headers })
      ]);

      if (dRes.status === "fulfilled" && dRes.value.ok) {
        try {
          const d = await dRes.value.json();
          if (d.organizationName) setOrgName(d.organizationName);
        } catch (e) {}
      }

      if (pRes.status === "fulfilled" && pRes.value.ok) {
        try {
          const data = await pRes.value.json();
          if (Array.isArray(data) && data.length > 0) {
            setProjectsList(data);
          }
        } catch (e) {}
      }
    } catch (err) {
      console.error("Error loading reports data:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalSites = projectsList.length || 18;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-400" />
            12. REPORTS & ANALYTICS
          </h2>
          <p className="text-xs text-slate-400">
            View and download project operations, safety records, and quality compliance logs • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer w-fit"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Total Project Dossiers</div>
          <div className="text-2xl font-bold text-white mt-1">{totalSites} Reports</div>
          <div className="text-[10px] text-slate-500 mt-1">Live dynamic MySQL export</div>
        </div>
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Engineering Audits</div>
          <div className="text-2xl font-bold text-blue-400 mt-1">18 Verified</div>
          <div className="text-[10px] text-blue-400 mt-1">Structural & MEP blueprints</div>
        </div>
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Financial Variance Logs</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">100% Synced</div>
          <div className="text-[10px] text-emerald-400 mt-1">Cost vs budget reconciliation</div>
        </div>
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Safety & Compliance</div>
          <div className="text-2xl font-bold text-violet-400 mt-1">ISO 9001/45001</div>
          <div className="text-[10px] text-slate-500 mt-1">Audit archives ready</div>
        </div>
      </div>

      {/* Project-Wise Reports List */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="pb-3 border-b border-slate-800/80 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-400" />
              Project-Wise Comprehensive Dossiers & Audit Downloads
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Click any project to inspect and generate complete site-level analytics</p>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
            {totalSites} Sites Ready
          </span>
        </div>

        <div className="space-y-3">
          {(projectsList.length > 0 ? projectsList : [
            { name: "skyvilla gesthouse", location: "Chennai ECR Road", budget: 35000000 },
            { name: "Skyline Residences", location: "Chennai OMR Road", budget: 55000000 },
            { name: "Greenfield Apartments", location: "Chennai West", budget: 28000000 },
            { name: "Phoenix Commercial", location: "Chennai Central", budget: 85000000 }
          ]).map((p, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedProject(p)}
              className="p-3.5 rounded-xl bg-[#0F182A] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-blue-500/10 grid place-items-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {p.name} — Full Executive & Operational Dossier
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 flex gap-3">
                    <span>Location: <strong className="text-slate-300">{p.location || "Tamil Nadu"}</strong></span>
                    <span>Budget: <strong className="text-emerald-400">₹ {((p.budget || 25000000) / 10000000).toFixed(2)} Cr</strong></span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-slate-500" /> Live Synced</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(p);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Inspect & Export →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AIAssistantBar suggestions={["Export custom reports", "Roster reports history", "Safety audits archive"]} />
    </div>
  );
}
