"use client";
import React, { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { usePathname, useRouter } from "next/navigation";
import LinkComponent from "next/link";
import {
  LayoutDashboard, FileText, Briefcase, BarChart3, Wallet, TrendingUp, Users, Heart,
  ShieldCheck, AlertTriangle, Inbox, Bot, Target, LineChart as LineIcon, Settings,
  Crown, LogOut, Building2, Bell, Calendar, Filter, Plus, Sparkles, Send, MessageSquare,
  KeyRound, Check, X, CheckCircle2, ChevronRight, SlidersHorizontal, ExternalLink, Clock,
  ShieldAlert, RefreshCw
} from "lucide-react";
import { logout, getSession } from "@/lib/auth";
import { TimeGreeting } from "@/components/TimeGreeting";
import OrganizationLogo from "@/components/OrganizationLogo";
import { fetchOrgCustomFeatures, isHrefAllowedForCustomOrg } from "@/lib/orgRolesHelper";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export default function ChairmanLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [tier, setTier] = useState("Enterprise");
  const [customFeatures, setCustomFeatures] = useState<string[] | null>(null);

  // Dynamic states
  const [profileName, setProfileName] = useState("");
  const [avatarInitials, setAvatarInitials] = useState("");
  const [sidebarMenus, setSidebarMenus] = useState("");
  const [headerDate, setHeaderDate] = useState("Wednesday, 28 May 2025");
  const [loading, setLoading] = useState(true);
  const [brandName, setBrandName] = useState("Zenelait ERP");

  // TopBar Dropdowns & Filter State
  const [showFilter, setShowFilter] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickAction, setShowQuickAction] = useState(false);
  const [notifications, setNotifications] = useState<
    Array<{
      id: string;
      title: string;
      desc: string;
      time: string;
      type: string;
      href: string;
      unread: boolean;
    }>
  >([]);
  const [filterState, setFilterState] = useState({
    status: "All",
    priority: "All",
    timeframe: "All"
  });

  useEffect(() => {
    const updateSessionData = () => {
      const s = getSession();
      if (s) {
        setName(s.name);
        setRole(s.role);
      }
      const savedOrg = localStorage.getItem("selected_login_org");
      if (savedOrg) {
        setBrandName(savedOrg);
      }
      const orgId = s?.organizationId || 1;
      const token = localStorage.getItem("buildcon_token");
      fetchOrgCustomFeatures(orgId).then((cfg) => {
        if (cfg.subscriptionTier) setTier(cfg.subscriptionTier);
        setCustomFeatures(cfg.customFeatures);
      });
      fetch(`http://localhost:8081/api/chairman/dashboard/org/${orgId}`, {
        headers: { "Authorization": `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((d) => {
          const userProfileName =
            s?.email ||
            s?.name ||
            (d.profileName && d.profileName !== "Chairman User" && d.profileName !== "Chairman"
              ? d.profileName
              : "Chairman");
          setProfileName(userProfileName);
          const initials = userProfileName.split(/[\s@]+/).filter(Boolean).map((n: string) => n[0]).join("").toUpperCase().substring(0, 2);
          setAvatarInitials(d.avatarInitials || initials || "CH");
          setSidebarMenus(d.sidebar_menus || "");
          if (d.header_date) {
            setHeaderDate(d.header_date);
          }
          const t = d.subscriptionTier || localStorage.getItem("selected_login_tier") || "Enterprise";
          setTier(t);
          localStorage.setItem("selected_login_tier", t);
          if (d.trialExpired) {
            const s = getSession();
            if (s) {
              s.trialExpired = true;
              localStorage.setItem("buildcon_session", JSON.stringify(s));
            }
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error loading Chairman layout configurations:", err);
          const fallbackName = s?.name || "Chairman";
          setProfileName(fallbackName);
          const initials = fallbackName.split(" ").map((n: string) => n[0]).join("").toUpperCase().substring(0, 2);
          setAvatarInitials(initials || "CH");
          const t = localStorage.getItem("selected_login_tier") || "Enterprise";
          setTier(t);
          setLoading(false);
        });

      // Dynamically load real pending notifications from approvals API, plan expiry notifications & localStorage
      Promise.all([
        fetch(`http://localhost:8081/api/chairman/approvals/org/${orgId}`, {
          headers: token ? { "Authorization": `Bearer ${token}` } : {}
        }).then((r) => (r.ok ? r.json() : [])).catch(() => []),
        fetch(`http://localhost:8081/api/notifications/org/${orgId}`, {
          headers: token ? { "Authorization": `Bearer ${token}` } : {}
        }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ])
        .then(([appData, notifData]: [any[], any]) => {
          const localStr = localStorage.getItem(`chairman_approvals_org_${orgId}`);
          let localList: any[] = [];
          if (localStr) {
            try { localList = JSON.parse(localStr); } catch (e) {}
          }
          const safeApp = Array.isArray(appData) ? appData : [];
          const combined = [...safeApp, ...localList.filter((l: any) => !safeApp.some((a: any) => a.id === l.id))];
          const pending = combined.filter((a: any) => a.status === "Pending");

          const expiryLogs = Array.isArray(notifData?.logs)
            ? notifData.logs.filter(
                (n: any) =>
                  n.templateName === "PLAN_EXPIRY_7_DAY_ALERT" &&
                  (!n.metadataJson || n.metadataJson.includes("CHAIRMAN") || n.recipientName === "Chairman")
              )
            : [];

          const expiryNotifs = expiryLogs.slice(0, 2).map((n: any, idx: number) => ({
            id: `exp-notif-${n.id || idx}`,
            title: n.subject || "Plan Expiring This Week",
            desc: n.messageContent || "Your organization subscription plan expires this week.",
            time: n.sentAt ? String(n.sentAt).slice(0, 10) : "Urgent",
            type: "subscription",
            href: "/chairman/subscription",
            unread: true,
          }));

          const dynamicNotifs = pending.slice(0, 6).map((item: any, idx: number) => {
            const is3d = item.type === "3D_MODEL" || (item.details && item.details.toLowerCase().includes("3d"));
            const parts = (item.details || "").split("(");
            const cleanTitle = parts[0]?.trim() || item.details;
            return {
              id: `notif-${item.id || idx}`,
              title: is3d ? "New 3D Architectural Model Received" : `Pending ${item.type || "PO"} Approval`,
              desc: `${cleanTitle} (${item.amount || "₹ 0.0"}) awaiting Chairman sign-off.`,
              time: item.date || "Just now",
              type: is3d ? "3d" : (item.type?.toLowerCase() || "po"),
              href: "/chairman/approvals",
              unread: true
            };
          });

          const merged = [...expiryNotifs, ...dynamicNotifs];
          if (merged.length > 0) {
            setNotifications(merged);
          }
        })
        .catch(() => {});
    };
    updateSessionData();
    window.addEventListener("storage", updateSessionData);
    window.addEventListener("chairman_approvals_updated", updateSessionData);
    return () => {
      window.removeEventListener("storage", updateSessionData);
      window.removeEventListener("chairman_approvals_updated", updateSessionData);
    };
  }, []);

  const getSidebarIcon = (menuName: string) => {
    switch (menuName) {
      case "Dashboard":
      case "Executive Summary": return <LayoutDashboard className="h-4 w-4" />;
      case "Company Portfolio": return <Briefcase className="h-4 w-4" />;
      case "Financial Command":
      case "Financial Snapshot": return <Wallet className="h-4 w-4" />;
      case "Sales & Opportunities":
      case "Sales Pipeline": return <TrendingUp className="h-4 w-4" />;
      case "Client Insights":
      case "Client Directory": return <Heart className="h-4 w-4" />;
      case "Workforce Overview":
      case "Workforce Analysis": return <Users className="h-4 w-4" />;
      case "Safety Center":
      case "Safety Audits": return <ShieldCheck className="h-4 w-4" />;
      case "Approval Center":
      case "Board Approvals": return <Inbox className="h-4 w-4" />;
      case "Board Reports": return <FileText className="h-4 w-4" />;
      case "AI Executive Assistant": return <Bot className="h-4 w-4" />;
      case "Strategic Planning":
      case "Strategy Sandbox": return <Target className="h-4 w-4" />;
      case "Investment Tracker": return <LineIcon className="h-4 w-4" />;
      case "Subscription Package":
      case "Subscription": return <Crown className="h-4 w-4" />;
      case "Settings":
      case "System Settings": return <Settings className="h-4 w-4" />;
      case "Communication & Tickets": return <MessageSquare className="h-4 w-4" />;
      case "Forgot Passwords": return <KeyRound className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getSidebarHref = (menuName: string) => {
    switch (menuName) {
      case "Dashboard":
      case "Executive Summary": return "/chairman";
      case "Company Portfolio": return "/chairman/portfolio";
      case "Financial Command":
      case "Financial Snapshot": return "/chairman/financial";
      case "Sales & Opportunities":
      case "Sales Pipeline": return "/chairman/sales";
      case "Client Insights":
      case "Client Directory": return "/chairman/clients";
      case "Workforce Overview":
      case "Workforce Analysis": return "/chairman/workforce";
      case "Safety Center":
      case "Safety Audits": return "/chairman/safety";
      case "Approval Center":
      case "Board Approvals": return "/chairman/approvals";
      case "Board Reports": return "/chairman/board";
      case "AI Executive Assistant": return "/chairman/ai";
      case "Strategic Planning":
      case "Strategy Sandbox": return "/chairman/strategy";
      case "Investment Tracker": return "/chairman/investments";
      case "Subscription Package":
      case "Subscription": return "/chairman/subscription";
      case "Settings":
      case "System Settings": return "/chairman/settings";
      case "Communication & Tickets": return "/chairman/communication";
      case "Forgot Passwords": return "/chairman/forgot-passwords";
      default: return "/chairman";
    }
  };

  const rawSidebarList = sidebarMenus
    ? [...sidebarMenus.split("|").map((n) => n.trim()).filter(Boolean), "Communication & Tickets", "Forgot Passwords"]
    : [
        "Dashboard",
        "Company Portfolio",
        "Financial Command",
        "Sales & Opportunities",
        "Client Insights",
        "Workforce Analysis",
        "Safety Center",
        "Board Approvals",
        "Board Reports",
        "AI Executive Assistant",
        "Strategic Planning",
        "Investment Tracker",
        "Subscription",
        "Communication & Tickets",
        "Forgot Passwords",
        "Settings"
      ];

  const sidebarList = rawSidebarList
    .map((n) => (n === "Executive Summary" ? "Dashboard" : n))
    .filter((n, idx, arr) => arr.indexOf(n) === idx);

  if (!sidebarList.includes("Company Portfolio")) {
    const dashIdx = sidebarList.indexOf("Dashboard");
    if (dashIdx >= 0) {
      sidebarList.splice(dashIdx + 1, 0, "Company Portfolio");
    } else {
      sidebarList.unshift("Company Portfolio");
    }
  }

  const filteredNav = sidebarList.filter(item => {
    const href = getSidebarHref(item);
    const normalizedTier = tier.toLowerCase();
    if (normalizedTier === "growth") {
      return ["/chairman", "/chairman/portfolio", "/chairman/approvals", "/chairman/settings", "/chairman/subscription", "/chairman/communication", "/chairman/forgot-passwords"].includes(href);
    } else if (normalizedTier === "premium") {
      return ["/chairman", "/chairman/portfolio", "/chairman/financial", "/chairman/safety", "/chairman/workforce", "/chairman/approvals", "/chairman/ai", "/chairman/settings", "/chairman/subscription", "/chairman/communication", "/chairman/forgot-passwords"].includes(href);
    }
    if (normalizedTier.includes("custom")) {
      return isHrefAllowedForCustomOrg(href, tier, customFeatures);
    }
    return true;
  });

  useEffect(() => {
    if (!loading && tier.toLowerCase().includes("custom") && customFeatures !== null) {
      if (pathname !== "/chairman" && !isHrefAllowedForCustomOrg(pathname, tier, customFeatures)) {
        router.replace("/chairman");
      }
    }
  }, [loading, pathname, tier, customFeatures, router]);

  const isLinkActive = (href: string) => {
    if (href === "/chairman") {
      return pathname === "/chairman" || pathname === "/chairman/executive";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0B111E] text-slate-350 text-sm">
        Loading Strategic Command...
      </div>
    );
  }

  return (
    <AuthGuard role="chairman">
      <div className="flex bg-[#0B111E] text-slate-100 min-h-screen">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-[#0E1726] border-r border-slate-800 flex flex-col justify-between">
          <div>
            <div className="p-5 border-b border-slate-800 flex items-center gap-3">
              <OrganizationLogo />
              <div>
                <div className="font-bold text-white tracking-wide">{brandName}</div>
                <div className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">Building Better Tomorrow</div>
              </div>
            </div>

            <nav className="p-3 space-y-1 overflow-y-auto">
              {filteredNav.map((item) => {
                const href = getSidebarHref(item);
                const active = isLinkActive(href);
                const isApproval = item === "Board Approvals" || item === "Approval Center";
                return (
                  <LinkComponent
                    key={item}
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-blue-600/90 to-blue-500/90 text-white font-semibold shadow-md shadow-blue-500/20"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {getSidebarIcon(item)}
                    <span className="flex-1">{item}</span>
                    {isApproval ? <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-red-500 text-white">3</span> : null}
                  </LinkComponent>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-slate-800 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 grid place-items-center text-sm font-bold shadow-inner">
              {avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{profileName}</div>
              <div className="text-[11px] text-slate-400 font-medium capitalize truncate">{role.replace("-", " ")}</div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/login/chairman");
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
          <header className="relative z-50 bg-[#0E1726]/50 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center gap-4">
            <div className="flex-1">
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <TimeGreeting />, {profileName} <span className="animate-pulse">👋</span>
              </h1>
              <p className="text-xs text-slate-400">Here&apos;s what&apos;s happening with {brandName} today.</p>
            </div>
            <div className="flex items-center gap-2 relative">
              <div className="bg-[#111A2E] border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-blue-400" />
                {headerDate}
              </div>

              {/* Filter Button & Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowFilter(!showFilter);
                    setShowNotifications(false);
                    setShowQuickAction(false);
                  }}
                  className={`border rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                    showFilter || filterState.status !== "All" || filterState.priority !== "All"
                      ? "bg-blue-600/20 border-blue-500/50 text-blue-300"
                      : "bg-[#111A2E] border-slate-800 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <Filter className="h-3.5 w-3.5 text-blue-400" />
                  <span>Filter</span>
                  {(filterState.status !== "All" || filterState.priority !== "All") && (
                    <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  )}
                </button>

                {showFilter && (
                  <div className="fixed inset-x-3 top-16 sm:inset-x-auto sm:absolute sm:right-0 sm:top-11 sm:w-72 bg-[#0E1726] border border-slate-700/80 rounded-2xl shadow-2xl p-4 z-[90] text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                      <div className="flex items-center gap-2 font-bold text-xs text-white">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
                        <span>Filter Executive Dashboard</span>
                      </div>
                      <button
                        onClick={() => setShowFilter(false)}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          Approval Status
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {["All", "Pending", "Approved", "Rejected"].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setFilterState((prev) => ({ ...prev, status: st }))}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-center transition cursor-pointer ${
                                filterState.status === st
                                  ? "bg-blue-600 text-white border-blue-500 font-bold"
                                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          Priority Level
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {["All", "High", "Medium", "Low"].map((pr) => (
                            <button
                              key={pr}
                              type="button"
                              onClick={() => setFilterState((prev) => ({ ...prev, priority: pr }))}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-center transition cursor-pointer ${
                                filterState.priority === pr
                                  ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                              }`}
                            >
                              {pr}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          Timeline Scope
                        </label>
                        <select
                          value={filterState.timeframe}
                          onChange={(e) => setFilterState((prev) => ({ ...prev, timeframe: e.target.value }))}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none focus:border-blue-500"
                        >
                          <option value="All">All Time</option>
                          <option value="Today">Today Only</option>
                          <option value="Week">This Week</option>
                          <option value="Month">Current Fiscal Month</option>
                        </select>
                      </div>

                      <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setFilterState({ status: "All", priority: "All", timeframe: "All" });
                            if (typeof window !== "undefined") {
                              localStorage.removeItem("chairman_filter");
                              window.dispatchEvent(new CustomEvent("chairman_filter_change", { detail: { status: "All", priority: "All", timeframe: "All" } }));
                            }
                            setShowFilter(false);
                          }}
                          className="px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                        >
                          Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof window !== "undefined") {
                              localStorage.setItem("chairman_filter", JSON.stringify(filterState));
                              window.dispatchEvent(new CustomEvent("chairman_filter_change", { detail: filterState }));
                            }
                            setShowFilter(false);
                          }}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition shadow-md shadow-blue-500/20"
                        >
                          Apply Filter
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Notification Bell & Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowFilter(false);
                    setShowQuickAction(false);
                  }}
                  className="relative p-2 rounded-lg bg-[#111A2E] border border-slate-800 text-slate-300 hover:bg-slate-800 cursor-pointer transition"
                >
                  <Bell className="h-4 w-4" />
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                  )}
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                  )}
                </button>

                {showNotifications && (
                  <div
                    className="keep-dark-surface fixed inset-x-3 top-16 sm:inset-x-auto sm:absolute sm:right-0 sm:top-12 sm:w-96 rounded-2xl border border-red-400/50 bg-gradient-to-br from-[#991b1b] via-[#7f1d1d] to-[#1a0508] shadow-2xl shadow-red-950/60 p-4 z-[90] text-white"
                    style={{ color: "#ffffff" }}
                  >
                    <div className="flex items-center justify-between pb-2.5 border-b border-white/20 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-white" style={{ color: "#ffffff" }}>
                          Executive Notifications
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full bg-black/35 text-white text-[10px] font-bold border border-white/25"
                          style={{ color: "#ffffff" }}
                        >
                          {notifications.filter((n) => n.unread).length} New
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                          }
                          className="text-[10px] font-semibold text-white/90 hover:text-white hover:underline px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
                          style={{ color: "#ffffff" }}
                        >
                          Mark all read
                        </button>
                        <button
                          onClick={() => setShowNotifications(false)}
                          className="text-white/85 hover:text-white p-1 rounded-lg bg-white/10 hover:bg-white/20 transition"
                          style={{ color: "#ffffff" }}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                      {notifications.length === 0 ? (
                        <div className="py-6 text-center text-xs text-white/80" style={{ color: "#ffffff" }}>
                          No pending notifications right now.
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => {
                              setShowNotifications(false);
                              router.push(n.href);
                            }}
                            className={`p-2.5 rounded-xl border transition cursor-pointer flex items-start gap-2.5 ${
                              n.unread
                                ? "bg-black/30 border-white/25 hover:bg-black/45"
                                : "bg-white/10 border-white/15 hover:bg-white/15"
                            }`}
                          >
                            <div className="p-1.5 rounded-lg bg-white/15 border border-white/20 text-white shrink-0 mt-0.5">
                              {n.type === "3d" ? (
                                <Building2 className="w-4 h-4 text-white" />
                              ) : n.type === "po" || n.type === "capex" ? (
                                <FileText className="w-4 h-4 text-white" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-amber-200" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-white truncate" style={{ color: "#ffffff" }}>
                                  {n.title}
                                </span>
                                <span className="text-[10px] text-white/80 shrink-0 font-mono" style={{ color: "#f1f5f9" }}>
                                  {n.time}
                                </span>
                              </div>
                              <p className="text-[11px] text-white/90 line-clamp-2 mt-0.5 leading-relaxed" style={{ color: "#f8fafc" }}>
                                {n.desc}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="pt-2.5 mt-2.5 border-t border-white/20 text-center">
                      <button
                        onClick={() => {
                          setShowNotifications(false);
                          router.push("/chairman/approvals");
                        }}
                        className="w-full py-2 rounded-xl bg-black/35 hover:bg-black/50 border border-white/20 text-xs font-bold text-white flex items-center justify-center gap-1 transition"
                        style={{ color: "#ffffff" }}
                      >
                        <span>Open Board Approvals Portal</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Action Button & Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowQuickAction(!showQuickAction);
                    setShowFilter(false);
                    setShowNotifications(false);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg px-3.5 py-1.5 text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 hover:brightness-110 transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Quick Action</span>
                </button>

                {showQuickAction && (
                  <div className="fixed inset-x-3 top-16 sm:inset-x-auto sm:absolute sm:right-0 sm:top-11 sm:w-80 bg-[#0E1726] border border-slate-700/80 rounded-2xl shadow-2xl p-3 z-[90] text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2 px-1">
                      <span className="font-bold text-xs text-white">Executive Directives & Hubs</span>
                      <button
                        onClick={() => setShowQuickAction(false)}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1">
                      {[
                        {
                          title: "Review 3D Architectural Models",
                          desc: "Inspect multi-story blueprints and BOQs",
                          href: "/chairman/approvals",
                          icon: <Building2 className="w-4 h-4 text-cyan-400" />
                        },
                        {
                          title: "Authorize Board POs & CapEx",
                          desc: "Sign-off pending procurement and capital expenses",
                          href: "/chairman/approvals",
                          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        },
                        {
                          title: "Issue Executive Directive",
                          desc: "Broadcast directives to department leads",
                          href: "/chairman/communication",
                          icon: <Send className="w-4 h-4 text-blue-400" />
                        },
                        {
                          title: "Workforce Strength Audit",
                          desc: "Inspect daily biometric labour & site engineer headcount",
                          href: "/chairman/workforce",
                          icon: <Users className="w-4 h-4 text-amber-400" />
                        },
                        {
                          title: "Financial Command & Cash Flow",
                          desc: "Review gross margin, receivables & liquidity",
                          href: "/chairman/finance",
                          icon: <Wallet className="w-4 h-4 text-purple-400" />
                        }
                      ].map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setShowQuickAction(false);
                            router.push(act.href);
                          }}
                          className="w-full text-left p-2 rounded-xl hover:bg-slate-800/70 transition flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-slate-700 shrink-0">
                            {act.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-white group-hover:text-blue-400 transition truncate">
                              {act.title}
                            </div>
                            <div className="text-[10px] text-slate-400 truncate">{act.desc}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300 transition shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Children Dashboard Content */}
          <main className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0B111E]">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
