"use client";
import React, { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import Sidebar, { NavItem } from "@/components/Sidebar";
import {
  LayoutDashboard,
  CalendarClock,
  Building2,
  ClipboardCheck,
  MessageSquareWarning,
  Crown,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { fetchOrgCustomFeatures } from "@/lib/orgRolesHelper";

const ALL_ADMIN_NAV: { href: string; label: string; featureName: string; icon: React.ReactNode; minTier: "growth" | "premium" | "enterprise" }[] = [
  { href: "/org-admin", label: "Admin Overview", featureName: "Admin Overview", icon: <LayoutDashboard className="h-4 w-4" />, minTier: "growth" },
  { href: "/org-admin/sites", label: "Site Management", featureName: "Site Management", icon: <Building2 className="h-4 w-4" />, minTier: "growth" },
  { href: "/org-admin/attendance", label: "Labour Attendance", featureName: "Labour Attendance", icon: <ClipboardCheck className="h-4 w-4" />, minTier: "growth" },
  { href: "/org-admin/appointments", label: "Client Appointments", featureName: "Client Appointments", icon: <CalendarClock className="h-4 w-4" />, minTier: "premium" },
  { href: "/org-admin/complaints", label: "Complaint & Feedback", featureName: "Complaint & Feedback", icon: <MessageSquareWarning className="h-4 w-4" />, minTier: "premium" },
  { href: "/org-admin/subscription", label: "Subscription & Upgrade", featureName: "Subscription & Upgrade", icon: <Crown className="h-4 w-4" />, minTier: "growth" },
];

export default function OrgAdminLayout({ children }: { children: React.ReactNode }) {
  const [tier, setTier] = useState("Enterprise");
  const [customFeatures, setCustomFeatures] = useState<string[] | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    fetchOrgCustomFeatures(orgId).then((cfg) => {
      if (cfg.subscriptionTier) setTier(cfg.subscriptionTier);
      setCustomFeatures(cfg.customFeatures);
    });
  }, []);

  const normalizedTier = (tier || "Enterprise").toLowerCase();
  const visibleItems: NavItem[] = ALL_ADMIN_NAV.filter((item) => {
    if (normalizedTier.includes("custom") && customFeatures !== null) {
      const adminScoped = customFeatures.filter((f) => f.startsWith("Admin::"));
      if (adminScoped.length > 0) {
        return customFeatures.includes(`Admin::${item.featureName}`);
      }
      return true;
    }
    if (normalizedTier === "growth" || normalizedTier === "basic" || normalizedTier === "trial") {
      return item.minTier === "growth";
    }
    if (normalizedTier === "premium") {
      return item.minTier === "growth" || item.minTier === "premium";
    }
    return true;
  }).map(({ href, label, icon }) => ({ href, label, icon }));

  return (
    <AuthGuard role="org-admin">
      <div className="flex min-h-screen bg-[#0B111E] text-slate-100">
        <Sidebar brand="Admin Portal" items={visibleItems} />
        <main className="flex-1 p-5 sm:p-8 overflow-y-auto">{children}</main>
      </div>
    </AuthGuard>
  );
}
