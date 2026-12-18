"use client";
import React, { useEffect, useState } from "react";
import { Building2, CheckCircle2, RefreshCw, X } from "lucide-react";
import { getOrgAdminHeaders, getOrgAdminOrgId } from "@/lib/orgAdminApi";

export default function OrgAdminSitesPage() {
  const [orgId, setOrgId] = useState<number>(1);
  const [sites, setSites] = useState<any[]>([]);
  const [siteLogs, setSiteLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [editingSite, setEditingSite] = useState<any | null>(null);
  const [siteStatus, setSiteStatus] = useState("Active");
  const [siteProgress, setSiteProgress] = useState("0");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadSites = async (currentOrgId: number) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/org-admin/sites/org/${currentOrgId}`, {
        headers: getOrgAdminHeaders(),
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setSites(Array.isArray(data.projects) ? data.projects : []);
        setSiteLogs(Array.isArray(data.siteLogs) ? data.siteLogs : []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = getOrgAdminOrgId();
    setOrgId(id);
    loadSites(id);
  }, []);

  const handleSaveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSite) return;
    const res = await fetch(`http://localhost:8081/api/org-admin/sites/${editingSite.id}/status`, {
      method: "PUT",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ status: siteStatus, actualProgress: Number(siteProgress) }),
    });
    if (res.ok) {
      const updated = await res.json();
      setSites((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      setEditingSite(null);
      showToast(`Site "${updated.name}" updated`);
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-red-400">Organization Admin</div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2 mt-0.5">
            <Building2 className="h-6 w-6 text-emerald-400" /> Site Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Monitor live project progress, update site statuses, and inspect daily site logs.
          </p>
        </div>
        <button
          onClick={() => loadSites(orgId)}
          className="px-3.5 py-2 rounded-xl bg-[#0e1628] border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <section className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {sites.map((s) => (
            <div key={s.id} className="bg-[#080d18] border border-slate-800 rounded-xl p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-white">{s.name}</div>
                  <div className="text-[11px] text-slate-400">{s.location || "Site Location"}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  s.status === "Delayed" ? "bg-red-500/20 text-red-300" : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  {s.status}
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-red-600 to-emerald-500 h-2" style={{ width: `${s.actualProgress ?? 0}%` }} />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Progress: <strong className="text-white">{s.actualProgress ?? 0}%</strong></span>
                <button
                  onClick={() => {
                    setEditingSite(s);
                    setSiteStatus(s.status || "Active");
                    setSiteProgress(String(s.actualProgress ?? 0));
                  }}
                  className="text-red-400 hover:text-red-300 font-semibold"
                >
                  Update Site
                </button>
              </div>
            </div>
          ))}
        </div>

        {siteLogs.length > 0 && (
          <div className="pt-4 border-t border-slate-800">
            <div className="text-xs font-semibold text-slate-300 mb-2">Recent Site Logs ({siteLogs.length})</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {siteLogs.slice(0, 8).map((l: any) => (
                <div key={l.id} className="bg-[#080d18] border border-slate-800/70 rounded-xl px-3.5 py-2.5 text-xs flex justify-between items-center gap-2">
                  <div className="min-w-0">
                    <div className="text-white font-semibold truncate">{l.projectName || "Site"} ({l.dsrReference || "DSR"})</div>
                    <div className="text-[11px] text-slate-400 truncate">
                      By {l.senderName || "Site Engineer"} ({l.senderRole || "Engineer"}) · {l.reportDate || ""}
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-300 shrink-0 text-right">
                    {l.weatherCondition || "Clear"} • {l.workersOnProject ?? 0} workers • <strong className="text-emerald-400">{l.actualProgress ?? 0}%</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {editingSite && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form onSubmit={handleSaveSite} className="bg-[#0e1628] border border-slate-700 rounded-2xl p-6 w-full max-w-sm space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white">Update Site: {editingSite.name}</h3>
              <button type="button" onClick={() => setEditingSite(null)}><X className="h-4 w-4 text-slate-400" /></button>
            </div>
            <div>
              <label className="text-[11px] text-slate-400">Site Status</label>
              <select value={siteStatus} onChange={(e) => setSiteStatus(e.target.value)} className="w-full mt-1 bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white">
                <option value="Active">Active</option>
                <option value="Delayed">Delayed</option>
                <option value="Planning">Planning</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-slate-400">Completion Progress (%)</label>
              <input type="number" min="0" max="100" value={siteProgress} onChange={(e) => setSiteProgress(e.target.value)} className="w-full mt-1 bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold">Save Site Progress</button>
          </form>
        </div>
      )}
    </div>
  );
}
