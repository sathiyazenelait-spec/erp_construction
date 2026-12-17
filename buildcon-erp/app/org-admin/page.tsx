"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  ClipboardCheck,
  Crown,
  MessageSquareWarning,
  RefreshCw,
} from "lucide-react";
import { fetchOrgCustomFeatures } from "@/lib/orgRolesHelper";
import { HeaderNotificationBell } from "@/components/HeaderControls";
import { getOrgAdminHeaders, getOrgAdminOrgId, isAdminFeatureAllowed } from "@/lib/orgAdminApi";

export default function OrgAdminOverviewPage() {
  const [orgId, setOrgId] = useState<number>(1);
  const [tier, setTier] = useState<string>("Enterprise");
  const [customFeatures, setCustomFeatures] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<any>({});
  const [orgDetails, setOrgDetails] = useState<any>(null);

  const loadOverview = async (currentOrgId: number) => {
    setLoading(true);
    try {
      const headers = getOrgAdminHeaders();
      const [dashRes, orgRes, cfg] = await Promise.all([
        fetch(`http://localhost:8081/api/org-admin/dashboard/org/${currentOrgId}`, { headers, cache: "no-store" }),
        fetch(`http://localhost:8081/api/organizations/${currentOrgId}`, { headers, cache: "no-store" }),
        fetchOrgCustomFeatures(currentOrgId),
      ]);
      if (dashRes.ok) setDashboard(await dashRes.json());
      if (orgRes.ok) setOrgDetails(await orgRes.json());
      if (cfg.subscriptionTier) setTier(cfg.subscriptionTier);
      setCustomFeatures(cfg.customFeatures);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = getOrgAdminOrgId();
    setOrgId(id);
    loadOverview(id);
  }, []);

  const currentTier = orgDetails?.subscriptionTier || tier || "Enterprise";
  const expiryDateObj = orgDetails?.subscriptionExpiresAt ? new Date(orgDetails.subscriptionExpiresAt + "T23:59:59") : null;
  const isExpired = expiryDateObj ? expiryDateObj.getTime() < Date.now() : false;
  const formattedExpiry = expiryDateObj
    ? expiryDateObj.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    : "Active Cycle";

  const modules = [
    {
      href: "/org-admin/sites",
      title: "Site Management",
      featureName: "Site Management",
      minTier: "growth" as const,
      desc: "Manage project progress percentages, active/delayed site status, and daily site logs.",
      stat: `${dashboard.activeSites ?? 0} Sites`,
      icon: <Building2 className="h-5 w-5 text-emerald-400" />,
    },
    {
      href: "/org-admin/attendance",
      title: "Labour Attendance",
      featureName: "Labour Attendance",
      minTier: "growth" as const,
      desc: "Record daily labour rosters, shifts, trades, and Present / Half-Day / Absent status.",
      stat: `${dashboard.presentLabour ?? 0} / ${dashboard.totalAttendanceRecords ?? 0} Present`,
      icon: <ClipboardCheck className="h-5 w-5 text-blue-400" />,
    },
    {
      href: "/org-admin/appointments",
      title: "Client Appointments",
      featureName: "Client Appointments",
      minTier: "premium" as const,
      desc: "Review incoming client site-visit requests and approve, reject, or complete bookings.",
      stat: `${dashboard.pendingAppointments ?? 0} Pending`,
      icon: <CalendarClock className="h-5 w-5 text-amber-400" />,
    },
    {
      href: "/org-admin/complaints",
      title: "Complaint & Feedback",
      featureName: "Complaint & Feedback",
      minTier: "premium" as const,
      desc: "Log, filter, and respond to client, vendor, and site workforce complaints.",
      stat: `${dashboard.openComplaints ?? 0} Open`,
      icon: <MessageSquareWarning className="h-5 w-5 text-red-400" />,
    },
    {
      href: "/org-admin/subscription",
      title: "Subscription & Upgrade",
      featureName: "Subscription & Upgrade",
      minTier: "growth" as const,
      desc: "View plan expiry, pay via Super Admin UPI QR, and track UTR verification status.",
      stat: `${currentTier} • ${formattedExpiry}`,
      icon: <Crown className="h-5 w-5 text-amber-400" />,
    },
  ].filter((m) => isAdminFeatureAllowed(m.featureName, m.minTier, currentTier, customFeatures));

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-red-400">
            Organization Admin Command · {dashboard.orgName || "Zenelait ERP"}
          </div>
          <h1 className="text-2xl font-bold text-white mt-0.5">Admin Overview</h1>
          <p className="text-xs text-slate-400 mt-1">
            Plan-governed workspace ({currentTier} Tier) synced live with MySQL
          </p>
        </div>

        <div className="flex items-center gap-3">
          <HeaderNotificationBell />
          <button
            onClick={() => loadOverview(orgId)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <Link
            href="/org-admin/subscription"
            className="bg-[#0e1628] border border-slate-800 hover:border-red-500/40 rounded-xl px-4 py-2 flex items-center gap-3 transition"
          >
            <Crown className="h-5 w-5 text-amber-400" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Plan &amp; Expiry</div>
              <div className="text-xs font-bold text-white">
                {currentTier} • <span className={isExpired ? "text-red-400" : "text-emerald-400"}>{formattedExpiry}</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0e1628] border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold">Active Sites</div>
          <div className="text-2xl font-bold text-white mt-1">{dashboard.activeSites ?? 0}</div>
          <div className="text-[11px] text-emerald-400 mt-1">Synced from Projects</div>
        </div>
        <div className="bg-[#0e1628] border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold">Labour Attendance</div>
          <div className="text-2xl font-bold text-white mt-1">{dashboard.presentLabour ?? 0} / {dashboard.totalAttendanceRecords ?? 0}</div>
          <div className="text-[11px] text-blue-400 mt-1">Present today</div>
        </div>
        <div className="bg-[#0e1628] border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold">Pending Appointments</div>
          <div className="text-2xl font-bold text-amber-400 mt-1">{dashboard.pendingAppointments ?? 0}</div>
          <div className="text-[11px] text-slate-400 mt-1">{dashboard.totalAppointments ?? 0} total bookings</div>
        </div>
        <div className="bg-[#0e1628] border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold">Open Complaints</div>
          <div className="text-2xl font-bold text-red-400 mt-1">{dashboard.openComplaints ?? 0}</div>
          <div className="text-[11px] text-slate-400 mt-1">{dashboard.totalComplaints ?? 0} total tickets</div>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Admin Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="group bg-[#0e1628] border border-slate-800 hover:border-red-500/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                    {m.icon}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-200">
                    {m.stat}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-red-400 transition">{m.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 group-hover:translate-x-1 transition-transform">
                Open Module <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
