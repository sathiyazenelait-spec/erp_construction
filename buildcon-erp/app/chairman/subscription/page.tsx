"use client";
import React, { useState, useEffect } from "react";
import { Check, Sparkles, ShieldCheck, Crown, ArrowUpRight, Loader2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import UpiQrPaymentModal from "@/components/UpiQrPaymentModal";

interface OrgDetails {
  id: number;
  name: string;
  domain: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  subscriptionTier: string;
  billingPeriod?: string;
  billingPrice?: string;
  subscriptionExpiresAt?: string;
  createdAt?: string;
}

interface PlanVariationPrice {
  duration: string;
  price: string;
  enabled?: boolean;
}

export default function SubscriptionPage() {
  const [org, setOrg] = useState<OrgDetails | null>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [selectedPeriodByPlan, setSelectedPeriodByPlan] = useState<Record<string, string>>({});
  const [activeBillingPeriod, setActiveBillingPeriod] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [updatingTier, setUpdatingTier] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [qrPayTarget, setQrPayTarget] = useState<{ tier: string; period: string; price: string } | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<any[]>([]);
  const [paymentNotice, setPaymentNotice] = useState<string>("");
  const [expandedFeaturesByPlan, setExpandedFeaturesByPlan] = useState<Record<string, boolean>>({});

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    };
  };

  const fetchWithRetry = async (url: string, options: RequestInit, retries = 2): Promise<Response> => {
    for (let i = 0; i <= retries; i++) {
      try {
        return await fetch(url, options);
      } catch (err) {
        if (i === retries) throw err;
        await new Promise((r) => setTimeout(r, 600));
      }
    }
    throw new Error("Failed to fetch");
  };

  const fetchOrgDetails = async () => {
    try {
      const sessionStr = localStorage.getItem("buildcon_session");
      if (!sessionStr) {
        setError("No active session found.");
        setLoading(false);
        return;
      }
      const session = JSON.parse(sessionStr);
      const orgId = session.organizationId;
      if (!orgId) {
        setError("No organization ID found in session.");
        setLoading(false);
        return;
      }

      const res = await fetchWithRetry(`http://localhost:8081/api/organizations/${orgId}`, {
        headers: getHeaders()
      });
      if (!res.ok) throw new Error("Failed to load organization subscription info.");
      const data = await res.json();
      setOrg(data);
      if (data.billingPeriod) {
        setActiveBillingPeriod(data.billingPeriod);
        localStorage.setItem("selected_billing_period", data.billingPeriod);
      }
      fetchPaymentHistory(orgId);
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    }
  };

  const fetchPaymentHistory = async (targetOrgId: number) => {
    try {
      const res = await fetch(`http://localhost:8081/api/payments/org/${targetOrgId}`, {
        headers: getHeaders(),
        cache: "no-store",
      });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list)) setPaymentHistory(list);
      }
    } catch {}
  };

  const fetchPackages = async () => {
    try {
      const res = await fetchWithRetry("http://localhost:8081/api/packages", {
        cache: "no-store",
        headers: getHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          setPlans(data);
          return;
        }
      }
    } catch (e) {
      console.error("Failed to load backend packages, using static defaults", e);
    }
    // Fallback static list
    setPlans([
      {
        name: "Growth",
        price: "₹3,299 / month",
        description: "Essential ERP toolkit tailored for small building contractors.",
        features: [
          "Executive Summary Dashboard",
          "Company Portfolio Profile",
          "Approval Center workflow",
          "AI Executive Assistant chat access",
          "Basic Account Settings"
        ],
        themeColor: "emerald",
        badge: "Essential"
      },
      {
        name: "Premium",
        price: "₹4,799 / month",
        description: "Complete financial control and site workforce tracking system.",
        features: [
          "Everything in Growth",
          "Financial Command & expense tracking",
          "Safety Center risk analysis logs",
          "Workforce Analysis & allocation statistics"
        ],
        themeColor: "blue",
        badge: "Most Popular"
      },
      {
        name: "Enterprise",
        price: "₹8,999 / month",
        description: "Full-scale construction ERP with AI metrics and strategic planning.",
        features: [
          "Everything in Premium",
          "Sales & Opportunities pipeline",
          "Client Insights & communication tracking",
          "Strategic Planning & projection matrices",
          "Investment Tracker & multi-project audits",
          "Board Reports builder"
        ],
        themeColor: "purple",
        badge: "Complete Suite"
      }
    ]);
  };

  useEffect(() => {
    const savedPeriod = typeof window !== "undefined" ? localStorage.getItem("selected_billing_period") || "" : "";
    if (savedPeriod) setActiveBillingPeriod(savedPeriod);
    const initData = async () => {
      setLoading(true);
      await Promise.all([fetchOrgDetails(), fetchPackages()]);
      setLoading(false);
    };
    initData();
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

  const handleUpgrade = async (tierName: string, chosenPeriod?: string, chosenPrice?: string) => {
    if (!org) return;
    setQrPayTarget({
      tier: tierName,
      period: chosenPeriod || "1 Month (Monthly)",
      price: chosenPrice || "₹4,799",
    });
  };

  const getTierRank = (name: string): number => {
    const n = (name || "").toLowerCase();
    if (n.includes("custom")) return 4;
    if (n.includes("enterprise")) return 3;
    if (n.includes("premium")) return 2;
    if (n.includes("growth")) return 1;
    return 2;
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
        <span className="text-xs text-slate-400 font-medium">Fetching subscription status...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center text-xs text-red-400 bg-red-950/20 border border-red-500/20 rounded-xl">
        {error}
      </div>
    );
  }

  const currentTier = org?.subscriptionTier || "Growth";

  const parseMonthsFromPeriod = (period?: string): number => {
    const lower = (period || "").toLowerCase();
    if (lower.includes("year") || lower.includes("12")) return 12;
    const m = lower.match(/(\d+)/);
    return m ? Math.max(1, parseInt(m[1], 10)) : 1;
  };

  const expiryDateObj: Date | null = (() => {
    if (org?.subscriptionExpiresAt) {
      const d = new Date(org.subscriptionExpiresAt + "T23:59:59");
      if (!Number.isNaN(d.getTime())) return d;
    }
    const base = org?.createdAt ? new Date(org.createdAt) : new Date();
    if (Number.isNaN(base.getTime())) return null;
    base.setMonth(base.getMonth() + parseMonthsFromPeriod(activeBillingPeriod || org?.billingPeriod));
    return base;
  })();

  const isExpired = expiryDateObj ? expiryDateObj.getTime() < Date.now() : false;
  const formattedExpiryDate = expiryDateObj
    ? expiryDateObj.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    : "—";

  return (
    <div className="space-y-8">
      {/* Page Title & Context */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-wide">14. SUBSCRIPTION MANAGEMENT</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">Upgrade or manage your enterprise workspace packages</p>
        </div>
        {org && (
          <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-sm">
            <Crown className="h-5 w-5 text-amber-500 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Current active plan</div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {org.name} — <span className="text-blue-600 dark:text-amber-400">{currentTier}</span>
                {activeBillingPeriod ? <span className="text-slate-400 font-medium"> ({activeBillingPeriod})</span> : null}
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-[11px]">
                <span className="text-slate-500 dark:text-slate-400">
                  Expires on: <strong className={isExpired ? "text-red-500" : "text-emerald-500"}>{formattedExpiryDate}</strong>
                </span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${isExpired ? "bg-red-500/15 text-red-400 border border-red-500/30" : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"}`}>
                  {isExpired ? "Expired — Upgrade / Renew" : "Active"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pricing Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${plans.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"} gap-6`}>
        {plans.map((p) => {
          const isCurrent = currentTier.toLowerCase() === p.name.toLowerCase();
          const isUpdating = updatingTier === p.name;
          const variations = getPlanVariationsList(p);
          const planKey = String(p.id || p.name);
          const effectiveActivePeriod =
            activeBillingPeriod && variations.some((v) => v.duration === activeBillingPeriod)
              ? activeBillingPeriod
              : variations[0]?.duration || "1 Month (Monthly)";
          const selectedVar = selectedPeriodByPlan[planKey] || effectiveActivePeriod;
          const selectedVarObj = variations.find((v) => v.duration === selectedVar) || variations[0];
          const displayPrice = selectedVarObj?.price || p.price;
          const isSamePlanAndPeriod = isCurrent && !isExpired && selectedVar === effectiveActivePeriod;
          
          let cardStyle = "bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm";
          let badgeStyle = "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
          let btnStyle = "bg-emerald-600 hover:bg-emerald-700 !text-white shadow-md";
          let priceColor = "text-slate-900 dark:text-white";

          if (isCurrent) {
            // High-contrast deep navy/slate container with crisp white text
            cardStyle = "bg-[#0b172e] border-blue-500 shadow-xl shadow-blue-500/10 scale-102 relative text-white";
            badgeStyle = "bg-blue-600 !text-white border-blue-500";
            btnStyle = "bg-emerald-600 !text-white cursor-default";
            priceColor = "!text-white";
          } else {
            if (p.themeColor === "blue" || p.name === "Growth") {
              cardStyle = "bg-white dark:bg-[#111A2E] border-slate-200 dark:border-blue-500/20 hover:border-blue-500/40";
              badgeStyle = "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20";
              btnStyle = "bg-blue-600 hover:bg-blue-500 !text-white shadow-md";
            } else if (p.themeColor === "purple" || p.name === "Premium") {
              cardStyle = "bg-white dark:bg-[#111A2E] border-slate-200 dark:border-purple-500/20 hover:border-purple-500/40";
              badgeStyle = "bg-purple-100 text-purple-800 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20";
              btnStyle = "bg-purple-600 hover:bg-purple-500 !text-white shadow-md";
            } else {
              cardStyle = "bg-white dark:bg-[#111A2E] border-slate-200 dark:border-slate-800 hover:border-blue-500/40";
              badgeStyle = "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20";
              btnStyle = "bg-blue-600 hover:bg-blue-500 !text-white shadow-md";
            }
          }

          return (
            <div
              key={p.name}
              className={`border rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${cardStyle}`}
            >
              <div>
                {/* Badge + Active Header */}
                <div className="flex justify-between items-start gap-2 mb-3 min-h-[64px]">
                  <div className="min-w-0">
                    <span 
                      className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border whitespace-nowrap ${badgeStyle}`}
                      style={isCurrent ? { color: "#ffffff" } : undefined}
                    >
                      {p.badge}
                    </span>
                    <h3 
                      className={`text-lg font-bold mt-2 truncate ${isCurrent ? "!text-white" : "text-slate-900 dark:text-white"}`}
                      style={isCurrent ? { color: "#ffffff" } : undefined}
                    >
                      {p.name}
                    </h3>
                  </div>
                  {isCurrent && (
                    <span 
                      className="shrink-0 flex items-center gap-1 text-[11px] font-bold !text-white bg-emerald-600/90 px-2.5 py-1 rounded-full border border-emerald-500"
                      style={{ color: "#ffffff" }}
                    >
                      <ShieldCheck className="h-3.5 w-3.5 !text-white" />
                      Active
                    </span>
                  )}
                </div>

                <p 
                  className={`text-xs mb-4 min-h-[54px] leading-relaxed ${isCurrent ? "!text-slate-200" : "text-slate-600 dark:text-slate-400"}`}
                  style={isCurrent ? { color: "#e2e8f0" } : undefined}
                >
                  {p.description}
                </p>

                {/* Price */}
                <div className={`mb-5 pb-4 border-b ${isCurrent ? "border-slate-700" : "border-slate-200 dark:border-slate-800"}`}>
                  <div className="flex items-baseline gap-1 whitespace-nowrap">
                    <span 
                      className={`${String(displayPrice).toLowerCase().includes("custom") ? "text-sm xl:text-base" : "text-lg xl:text-xl"} font-extrabold tracking-tight whitespace-nowrap ${priceColor}`}
                      style={isCurrent ? { color: "#ffffff" } : undefined}
                    >
                      {String(displayPrice).split("/")[0].trim()}
                    </span>
                    <span 
                      className={`text-[10px] font-medium whitespace-nowrap ${isCurrent ? "!text-slate-300" : "text-slate-500"}`}
                      style={isCurrent ? { color: "#cbd5e1" } : undefined}
                    >
                      / {selectedVar}
                    </span>
                  </div>
                </div>

                {/* Time Period Checkboxes (Synced from Super Admin Plans) */}
                <div className="mb-5 space-y-2 min-h-[192px]">
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider block ${isCurrent ? "!text-slate-300" : "text-slate-500 dark:text-slate-400"}`}
                    style={isCurrent ? { color: "#cbd5e1" } : undefined}
                  >
                    Select Time Period:
                  </span>
                  <div className="space-y-1.5">
                    {variations.map((v) => {
                      const checked = selectedVar === v.duration;
                      return (
                        <label
                          key={v.duration}
                          className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer transition ${
                            checked
                              ? isCurrent
                                ? "bg-red-600/25 border-red-400 text-white"
                                : "bg-red-50 dark:bg-red-950/30 border-red-500 text-slate-900 dark:text-white"
                              : isCurrent
                                ? "bg-slate-900/50 border-slate-700 text-slate-200 hover:border-slate-500"
                                : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <span className="flex items-center gap-2 font-semibold min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setSelectedPeriodByPlan((prev) => ({ ...prev, [planKey]: v.duration }))
                              }
                              className="h-3.5 w-3.5 rounded accent-red-600 cursor-pointer shrink-0"
                            />
                            <span className="truncate">{v.duration}</span>
                          </span>
                          <span className="font-bold whitespace-nowrap shrink-0 text-[11px]">{v.price}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Features (Hidden behind More button) */}
                <div className="mb-6">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`text-[10px] uppercase font-bold tracking-wider ${isCurrent ? "!text-slate-300" : "text-slate-500 dark:text-slate-400"}`}
                      style={isCurrent ? { color: "#cbd5e1" } : undefined}
                    >
                      Features included ({Array.isArray(p.features) ? p.features.length : 0})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedFeaturesByPlan((prev) => ({
                          ...prev,
                          [planKey]: !prev[planKey],
                        }))
                      }
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                        isCurrent
                          ? "bg-white/10 border-white/25 !text-white hover:bg-white/20"
                          : "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {expandedFeaturesByPlan[planKey] ? "Hide" : "More"}
                    </button>
                  </div>

                  {expandedFeaturesByPlan[planKey] && (
                    <div className="space-y-2.5 pt-1">
                      {p.features.map((f: string, i: number) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs">
                          <Check className={`h-4 w-4 shrink-0 mt-0.5 ${isCurrent ? "!text-emerald-400" : "text-emerald-600 dark:text-emerald-400"}`} />
                          <span
                            className={`leading-snug ${isCurrent ? "!text-white" : "text-slate-800 dark:text-slate-200"}`}
                            style={isCurrent ? { color: "#ffffff" } : undefined}
                          >
                            {f}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div>
                <button
                  onClick={() => !isSamePlanAndPeriod && handleUpgrade(p.name, selectedVar, String(displayPrice))}
                  disabled={isSamePlanAndPeriod || isUpdating}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isSamePlanAndPeriod ? btnStyle : "bg-gradient-to-r from-red-600 to-red-800 hover:brightness-110 !text-white shadow-md cursor-pointer"
                  }`}
                  style={{ color: "#ffffff" }}
                >
                  {isUpdating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin !text-white" />
                      <span style={{ color: "#ffffff" }}>Updating plan...</span>
                    </>
                  ) : isSamePlanAndPeriod ? (
                    <>
                      <Check className="h-4 w-4 !text-white" />
                      <span style={{ color: "#ffffff" }}>Current Plan</span>
                    </>
                  ) : isCurrent && isExpired ? (
                    <>
                      <span style={{ color: "#ffffff" }}>Upgrade Plan ({selectedVar})</span>
                      <ArrowUpRight className="h-3.5 w-3.5 !text-white" />
                    </>
                  ) : isCurrent ? (
                    <>
                      <span style={{ color: "#ffffff" }}>Upgrade Plan ({selectedVar})</span>
                      <ArrowUpRight className="h-3.5 w-3.5 !text-white" />
                    </>
                  ) : getTierRank(p.name) < getTierRank(currentTier) ? (
                    <>
                      <span style={{ color: "#ffffff" }}>Downgrade Plan ({selectedVar})</span>
                      <ArrowUpRight className="h-3.5 w-3.5 !text-white" />
                    </>
                  ) : (
                    <>
                      <span style={{ color: "#ffffff" }}>Upgrade Plan ({selectedVar})</span>
                      <ArrowUpRight className="h-3.5 w-3.5 !text-white" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {paymentNotice && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/40 px-4 py-3 text-xs font-semibold text-emerald-300">
          {paymentNotice}
        </div>
      )}

      {/* Payment Submissions & Verification Status */}
      {paymentHistory.length > 0 && (
        <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            UPI QR Payment Submissions &amp; Verification Status
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="text-[10px] uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-2 pr-4">Order ID</th>
                  <th className="py-2 pr-4">Plan</th>
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">UTR / Method</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Remarks / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {paymentHistory.map((tx: any) => (
                  <tr key={tx.id}>
                    <td className="py-2.5 pr-4 font-mono text-white">{tx.orderId}</td>
                    <td className="py-2.5 pr-4">{tx.planTier} ({tx.billingPeriod})</td>
                    <td className="py-2.5 pr-4 font-bold text-emerald-400">{tx.amountLabel}</td>
                    <td className="py-2.5 pr-4 font-mono">{tx.utrNumber} · {tx.paymentMethod}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        tx.paymentStatus === "VERIFIED"
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : tx.paymentStatus === "REJECTED"
                          ? "bg-red-500/15 text-red-300 border border-red-500/30"
                          : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                      }`}>
                        {tx.paymentStatus}
                      </span>
                    </td>
                    <td className="py-2.5">
                      {tx.paymentStatus === "REJECTED" ? (
                        <div className="flex items-center gap-2">
                          <span className="text-red-300 text-[11px]">{tx.rejectionReason || "Verification failed"}</span>
                          <button
                            type="button"
                            onClick={() => setQrPayTarget({ tier: tx.planTier, period: tx.billingPeriod || "1 Month (Monthly)", price: tx.amountLabel || "₹4,799" })}
                            className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[10px] font-bold hover:bg-red-500"
                          >
                            Resubmit
                          </button>
                        </div>
                      ) : tx.paymentStatus === "VERIFIED" ? (
                        <span className="text-emerald-400 text-[11px]">Activated</span>
                      ) : (
                        <span className="text-amber-300 text-[11px]">Awaiting Super Admin verification</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Safety Notice / FAQ */}
      <div className="bg-white dark:bg-[#111A2E]/50 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-blue-500" />
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Enterprise billing terms</h3>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          Upgrades take effect immediately once Super Admin verifies your submitted UPI UTR and payment screenshot. If verification fails, the plan is not upgraded and you can resubmit proof.
        </p>
      </div>

      <UpiQrPaymentModal
        open={Boolean(qrPayTarget)}
        onClose={() => setQrPayTarget(null)}
        planTier={qrPayTarget?.tier || ""}
        billingPeriod={qrPayTarget?.period || "1 Month (Monthly)"}
        amountLabel={qrPayTarget?.price || ""}
        organizationId={org?.id || 1}
        onSubmitted={(tx) => {
          setPaymentNotice(`Payment proof submitted (${tx.orderId} · PENDING_VERIFICATION). Your ${tx.planTier} plan will activate once Super Admin verifies the UTR & screenshot.`);
          if (org?.id) fetchPaymentHistory(org.id);
        }}
      />

      <AIAssistantBar suggestions={["Compare plan features", "Invoice history", "Payment methods", "Subscription analytics"]} />
    </div>
  );
}
