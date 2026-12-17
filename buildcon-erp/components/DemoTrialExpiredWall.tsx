"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CreditCard, Crown, Loader2, Lock, LogOut, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";
import { getSession, logout } from "@/lib/auth";
import UpiQrPaymentModal from "@/components/UpiQrPaymentModal";

interface PlanVariationPrice {
  duration: string;
  price: string;
  enabled?: boolean;
}

const FALLBACK_PLANS = [
  {
    name: "Growth",
    price: "₹3,299 / month",
    description: "Essential ERP toolkit tailored for growing construction teams.",
    features: [
      "Executive Summary Dashboard",
      "Company Portfolio Profile",
      "Approval Center workflow",
      "AI Executive Assistant chat access",
      "Basic Account Settings",
    ],
    badge: "Essential",
  },
  {
    name: "Premium",
    price: "₹4,799 / month",
    description: "Complete financial control and site workforce tracking system.",
    features: [
      "Everything in Growth",
      "Financial Command & expense tracking",
      "Safety Center risk analysis logs",
      "Workforce Analysis & allocation statistics",
    ],
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "₹8,999 / month",
    description: "Full-scale 24-role construction ERP with AI 3D CAD and strategic planning.",
    features: [
      "Everything in Premium",
      "Sales & Opportunities pipeline",
      "Client Insights & communication tracking",
      "Strategic Planning & projection matrices",
      "Investment Tracker & multi-project audits",
      "Board Reports builder",
    ],
    badge: "Complete Suite",
  },
];

