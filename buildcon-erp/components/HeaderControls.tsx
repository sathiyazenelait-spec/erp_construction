"use client";
import React, { useEffect, useRef, useState } from "react";
import { Bell, Filter, X, CheckCheck, AlertCircle, Info } from "lucide-react";
import { getSession } from "@/lib/auth";

interface HeaderNotice {
  id: string;
  title: string;
  message: string;
  time: string;
  severity: "info" | "warning";
  read: boolean;
}

export function HeaderNotificationBell({ isSuperAdmin = false }: { isSuperAdmin?: boolean }) {
  const [open, setOpen] = useState(false);
  const [notices, setNotices] = useState<HeaderNotice[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const s = getSession();
      const orgId = s?.organizationId;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

      const collected: HeaderNotice[] = [];
      try {
        if (isSuperAdmin) {
          const res = await fetch("http://localhost:8081/api/forgot-password/superadmin/pending", { headers });
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data)) {
              data.slice(0, 6).forEach((item: any, idx: number) => {
                collected.push({
                  id: `sa-${item.id ?? idx}`,
                  title: "Password Reset Request",
                  message: `${item.email || item.username || "User"} requested a reset`,
                  time: item.requestedAt ? String(item.requestedAt).slice(0, 10) : "Pending",
                  severity: "warning",
                  read: false,
                });
              });
            }
          }
        } else if (orgId) {
          const [alertsRes, notifRes] = await Promise.allSettled([
            fetch(`http://localhost:8081/api/alerts/org/${orgId}`, { headers }),
            fetch(`http://localhost:8081/api/notifications/org/${orgId}`, { headers }),
          ]);

          if (alertsRes.status === "fulfilled" && alertsRes.value.ok) {
            const aData = await alertsRes.value.json();
            if (Array.isArray(aData)) {
              aData.slice(0, 5).forEach((a: any, idx: number) => {
                collected.push({
                  id: `al-${a.id ?? idx}`,
                  title: a.title || a.severity || "Project Alert",
                  message: a.message || a.description || "Operational alert",
                  time: a.createdAt ? String(a.createdAt).slice(0, 10) : "Recent",
                  severity: "warning",
                  read: false,
                });
              });
            }
          }

          if (notifRes.status === "fulfilled" && notifRes.value.ok) {
            const nData = await notifRes.value.json();
            const logs = Array.isArray(nData?.logs) ? nData.logs : Array.isArray(nData) ? nData : [];
            const sortedLogs = [...logs].sort((a: any, b: any) => {
              const aExp = a.templateName === "PLAN_EXPIRY_7_DAY_ALERT" ? 1 : 0;
              const bExp = b.templateName === "PLAN_EXPIRY_7_DAY_ALERT" ? 1 : 0;
              return bExp - aExp;
            });
            sortedLogs.slice(0, 6).forEach((n: any, idx: number) => {
              const isExpiry = n.templateName === "PLAN_EXPIRY_7_DAY_ALERT";
              collected.push({
                id: `nt-${n.id ?? idx}`,
                title: n.subject || n.channel || "Notification",
                message: n.messageContent || n.recipientName || "Dispatched update",
                time: n.sentAt ? String(n.sentAt).slice(0, 10) : "Recent",
                severity: isExpiry ? "warning" : "info",
                read: false,
              });
            });
          }
        }
      } catch {}

      if (active) setNotices(collected);
    };
    load();
    return () => {
      active = false;
    };
  }, [isSuperAdmin]);

  const unreadCount = notices.filter((n) => !n.read).length;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="relative p-2 rounded-lg bg-[#111C30] border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white transition"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold grid place-items-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-x-3 top-16 sm:inset-x-auto sm:absolute sm:right-0 sm:top-11 sm:w-80 bg-[#0E1726] border border-slate-700/80 rounded-2xl shadow-2xl p-3 z-[90] text-slate-200">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
            <span className="text-xs font-bold flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5 text-amber-400" />
              Notifications ({unreadCount} unread)
            </span>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() => setNotices((prev) => prev.map((n) => ({ ...n, read: true })))}
                  className="text-[10px] text-blue-400 hover:underline flex items-center gap-0.5"
                >
                  <CheckCheck className="h-3 w-3" /> Mark all read
                </button>
              )}
              <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto space-y-2">
            {notices.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                No notifications for this organization yet.
              </div>
            ) : (
              notices.map((n) => (
                <div
                  key={n.id}
                  onClick={() =>
                    setNotices((prev) => prev.map((it) => (it.id === n.id ? { ...it, read: true } : it)))
                  }
                  className={`p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                    n.read
                      ? "bg-slate-900/40 border-slate-800/60 opacity-70"
                      : "bg-slate-900/90 border-slate-700/80 hover:border-blue-500/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="font-semibold text-white flex items-center gap-1 truncate">
                      {n.severity === "warning" ? (
                        <AlertCircle className="h-3 w-3 text-amber-400 shrink-0" />
                      ) : (
                        <Info className="h-3 w-3 text-blue-400 shrink-0" />
                      )}
                      <span className="truncate">{n.title}</span>
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 line-clamp-2">{n.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function HeaderFilterButton() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("All");
  const [timeframe, setTimeframe] = useState("All Time");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const applyFilter = (nextStatus: string, nextTimeframe: string) => {
    setStatus(nextStatus);
    setTimeframe(nextTimeframe);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("erp-header-filter", { detail: { status: nextStatus, timeframe: nextTimeframe } })
      );
    }
    setOpen(false);
  };

  const active = status !== "All" || timeframe !== "All Time";

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`border rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition ${
          open || active
            ? "bg-blue-600/20 border-blue-500/50 text-blue-300"
            : "bg-[#111C30] border-slate-800 text-slate-300 hover:bg-slate-800"
        }`}
      >
        <Filter className="h-3.5 w-3.5 text-blue-400" />
        <span>Filter</span>
        {active && <span className="w-2 h-2 rounded-full bg-blue-400" />}
      </button>

      {open && (
        <div className="fixed inset-x-3 top-16 sm:inset-x-auto sm:absolute sm:right-0 sm:top-11 sm:w-64 bg-[#0E1726] border border-slate-700/80 rounded-2xl shadow-2xl p-4 z-[90] text-slate-200 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-bold flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-blue-400" /> Global Filter
            </span>
            <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Delayed">Delayed</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Timeframe</label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
            >
              <option value="All Time">All Time</option>
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => applyFilter("All", "All Time")}
              className="text-[11px] text-slate-400 hover:text-white"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => applyFilter(status, timeframe)}
              className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
