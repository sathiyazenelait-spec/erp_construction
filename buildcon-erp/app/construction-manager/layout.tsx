"use client";
import React, { useEffect, useState, useRef } from "react";
import AuthGuard from "@/components/AuthGuard";
import { usePathname, useRouter } from "next/navigation";
import LinkComponent from "next/link";
import {
  LayoutDashboard, Wrench, Calendar, Bell, LogOut, Building2,
  TrendingUp, Eye, ShieldAlert, Users, Award, Hammer, HardDrive,
  FileCheck, ShieldCheck, ShoppingCart, Clock, ClipboardList, Bot, Settings,
  CheckCheck, X, AlertTriangle, AlertCircle, Info, ExternalLink
} from "lucide-react";
import { logout, getSession } from "@/lib/auth";
import { TimeGreeting } from "@/components/TimeGreeting";
import OrganizationLogo, { OrganizationName } from "@/components/OrganizationLogo";
import { HeaderFilterButton } from "@/components/HeaderControls";
import { fetchOrgCustomFeatures, isHrefAllowedForCustomOrg } from "@/lib/orgRolesHelper";

export default function ConstructionManagerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  // Dynamic states
  const [profileName, setProfileName] = useState("");
  const [avatarInitials, setAvatarInitials] = useState("");
  const [sidebarMenus, setSidebarMenus] = useState("");
  const [headerDate, setHeaderDate] = useState("Wednesday, 28 May 2025");
  const [loading, setLoading] = useState(true);

  const [tier, setTier] = useState<string>("");
  const [customFeatures, setCustomFeatures] = useState<string[] | null>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const loadNotifications = async (orgId: number, token: string | null) => {
    try {
      const res = await fetch(`http://localhost:8081/api/construction-manager/notifications/org/${orgId}`, {
        headers: token ? { "Authorization": `Bearer ${token}` } : {}
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setNotifications(data);
        }
      }
    } catch (err) {
      console.error("Error loading CM notifications:", err);
    }
  };

  const markNotificationRead = async (id: number) => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");

    fetchOrgCustomFeatures(orgId).then((cfg) => {
      if (cfg.subscriptionTier) setTier(cfg.subscriptionTier.toLowerCase());
      setCustomFeatures(cfg.customFeatures);
    });
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
    try {
      await fetch(`http://localhost:8081/api/construction-manager/notifications/${id}/read?orgId=${orgId}`, {
        method: "PUT",
        headers: token ? { "Authorization": `Bearer ${token}` } : {}
      });
    } catch (e) {
      console.error(e);
    }
  };

  const markAllNotificationsRead = async () => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");

    fetchOrgCustomFeatures(orgId).then((cfg) => {
      if (cfg.subscriptionTier) setTier(cfg.subscriptionTier.toLowerCase());
      setCustomFeatures(cfg.customFeatures);
    });
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    try {
      await fetch(`http://localhost:8081/api/construction-manager/notifications/mark-all-read/org/${orgId}`, {
        method: "PUT",
        headers: token ? { "Authorization": `Bearer ${token}` } : {}
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    const s = getSession();
    if (s) {
      setName(s.name);
      setRole(s.role);
    }
    setTier((localStorage.getItem("selected_login_tier") || "Enterprise").toLowerCase());
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");

    fetchOrgCustomFeatures(orgId).then((cfg) => {
      if (cfg.subscriptionTier) setTier(cfg.subscriptionTier.toLowerCase());
      setCustomFeatures(cfg.customFeatures);
    });

    loadNotifications(orgId, token);

    fetch(`http://localhost:8081/api/construction-manager/dashboard/org/${orgId}`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((d) => {
        setProfileName(d.profileName || s?.name || "Karthik R.");
        setAvatarInitials(d.avatarInitials || "KR");
        setSidebarMenus(d.sidebar_menus || "");
        if (d.header_date) {
          setHeaderDate(d.header_date);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading CM layout configurations:", err);
        setProfileName(s?.name || "Karthik R.");
        setAvatarInitials("KR");
        setLoading(false);
      });
  }, []);

  const getSidebarIcon = (name: string) => {
    switch (name) {
      case "Dashboard": return <LayoutDashboard className="h-4 w-4" />;
      case "Project Progress": return <TrendingUp className="h-4 w-4" />;
      case "Site Monitoring": return <Eye className="h-4 w-4" />;
      case "Resource Management": return <Users className="h-4 w-4" />;
      case "Labour Productivity": return <Award className="h-4 w-4" />;
      case "Material Tracking": return <Hammer className="h-4 w-4" />;
      case "Equipment Monitoring": return <HardDrive className="h-4 w-4" />;
      case "Quality Control": return <FileCheck className="h-4 w-4" />;
      case "Safety Center": return <ShieldCheck className="h-4 w-4" />;
      case "Procurement": return <ShoppingCart className="h-4 w-4" />;
      case "Delay Management": return <Clock className="h-4 w-4" />;
      case "Daily Site Reports": return <ClipboardList className="h-4 w-4" />;
      case "AI Construction Assistant": return <Bot className="h-4 w-4" />;
      case "Settings": return <Settings className="h-4 w-4" />;
      default: return <ClipboardList className="h-4 w-4" />;
    }
  };

  const getSidebarHref = (name: string) => {
    switch (name) {
      case "Dashboard": return "/construction-manager";
      case "Project Progress": return "/construction-manager/project-progress";
      case "Site Monitoring": return "/construction-manager/site-monitoring";
      case "Resource Management": return "/construction-manager/resource-management";
      case "Labour Productivity": return "/construction-manager/labour-productivity";
      case "Material Tracking": return "/construction-manager/material-tracking";
      case "Equipment Monitoring": return "/construction-manager/equipment-monitoring";
      case "Quality Control": return "/construction-manager/quality-control";
      case "Safety Center": return "/construction-manager/safety-center";
      case "Procurement": return "/construction-manager/procurement";
      case "Delay Management": return "/construction-manager/delay-management";
      case "Daily Site Reports": return "/construction-manager/daily-site-reports";
      case "AI Construction Assistant": return "/construction-manager/ai";
      case "Settings": return "/construction-manager/settings";
      default: return "/construction-manager";
    }
  };

  const sidebarList = sidebarMenus
    ? sidebarMenus.split("|").map((n) => n.trim()).filter(Boolean)
    : [
        "Dashboard",
        "Project Progress",
        "Site Monitoring",
        "Resource Management",
        "Labour Productivity",
        "Material Tracking",
        "Equipment Monitoring",
        "Quality Control",
        "Safety Center",
        "Procurement",
        "Delay Management",
        "Daily Site Reports",
        "AI Construction Assistant",
        "Settings"
      ];

  const visibleSidebarList = sidebarList.filter(item => {
    const isAi = item.toLowerCase().includes("ai");
    if (isAi && tier === "growth") return false;
    return isHrefAllowedForCustomOrg(getSidebarHref(item), tier, customFeatures);
  });

  const isLinkActive = (href: string) => {
    if (href === "/construction-manager") {
      return pathname === "/construction-manager";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0A1120] text-slate-350 text-sm">
        Loading Site Infrastructure...
      </div>
    );
  }

  return (
    <AuthGuard role="construction-manager">
      <div className="flex bg-[#0A1120] text-slate-100 min-h-screen">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-[#0F182A] border-r border-slate-800 flex flex-col justify-between">
          <div>
            <div className="p-5 border-b border-slate-800 flex items-center gap-3">
              <OrganizationLogo />
              <div>
                <div className="font-bold text-white tracking-wide"><OrganizationName fallback="BuildWell" /></div>
                <div className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">Enterprise ERP</div>
              </div>
            </div>

            <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
              {visibleSidebarList.map((item) => {
                const href = getSidebarHref(item);
                const active = isLinkActive(href);
                const isDelayItem = item === "Delay Management";
                return (
                  <LinkComponent
                    key={item}
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {getSidebarIcon(item)}
                    <span className="flex-1">{item}</span>
                    {isDelayItem ? <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-rose-500 text-white">3</span> : null}
                  </LinkComponent>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-slate-800 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-amber-600/20 text-amber-400 border border-amber-500/30 grid place-items-center text-sm font-bold shadow-inner">
              {avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{profileName}</div>
              <div className="text-[11px] text-slate-400 font-medium capitalize truncate">Construction Manager</div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/login/manager");
              }}
              className="p-1.5 rounded-md text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* TopBar */}
          <header className="bg-[#0F182A]/50 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center gap-4">
            <div className="flex-1">
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <TimeGreeting />, {profileName} <span className="animate-pulse">👋</span>
              </h1>
              <p className="text-xs text-slate-400">Site Operations, Machinery Deployments, and Productivity command.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-[#111C30] border border-slate-850 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-amber-400" />
                {headerDate}
              </div>
              <HeaderFilterButton />
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`relative p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                    showNotifications
                      ? "bg-slate-800 border-amber-500/50 text-white ring-2 ring-amber-500/20"
                      : "bg-[#111C30] border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                  aria-label="Site Notifications & Alerts"
                >
                  <Bell className="h-4 w-4" />
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-slate-950 ring-2 ring-[#0F182A] animate-pulse">
                      {notifications.filter((n) => n.unread).length}
                    </span>
                  )}
                </button>

                {/* Dropdown Notification Menu */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0B132B] border border-amber-500/30 shadow-2xl shadow-amber-950/60 p-4 z-50 animate-fadeIn text-slate-100">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                          <Bell className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white tracking-wide">Site & Quality Alerts</h4>
                          <span className="text-[10px] text-amber-400 font-mono">
                            {notifications.filter((n) => n.unread).length} Unread • BuildWell Constructions
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={markAllNotificationsRead}
                          className="text-[10px] text-amber-400 hover:text-amber-300 font-medium underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                        <button
                          onClick={() => setShowNotifications(false)}
                          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1 divide-y divide-slate-800/60">
                      {notifications.length === 0 ? (
                        <div className="py-8 text-center text-xs text-slate-500">
                          No pending site notifications. All sites operating nominally.
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => {
                              markNotificationRead(n.id);
                              setShowNotifications(false);
                              if (n.href) router.push(n.href);
                            }}
                            className={`pt-2.5 pb-2 px-2.5 rounded-xl transition cursor-pointer flex items-start gap-2.5 group ${
                              n.unread ? "bg-slate-800/50 hover:bg-slate-800/80" : "hover:bg-slate-800/30 opacity-80 hover:opacity-100"
                            }`}
                          >
                            <div className="mt-0.5 shrink-0">
                              {n.priority === "CRITICAL" ? (
                                <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
                                  <AlertCircle className="w-3.5 h-3.5" />
                                </div>
                              ) : n.priority === "HIGH" ? (
                                <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
                                  <AlertTriangle className="w-3.5 h-3.5" />
                                </div>
                              ) : (
                                <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                  <Info className="w-3.5 h-3.5" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1 mb-0.5">
                                <span className={`text-[11px] font-bold truncate ${n.unread ? "text-amber-200" : "text-white"}`}>
                                  {n.title}
                                </span>
                                <span className="text-[9px] text-slate-400 shrink-0 font-mono">{n.time}</span>
                              </div>
                              <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed mb-1.5">
                                {n.message}
                              </p>
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="text-[10px] font-semibold text-amber-400/90 truncate max-w-[200px]">
                                  {n.senderRole || "Site Management"}
                                </span>
                                <span className="inline-flex items-center gap-1 text-slate-400 group-hover:text-amber-400 transition font-mono text-[9px]">
                                  View <ExternalLink className="w-2.5 h-2.5" />
                                </span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="pt-2.5 mt-2 border-t border-slate-800/80 text-center">
                      <button
                        onClick={() => {
                          setShowNotifications(false);
                          router.push("/construction-manager/quality-control");
                        }}
                        className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold inline-flex items-center gap-1.5"
                      >
                        Open Site Audit Center →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Children Dashboard Content */}
          <main className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0A1120]">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
