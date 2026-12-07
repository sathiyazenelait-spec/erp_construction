"use client";
import React, { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { usePathname, useRouter } from "next/navigation";
import LinkComponent from "next/link";
import {
  LayoutDashboard, Wallet, TrendingUp, ArrowUpFromLine, ArrowDownToLine,
  Calculator, BarChart3, Receipt, ShieldCheck, HardDrive, Banknote,
  FileText, CheckSquare, Bot, Settings, LogOut, Building2, Bell, Calendar, X, CheckCircle2
} from "lucide-react";
import { logout, getSession } from "@/lib/auth";
import { TimeGreeting } from "@/components/TimeGreeting";
import OrganizationLogo, { OrganizationName } from "@/components/OrganizationLogo";
import { HeaderFilterButton } from "@/components/HeaderControls";

export default function FinanceDirectorLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  // Dynamic States
  const [profileName, setProfileName] = useState("");
  const [avatarInitials, setAvatarInitials] = useState("");
  const [sidebarMenus, setSidebarMenus] = useState("");
  const [headerDate, setHeaderDate] = useState("28 November 2026, Saturday");
  const [loading, setLoading] = useState(true);

  // Notification States
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "High-Value Receivable Overdue",
      message: "Skyline Client Invoice #04 of ₹1.8 Cr is overdue past 14 Jul 2026. Follow-up triggered.",
      time: "15 mins ago",
      unread: true,
      href: "/finance-director/receivables",
      type: "receivable"
    },
    {
      id: 2,
      title: "Urgent Subcontractor Payable Due",
      message: "Aaditya Infra (Steel Vendor) payment of ₹24 L is scheduled for release on 20 Jun 2026.",
      time: "1 hour ago",
      unread: true,
      href: "/finance-director/payables",
      type: "payable"
    },
    {
      id: 3,
      title: "Statutory GST Filing Deadline",
      message: "GSTR-3B monthly return and ITC reconciliation due in 6 days. Draft report generated.",
      time: "3 hours ago",
      unread: true,
      href: "/finance-director/tax",
      type: "tax"
    },
    {
      id: 4,
      title: "AI Cash Flow Forecast Updated",
      message: "Forecasted 30-day liquid cash surplus increased by 18% to ₹14.3 Cr with new milestone billings.",
      time: "6 hours ago",
      unread: false,
      href: "/finance-director/cash",
      type: "cash"
    },
    {
      id: 5,
      title: "Payout Approval Requested",
      message: "MEP Contracting Ltd submitted milestone claim for ₹22 L awaiting FD authorization.",
      time: "1 day ago",
      unread: false,
      href: "/finance-director/approvals",
      type: "approval"
    }
  ]);

  const [tier, setTier] = useState<string>("");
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
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    fetch(`http://localhost:8081/api/finance-director/dashboard/org/${orgId}`, {
      headers: token ? { "Authorization": `Bearer ${token}` } : {}
    })
      .then((res) => res.json())
      .then((d) => {
        setProfileName(d.profileName || s?.name || "Suresh Kumar");
        setAvatarInitials(d.avatarInitials || "SK");
        setSidebarMenus(d.sidebar_menus || "");
        if (d.header_date) {
          setHeaderDate(d.header_date);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading FD layout configs:", err);
        setProfileName(s?.name || "Suresh Kumar");
        setAvatarInitials("SK");
        setLoading(false);
      });

    // Fetch dynamic notifications by organization
    fetch(`http://localhost:8081/api/finance-director/notifications/org/${orgId}`, {
      headers: token ? { "Authorization": `Bearer ${token}` } : {}
    })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setNotifications(data);
        }
      })
      .catch(() => {});
  }, []);

  const getSidebarIcon = (name: string) => {
    switch (name) {
      case "Financial Overview": return <LayoutDashboard className="h-4 w-4" />;
      case "Cash Flow Center": return <Wallet className="h-4 w-4" />;
      case "Revenue Management": return <TrendingUp className="h-4 w-4" />;
      case "Receivables": return <ArrowUpFromLine className="h-4 w-4" />;
      case "Payables":
      case "Expenses Ledger": return <ArrowDownToLine className="h-4 w-4" />;
      case "Project Cost Control": return <Calculator className="h-4 w-4" />;
      case "Budget Monitoring": return <BarChart3 className="h-4 w-4" />;
      case "Tax & Compliance": return <Receipt className="h-4 w-4" />;
      case "Audit & Statutory": return <ShieldCheck className="h-4 w-4" />;
      case "Fixed Assets Inventory": return <HardDrive className="h-4 w-4" />;
      case "Investment Tracker": return <Banknote className="h-4 w-4" />;
      case "Financial Reports": return <FileText className="h-4 w-4" />;
      case "Approval Center": return <CheckSquare className="h-4 w-4" />;
      case "AI Finance Assistant": return <Bot className="h-4 w-4" />;
      case "Profile Settings": return <Settings className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getSidebarHref = (name: string) => {
    switch (name) {
      case "Financial Overview": return "/finance-director";
      case "Cash Flow Center": return "/finance-director/cash";
      case "Revenue Management": return "/finance-director/revenue";
      case "Receivables": return "/finance-director/receivables";
      case "Payables": return "/finance-director/payables";
      case "Expenses Ledger": return "/finance-director/expenses";
      case "Project Cost Control": return "/finance-director/cost-control";
      case "Budget Monitoring": return "/finance-director/budget";
      case "Tax & Compliance": return "/finance-director/tax";
      case "Audit & Statutory": return "/finance-director/audit";
      case "Fixed Assets Inventory": return "/finance-director/fixed-assets";
      case "Investment Tracker": return "/finance-director/investments";
      case "Financial Reports": return "/finance-director/reports";
      case "Approval Center": return "/finance-director/approvals";
      case "AI Finance Assistant": return "/finance-director/ai";
      case "Profile Settings": return "/finance-director/settings";
      default: return "/finance-director";
    }
  };

  const sidebarList = sidebarMenus
    ? sidebarMenus.split("|").map((n) => n.trim()).filter(Boolean)
    : [
        "Financial Overview",
        "Cash Flow Center",
        "Revenue Management",
        "Receivables",
        "Payables",
        "Expenses Ledger",
        "Project Cost Control",
        "Budget Monitoring",
        "Tax & Compliance",
        "Audit & Statutory",
        "Fixed Assets Inventory",
        "Investment Tracker",
        "Financial Reports",
        "Approval Center",
        "AI Finance Assistant",
        "Profile Settings"
      ];

  const visibleSidebarList = sidebarList.filter(item => {
    const isAi = item.toLowerCase().includes("ai");
    return !(isAi && tier === "growth");
  });

  const isLinkActive = (href: string) => {
    if (href === "/finance-director") {
      return pathname === "/finance-director";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0A1120] text-slate-350 text-sm">
        Loading Financial Control Center...
      </div>
    );
  }

  return (
    <AuthGuard role="finance-director">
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
                const isApproval = item === "Approval Center";
                return (
                  <LinkComponent
                    key={item}
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-emerald-600/95 to-teal-500/95 text-white font-semibold shadow-md shadow-emerald-500/20"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {getSidebarIcon(item)}
                    <span className="flex-1">{item}</span>
                    {isApproval ? <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-500 text-slate-955">4</span> : null}
                  </LinkComponent>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-slate-800 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 grid place-items-center text-sm font-bold shadow-inner">
              {avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{profileName}</div>
              <div className="text-[11px] text-slate-400 font-medium capitalize truncate font-sans">Finance Director</div>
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
              <p className="text-xs text-slate-400">Finance Command Center & Enterprise Ledger</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#111C30] border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 flex items-center gap-2 shadow-sm">
                <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                {headerDate}
              </div>
              <HeaderFilterButton />

              {/* Dynamic Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`relative p-2 rounded-lg border text-slate-300 transition-all cursor-pointer ${
                    showNotifications
                      ? "bg-slate-800 border-emerald-500/50 text-white ring-2 ring-emerald-500/20"
                      : "bg-[#111C30] border-slate-800 hover:bg-slate-800 hover:border-slate-700"
                  }`}
                  aria-label="Finance Notifications"
                >
                  <Bell className="h-4 w-4" />
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-slate-950 ring-2 ring-[#0F182A]">
                      {notifications.filter((n) => n.unread).length}
                    </span>
                  )}
                </button>

                {/* Dropdown Notification Menu */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0B132B] border border-emerald-500/30 shadow-2xl shadow-emerald-950/60 p-4 z-50 animate-fadeIn text-slate-100">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                          <Bell className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white tracking-wide">Financial Alerts</h4>
                          <span className="text-[10px] text-emerald-400 font-mono">
                            {notifications.filter((n) => n.unread).length} Actionable Unread
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
                          }}
                          className="text-[10px] text-emerald-400 hover:text-emerald-300 font-medium underline cursor-pointer"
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
                          <div className="mt-0.5 p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition shrink-0">
                            {n.type === "receivable" && <ArrowUpFromLine className="w-3.5 h-3.5 text-emerald-400" />}
                            {n.type === "payable" && <ArrowDownToLine className="w-3.5 h-3.5 text-rose-400" />}
                            {n.type === "tax" && <Receipt className="w-3.5 h-3.5 text-amber-400" />}
                            {n.type === "cash" && <Wallet className="w-3.5 h-3.5 text-blue-400" />}
                            {n.type === "approval" && <CheckSquare className="w-3.5 h-3.5 text-purple-400" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors truncate">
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
                          router.push("/finance-director/reports");
                        }}
                        className="text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold hover:underline cursor-pointer"
                      >
                        View All Financial Reports & Ledgers →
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
