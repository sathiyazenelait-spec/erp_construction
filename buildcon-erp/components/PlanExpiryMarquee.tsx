"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertTriangle, CalendarClock, Crown, Sparkles, X } from "lucide-react";
import { getSession } from "@/lib/auth";

interface ExpiryInfo {
  orgName: string;
  tier: string;
  expiresAt: string;
  formattedDate: string;
  daysLeft: number;
  role: string;
}

const PUBLIC_OR_EXCLUDED_PREFIXES = [
  "/about",
  "/services",
  "/products",
  "/industries",
  "/contact",
  "/brochure",
  "/login",
  "/signup",
  "/super-admin",
];

function parseLocalDate(dateStr: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

export default function PlanExpiryMarquee() {
  const pathname = usePathname();
  const [info, setInfo] = useState<ExpiryInfo | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!info) return;
    const t = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [info]);

  const isExcluded =
    pathname === "/" ||
    PUBLIC_OR_EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  useEffect(() => {
    if (isExcluded) {
      setInfo(null);
      return;
    }

    const session = getSession();
    if (!session?.organizationId) {
      setInfo(null);
      return;
    }

    const hiddenKey = `zen_expiry_marquee_hidden_${session.organizationId}`;
    if (typeof window !== "undefined" && sessionStorage.getItem(hiddenKey) === "1") {
      setDismissed(true);
    } else {
      setDismissed(false);
    }

    let active = true;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;

    fetch(`http://localhost:8081/api/organizations/${session.organizationId}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((org) => {
        if (!active || !org || !org.subscriptionExpiresAt) {
          if (active) setInfo(null);
          return;
        }

        const expDate = parseLocalDate(String(org.subscriptionExpiresAt));
        if (!expDate) {
          if (active) setInfo(null);
          return;
        }

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const daysLeft = Math.round((expDate.getTime() - today.getTime()) / 86400000);

        // Show on all role dashboards when plan expires within this week (<= 7 days)
        if (daysLeft <= 7) {
          const formattedDate = expDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          });
          setInfo({
            orgName: org.name || "Your Organization",
            tier: org.subscriptionTier || "Enterprise",
            expiresAt: String(org.subscriptionExpiresAt),
            formattedDate,
            daysLeft,
            role: session.role,
          });
        } else {
          setInfo(null);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [pathname, isExcluded]);

  if (isExcluded || !info || dismissed) return null;

  const expObj = parseLocalDate(info.expiresAt);
  const endOfExpiryMs = expObj
    ? new Date(expObj.getFullYear(), expObj.getMonth(), expObj.getDate(), 23, 59, 59, 999).getTime()
    : nowMs;
  const diffMs = endOfExpiryMs - nowMs;
  const liveClock = (() => {
    if (diffMs <= 0) return "EXPIRED";
    const totalSec = Math.floor(diffMs / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
  })();

  const isExpired = info.daysLeft < 0 || diffMs <= 0;
  const countdownText = isExpired
    ? `EXPIRED ${Math.abs(info.daysLeft)} day(s) ago`
    : info.daysLeft === 0
    ? `EXPIRES TODAY (${liveClock})`
    : `EXPIRES IN ${liveClock}`;

  const renewHref =
    info.role === "chairman"
      ? "/chairman/subscription"
      : info.role === "org-admin"
      ? "/org-admin/subscription"
      : null;

  const marqueeMessage = (
    <div className="flex items-center gap-8 pr-8 text-xs font-semibold tracking-wide whitespace-nowrap">
      <span className="inline-flex items-center gap-2 text-amber-200">
        <Sparkles className="h-3.5 w-3.5 text-amber-400 shrink-0" />
        <span>
          NOTICE: <strong className="text-white">{info.orgName}</strong> ({info.tier} Plan){" "}
          {isExpired ? "expired on" : "expires this week on"}{" "}
          <strong className="underline decoration-red-400 underline-offset-2 text-white">
            {info.formattedDate}
          </strong>{" "}
          ({countdownText}).
        </span>
      </span>
      <span className="inline-flex items-center gap-2 text-red-100/90">
        <CalendarClock className="h-3.5 w-3.5 text-red-400 shrink-0" />
        <span>
          Disclaimer: Subscription must be renewed on or before {info.formattedDate} to maintain uninterrupted multi-role ERP &amp; AI access. Contact Chairman or Organization Admin.
        </span>
      </span>
    </div>
  );

  return (
    <div className="w-full bg-[#070b14] border-b border-red-900/40 px-3 sm:px-5 py-2 z-[60]">
      <div className="zen-expiry-marquee-bar zen-expiry-glow relative mx-auto max-w-7xl rounded-full bg-gradient-to-r from-[#24050a] via-[#450a12] to-[#0a0a0f] border border-red-500/45 px-3 py-1.5 flex items-center gap-3 overflow-hidden">
        {/* Travelling Shimmer Animation */}
        <div
          aria-hidden="true"
          className="zen-expiry-shimmer pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        {/* Left Pulsing Badge */}
        <div className="relative z-10 shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-800 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md shadow-red-900/50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-85" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
          </span>
          <AlertTriangle className="h-3 w-3 text-amber-200" />
          <span className="hidden sm:inline">{isExpired ? "Plan Expired" : "Plan Expiring This Week"}</span>
          <span className="sm:hidden">Expiry Alert</span>
        </div>

        {/* Center Running Marquee */}
        <div
          className="zen-marquee-wrapper relative z-10 flex-1 overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
            maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
          }}
        >
          <div className="zen-marquee-track">
            {marqueeMessage}
            {marqueeMessage}
          </div>
        </div>

        {/* Right Rounded Date Pill + Action */}
        <div className="relative z-10 shrink-0 flex items-center gap-2">
          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-black/50 border border-red-400/35 px-3 py-1 text-[10px] font-mono font-bold text-red-100">
            <CalendarClock className="h-3 w-3 text-red-400" />
            {info.formattedDate} · {liveClock}
          </span>

          {renewHref && (
            <Link
              href={renewHref}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-3 py-1 text-[10px] font-bold text-white transition-all duration-200 hover:scale-105"
            >
              <Crown className="h-3 w-3 text-amber-300" />
              <span>Renew</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => {
              const s = getSession();
              if (s?.organizationId && typeof window !== "undefined") {
                sessionStorage.setItem(`zen_expiry_marquee_hidden_${s.organizationId}`, "1");
              }
              setDismissed(true);
            }}
            aria-label="Dismiss plan expiry banner"
            className="h-6 w-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition"
            title="Dismiss for this session"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