export default function DemoTrialExpiredWall({ onUnlocked }: { onUnlocked?: () => void }) {
  const router = useRouter();
  const [plans, setPlans] = useState<any[]>(FALLBACK_PLANS);
  const [org, setOrg] = useState<any>(null);
  const [selectedPeriodByPlan, setSelectedPeriodByPlan] = useState<Record<string, string>>({});
  const [payingTier, setPayingTier] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [roleLabel, setRoleLabel] = useState("User");
  const [qrPayTarget, setQrPayTarget] = useState<{ tier: string; period: string; price: string } | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<any[]>([]);
  const [submittedNotice, setSubmittedNotice] = useState("");

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    const s = getSession();
    if (s?.role) {
      setRoleLabel(s.role.replace(/-/g, " "));
    }
    const orgId = s?.organizationId;
    const headers = getHeaders();

    Promise.all([
      orgId
        ? fetch(`http://localhost:8081/api/organizations/${orgId}`, { headers, cache: "no-store" })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null)
        : Promise.resolve(null),
      fetch("http://localhost:8081/api/packages", { headers, cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      orgId
        ? fetch(`http://localhost:8081/api/payments/org/${orgId}`, { headers, cache: "no-store" })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null)
        : Promise.resolve(null),
    ]).then(([orgData, pkgData, payData]) => {
      if (orgData) setOrg(orgData);
      if (Array.isArray(pkgData) && pkgData.length > 0) {
        setPlans(pkgData);
      }
      if (Array.isArray(payData)) {
        setPaymentHistory(payData);
      }
      setLoading(false);
    });
  }, []);

  const getPlanVariationsList = (p: any): PlanVariationPrice[] => {
    if (p?.variationPricesJson) {
      try {
        const parsed = JSON.parse(p.variationPricesJson);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const enabledOnly = parsed.filter((x: any) => x.enabled !== false);
          if (enabledOnly.length > 0) return enabledOnly;
        }
      } catch {}
    }
    const rawVars: string[] =
      Array.isArray(p?.planVariations) && p.planVariations.length > 0
        ? p.planVariations
        : (p?.name || "").toLowerCase().includes("growth")
        ? ["1 Month (Monthly)", "3 Months", "6 Months"]
        : ["1 Month (Monthly)", "3 Months", "6 Months", "Yearly (12 Months)"];
    const baseNumMatch = String(p?.price || "").replace(/,/g, "").match(/\d+/);
    const baseMonthly = baseNumMatch ? parseInt(baseNumMatch[0], 10) : 0;
    return rawVars.map((v) => {
      const lower = v.toLowerCase();
      let months = 1;
      if (lower.includes("year") || lower.includes("12")) months = 12;
      else {
        const m = lower.match(/(\d+)/);
        if (m) months = Math.max(1, parseInt(m[1], 10));
      }
      const priceStr =
        baseMonthly > 0
          ? `₹${(baseMonthly * months).toLocaleString("en-IN")}`
          : p?.price || "Custom Quote";
      return { duration: v, price: priceStr };
    });
  };

  const handlePayAndActivate = async (tierName: string, chosenPeriod?: string, chosenPrice?: string) => {
    setQrPayTarget({
      tier: tierName,
      period: chosenPeriod || "1 Month (Monthly)",
      price: chosenPrice || "₹4,799",
    });
  };

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <div className="min-h-screen bg-[#050914] text-white flex flex-col">
      {/* Locked Top Header — Only Logout, No Skip */}
      <header className="border-b border-red-900/40 bg-[#090f1e]/95 backdrop-blur px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-red-600 to-black border border-red-500/40 flex items-center justify-center shadow-lg shadow-red-600/20">
              <Lock className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-red-400">
                {org?.name || "Demo Organization"} · {roleLabel}
              </div>
              <h1 className="text-base sm:text-lg font-extrabold text-white">
                3-Day Demo Period Completed — Select a Plan to Continue
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600/15 hover:bg-red-600 border border-red-500/40 text-xs font-bold text-red-200 hover:text-white transition-all"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 space-y-8">
        {/* Mandatory Notice Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#24060b] via-[#170914] to-[#0d1424] border border-red-500/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl shadow-red-950/30">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 text-red-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-white">
                Your 3-Day Free Demo Access Has Ended
              </h2>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Dashboard modules are locked across all roles until an active subscription plan is paid and activated. Choose a plan below to pay and unlock immediately, or logout.
              </p>
            </div>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600/20 border border-red-500/40 text-[11px] font-bold text-red-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Pay or Logout Required
          </span>
        </div>

        {error && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/40 px-4 py-3 text-xs font-semibold text-red-300">
            {error}
          </div>
        )}

        {submittedNotice && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/40 px-4 py-3 text-xs font-semibold text-emerald-300 flex items-center justify-between gap-3">
            <span>{submittedNotice}</span>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
            >
              <RefreshCw className="h-3 w-3" /> Check Status
            </button>
          </div>
        )}

        {paymentHistory.length > 0 && (
          <div className="rounded-2xl bg-[#0b1324] border border-slate-800 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Recent Payment Verification Status</span>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200"
              >
                <RefreshCw className="h-3 w-3" /> Refresh
              </button>
            </div>
            <div className="space-y-1.5 text-xs">
              {paymentHistory.slice(0, 3).map((tx: any) => (
                <div key={tx.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-800">
                  <span className="font-mono text-white">{tx.orderId} · {tx.planTier} ({tx.amountLabel}) · UTR: {tx.utrNumber}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    tx.paymentStatus === "VERIFIED"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : tx.paymentStatus === "REJECTED"
                      ? "bg-red-500/20 text-red-300"
                      : "bg-amber-500/20 text-amber-300"
                  }`}>
                    {tx.paymentStatus}{tx.rejectionReason ? ` — ${tx.rejectionReason}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <div className="py-16 flex items-center justify-center gap-2 text-slate-400 text-sm">
            <Loader2 className="h-5 w-5 animate-spin text-red-500" />
            Loading subscription plans...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((p, idx) => {
              const variations = getPlanVariationsList(p);
              const selectedPeriod =
                selectedPeriodByPlan[p.name] ||
                variations[0]?.duration ||
                "1 Month (Monthly)";
              const matchedVar =
                variations.find((v) => v.duration === selectedPeriod) || variations[0];
              const displayPrice = matchedVar?.price || p.price || "Custom Quote";
              const isPaying = payingTier === p.name;

              return (
                <div
                  key={p.id || p.name || idx}
                  className="rounded-2xl bg-[#0b1324] border border-slate-800 hover:border-red-500/50 p-6 flex flex-col justify-between shadow-xl transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-[10px] font-bold uppercase tracking-wider text-red-300">
                        <Crown className="h-3 w-3 text-amber-400" />
                        {p.badge || "ERP Plan"}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-white">{p.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 min-h-[32px]">
                      {p.description || "Complete multi-role construction ERP package."}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-800">
                      <div className="text-2xl font-black text-white">{displayPrice}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Billing cycle: {selectedPeriod}
                      </div>
                    </div>

                    {/* Billing Period Selector */}
                    {variations.length > 0 && (
                      <div className="mt-4">
                        <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2">
                          Select Billing Period
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {variations.map((v) => {
                            const active = v.duration === selectedPeriod;
                            return (
                              <button
                                key={v.duration}
                                type="button"
                                onClick={() =>
                                  setSelectedPeriodByPlan((prev) => ({
                                    ...prev,
                                    [p.name]: v.duration,
                                  }))
                                }
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                  active
                                    ? "bg-red-600 border-red-500 text-white"
                                    : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                                }`}
                              >
                                {v.duration}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Features */}
                    {Array.isArray(p.features) && p.features.length > 0 && (
                      <ul className="mt-5 space-y-2 text-xs text-slate-300">
                        {p.features.slice(0, 6).map((f: string, fIdx: number) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 space-y-2.5">
                    <button
                      type="button"
                      disabled={isPaying || payingTier !== null}
                      onClick={() => handlePayAndActivate(p.name, selectedPeriod, displayPrice)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-black hover:brightness-110 border border-red-500/40 text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 disabled:opacity-60 transition"
                    >
                      {isPaying ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Activating {p.name}...
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-4 w-4" />
                          Pay &amp; Activate {p.name}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <UpiQrPaymentModal
        open={Boolean(qrPayTarget)}
        onClose={() => setQrPayTarget(null)}
        planTier={qrPayTarget?.tier || ""}
        billingPeriod={qrPayTarget?.period || "1 Month (Monthly)"}
        amountLabel={qrPayTarget?.price || ""}
        organizationId={org?.id || getSession()?.organizationId || 1}
        onSubmitted={(tx) => {
          setSubmittedNotice(`Payment submitted (${tx.orderId} · PENDING_VERIFICATION). Your dashboard will unlock as soon as Super Admin verifies your UTR & screenshot.`);
          setPaymentHistory((prev) => [tx, ...prev]);
        }}
      />
    </div>
  );
}
