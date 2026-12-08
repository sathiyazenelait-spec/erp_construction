"use client";
import React, { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { usePathname, useRouter } from "next/navigation";
import LinkComponent from "next/link";
import {
  LayoutDashboard, Target, TrendingUp, FileText, Users, Megaphone, FolderKanban, FileEdit,
  BarChart3, Bot, Trophy, Settings, LogOut, Building2, Bell, Calendar, X, CheckCheck, Clock, ShieldAlert
} from "lucide-react";
import { logout, getSession } from "@/lib/auth";
import { fetchOrgCustomFeatures, isHrefAllowedForCustomOrg } from "@/lib/orgRolesHelper";
import { TimeGreeting } from "@/components/TimeGreeting";
import OrganizationLogo, { OrganizationName } from "@/components/OrganizationLogo";
import { HeaderFilterButton } from "@/components/HeaderControls";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export default function BDDLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  // Dynamic states
  const [profileName, setProfileName] = useState("");
  const [avatarInitials, setAvatarInitials] = useState("");
  const [sidebarMenus, setSidebarMenus] = useState("");
  const [headerDate, setHeaderDate] = useState("28 November 2026, Saturday");
  const [loading, setLoading] = useState(true);
  const [tier, setTier] = useState<string>("");
  const [customFeatures, setCustomFeatures] = useState<string[] | null>(null);

  // Notification States
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New High-Value Lead",
      message: "Ravi Kumar registered interest in High-Rise Tower project (Budget: ₹80L - 1.2Cr).",
      time: "10 mins ago",
      unread: true,
      href: "/business-director/leads",
      type: "lead"
    },
    {
      id: 2,
      title: "Tender Bid Shortlisted (L1)",
      message: "State PWD Metro Flyover tender (₹ 45.0 Cr) shortlisted for commercial opening.",
      time: "45 mins ago",
      unread: true,
      href: "/business-director/tenders",
      type: "tender"
    },
    {
      id: 3,
      title: "Commercial Proposal Under Review",
      message: "IT Park Phase-1 proposal (₹ 20.0 Cr) reviewed by ABC Developers board.",
      time: "2 hours ago",
      unread: true,
      href: "/business-director/proposals",
      type: "proposal"
    },
    {
      id: 4,
      title: "New Opportunity Registered",
      message: "Villa Community project in Coimbatore added to pipeline with 60% win probability.",
      time: "5 hours ago",
      unread: false,
      href: "/business-director/opportunities",
      type: "opportunity"
    },
    {
      id: 5,
      title: "Monthly Revenue Quota",
      message: "Sales team reached 83% of monthly bookings target (₹ 12.4 Cr / ₹ 15.0 Cr).",
      time: "1 day ago",
      unread: false,
      href: "/business-director/targets",
      type: "target"
    }
  ]);

  useEffect(() => {
    const s = getSession();
    if (s) {
      setName(s.name);
      setRole(s.role);
    }
    setTier((localStorage.getItem("selected_login_tier") || "Enterprise").toLowerCase());

    // Format current live date
    try {
      const now = new Date();
      const formatted = now.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        weekday: "long"
      });
      setHeaderDate(formatted);
    } catch (e) {}

    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    fetchOrgCustomFeatures(orgId).then((cfg) => {
      if (cfg.subscriptionTier) setTier(cfg.subscriptionTier.toLowerCase());
      setCustomFeatures(cfg.customFeatures);
    });
    fetch(`http://localhost:8081/api/business-director/dashboard/org/${orgId}`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((d) => {
        setProfileName(d.profileName || s?.name || "Rajesh Verma");
        setAvatarInitials(d.avatarInitials || "RV");
        setSidebarMenus(d.sidebar_menus || "");
        if (d.header_date) {
          setHeaderDate(d.header_date);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading BD layout configurations:", err);
        setProfileName(s?.name || "Rajesh Verma");
        setAvatarInitials("RV");
        setLoading(false);
      });
  }, []);

  const getSidebarIcon = (menuName: string) => {
    switch (menuName) {
      case "Dashboard": return <LayoutDashboard className="h-4 w-4" />;
      case "Leads Management": return <Target className="h-4 w-4" />;
      case "Opportunities": return <FolderKanban className="h-4 w-4" />;
      case "Tenders": return <FileText className="h-4 w-4" />;
      case "Clients & CRM": return <Users className="h-4 w-4" />;
      case "Marketing Analytics": return <Megaphone className="h-4 w-4" />;
      case "Sales Pipeline": return <TrendingUp className="h-4 w-4" />;
      case "Proposals": return <FileEdit className="h-4 w-4" />;
      case "Competitor Analysis": return <BarChart3 className="h-4 w-4" />;
      case "Reports & Analytics": return <FileText className="h-4 w-4" />;
      case "AI Sales Assistant": return <Bot className="h-4 w-4" />;
      case "Targets & Incentives": return <Trophy className="h-4 w-4" />;
      case "Team Performance": return <Users className="h-4 w-4" />;
      case "Settings": return <Settings className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getSidebarHref = (menuName: string) => {
    switch (menuName) {
      case "Dashboard": return "/business-director";
      case "Leads Management": return "/business-director/leads";
      case "Opportunities": return "/business-director/opportunities";
      case "Tenders": return "/business-director/tenders";
      case "Clients & CRM": return "/business-director/crm";
      case "Marketing Analytics": return "/business-director/marketing";
      case "Sales Pipeline": return "/business-director/pipeline";
      case "Proposals": return "/business-director/proposals";
      case "Competitor Analysis": return "/business-director/competitor";
      case "Reports & Analytics": return "/business-director/reports";
      case "AI Sales Assistant": return "/business-director/ai";
      case "Targets & Incentives": return "/business-director/targets";
      case "Team Performance": return "/business-director/team";
      case "Settings": return "/business-director/settings";
      default: return "/business-director";
    }
  };

  const sidebarList = sidebarMenus
    ? sidebarMenus.split("|").map((n) => n.trim()).filter(Boolean)
    : [
        "Dashboard",
        "Leads Management",
        "Opportunities",
        "Tenders",
        "Clients & CRM",
        "Marketing Analytics",
        "Sales Pipeline",
        "Proposals",
        "Competitor Analysis",
        "Reports & Analytics",
        "AI Sales Assistant",
        "Targets & Incentives",
        "Team Performance",
        "Settings"
      ];

  const visibleSidebarList = sidebarList.filter(item => {
    const isAi = item.toLowerCase().includes("ai");
    if (isAi && tier === "growth") return false;
    return isHrefAllowedForCustomOrg(getSidebarHref(item), tier, customFeatures);
  });

  const isLinkActive = (href: string) => {
    if (href === "/business-director") {
      return pathname === "/business-director";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0A1120] text-slate-350 text-sm">
        Loading Command Center...
      </div>
    );
  }

  return (
    <AuthGuard role="business-director">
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

            <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)] animate-fadeIn">
              {visibleSidebarList.map((item) => {
                const href = getSidebarHref(item);
                const active = isLinkActive(href);
                return (
                  <LinkComponent
                    key={item}
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-blue-600/95 to-blue-500/95 text-white font-semibold shadow-md shadow-blue-500/20"
                        : "text-slate-450 text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {getSidebarIcon(item)}
                    <span className="flex-1">{item}</span>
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
              <div className="text-[11px] text-slate-400 font-medium capitalize truncate">Business Development</div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/login/director");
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
              <p className="text-xs text-slate-400">Business Development Operational command console.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-[#111C30] border border-slate-850 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-blue-400" />
                {headerDate}
              </div>
              <HeaderFilterButton />
              {/* Notification Bell & Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg bg-[#111C30] hover:bg-slate-800 border border-slate-850 text-slate-300 hover:text-white transition cursor-pointer"
                  title="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <>
                      <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                      <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                    </>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-11 w-80 sm:w-96 bg-[#0E1726] border border-slate-700/80 rounded-2xl shadow-2xl p-4 z-50 text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-white">BD Executive Notifications</span>
                        <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold border border-red-500/30">
                          {notifications.filter((n) => n.unread).length} New
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))}
                          className="text-[10px] text-blue-400 hover:text-blue-300 hover:underline px-1.5 py-0.5 cursor-pointer font-medium"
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
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setNotifications((prev) =>
                              prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
                            );
                            setShowNotifications(false);
                            router.push(n.href);
                          }}
                          className={`pt-2.5 pb-2 px-2.5 rounded-xl transition cursor-pointer flex items-start gap-2.5 group ${
                            n.unread ? "bg-slate-800/40 hover:bg-slate-800/70" : "hover:bg-slate-800/20 opacity-80 hover:opacity-100"
                          }`}
                        >
                          <div className="mt-0.5 p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-500/20 transition shrink-0">
                            {n.type === "lead" && <Target className="w-3.5 h-3.5 text-emerald-400" />}
                            {n.type === "tender" && <Trophy className="w-3.5 h-3.5 text-yellow-400" />}
                            {n.type === "proposal" && <FileEdit className="w-3.5 h-3.5 text-blue-400" />}
                            {n.type === "opportunity" && <FolderKanban className="w-3.5 h-3.5 text-cyan-400" />}
                            {n.type === "target" && <TrendingUp className="w-3.5 h-3.5 text-violet-400" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                                {n.title}
                              </span>
                              <span className="text-[10px] text-slate-500 whitespace-nowrap font-mono">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-800 mt-2 text-center">
                      <button
                        onClick={() => {
                          setShowNotifications(false);
                          router.push("/business-director/leads");
                        }}
                        className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold hover:underline cursor-pointer"
                      >
                        View All Pipeline Leads & Deals →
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
