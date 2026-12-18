"use client";
import React, { useEffect, useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Crown, RefreshCw } from "lucide-react";
import UpiQrPaymentModal from "@/components/UpiQrPaymentModal";
import { getOrgAdminHeaders, getOrgAdminOrgId, getPlanVariationsList } from "@/lib/orgAdminApi";

export default function OrgAdminSubscriptionPage() {
  const [orgId, setOrgId] = useState<number>(1);
  const [plans, setPlans] = useState<any[]>([]);
  const [orgDetails, setOrgDetails] = useState<any>(null);
  const [paymentHistory, setPaymentHistory] = useState<any[]>([]);
  const [selectedPeriodByPlan, setSelectedPeriodByPlan] = useState<Record<string, string>>({});
  const [qrPayTarget, setQrPayTarget] = useState<{ tier: string; period: string; price: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadSubscription = async (currentOrgId: number) => {
    setLoading(true);
    try {
      const headers = getOrgAdminHeaders();
      const [pkgRes, orgRes, payRes] = await Promise.all([
        fetch("http://localhost:8081/api/packages", { headers, cache: "no-store" }),
        fetch(`http://localhost:8081/api/organizations/${currentOrgId}`, { headers, cache: "no-store" }),
        fetch(`http://localhost:8081/api/payments/org/${currentOrgId}`, { headers, cache: "no-store" }),
      ]);
      if (pkgRes.ok) setPlans(await pkgRes.json());
      if (orgRes.ok) setOrgDetails(await orgRes.json());
      if (payRes.ok) setPaymentHistory(await payRes.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = getOrgAdminOrgId();
    setOrgId(id);
    loadSubscription(id);
  }, []);

  const getTierRank = (name: string) => {
    const n = (name || "").toLowerCase();
    if (n.includes("custom")) return 4;
    if (n.includes("enterprise")) return 3;
    if (n.includes("premium")) return 2;
    return 1;
  };

  const currentTier = orgDetails?.subscriptionTier || "Enterprise";
  const activeBillingPeriod = orgDetails?.billingPeriod || "";
  const expiryDateObj = orgDetails?.subscriptionExpiresAt ? new Date(orgDetails.subscriptionExpiresAt + "T23:59:59") : null;
  const isExpired = expiryDateObj ? expiryDateObj.getTime() < Date.now() : false;
  const formattedExpiry = expiryDateObj
    ? expiryDateObj.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    : "Active Cycle";

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-red-400">Organization Admin</div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2 mt-0.5">
            <Crown className="h-6 w-6 text-amber-400" /> Subscription Plans &amp; Upgrade
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Active: <strong className="text-white">{currentTier}</strong> {activeBillingPeriod ? `(${activeBillingPeriod})` : ""} • Expires:{" "}
            <strong className={isExpired ? "text-red-400" : "text-emerald-400"}>{formattedExpiry}</strong>
          </p>
        </div>
        <button
          onClick={() => loadSubscription(orgId)}
          className="px-3.5 py-2 rounded-xl bg-[#0e1628] border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <section className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5 space-y-5">
        <div className={`grid grid-cols-1 md:grid-cols-2 ${plans.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"} gap-4`}>
          {plans.map((p) => {
            const isCurrent = currentTier.toLowerCase() === (p.name || "").toLowerCase();
            const variations = getPlanVariationsList(p);
            const planKey = String(p.id || p.name);
            const effectiveActive = activeBillingPeriod && variations.some((v) => v.duration === activeBillingPeriod)
              ? activeBillingPeriod
              : variations[0]?.duration || "1 Month (Monthly)";
            const selectedVar = selectedPeriodByPlan[planKey] || effectiveActive;
            const selectedObj = variations.find((v) => v.duration === selectedVar) || variations[0];
            const displayPrice = selectedObj?.price || p.price;
            const isSame = isCurrent && !isExpired && selectedVar === effectiveActive;

            return (
              <div key={planKey} className={`rounded-xl border p-4 flex flex-col justify-between gap-4 ${isCurrent ? "bg-[#0b172e] border-red-500" : "bg-[#080d18] border-slate-800"}`}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-200">{p.badge}</span>
                    {isCurrent && <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">Active</span>}
                  </div>
                  <div className="text-lg font-bold text-white mt-2">{p.name}</div>
                  <div className="flex items-baseline gap-1 whitespace-nowrap mt-1">
                    <span className={`${String(displayPrice).toLowerCase().includes("custom") ? "text-sm xl:text-base" : "text-lg xl:text-xl"} font-extrabold text-white whitespace-nowrap`}>
                      {String(displayPrice).split("/")[0].trim()}
                    </span>
                    <span className="text-[10px] font-normal text-slate-400 whitespace-nowrap">/ {selectedVar}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 mb-3">{p.description}</p>

                  <div className="space-y-1.5">
                    {variations.map((v) => {
                      const checked = selectedVar === v.duration;
                      return (
                        <label key={v.duration} className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-[11px] cursor-pointer ${checked ? "bg-red-600/20 border-red-400 text-white" : "bg-slate-900/60 border-slate-800 text-slate-300"}`}>
                          <span className="flex items-center gap-2 font-semibold">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => setSelectedPeriodByPlan((prev) => ({ ...prev, [planKey]: v.duration }))}
                              className="h-3.5 w-3.5 accent-red-600"
                            />
                            {v.duration}
                          </span>
                          <span className="font-bold">{v.price}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <button
                  disabled={isSame}
                  onClick={() => !isSame && setQrPayTarget({ tier: p.name, period: selectedVar, price: String(displayPrice) })}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${
                    isSame
                      ? "bg-emerald-600 text-white cursor-default"
                      : "bg-gradient-to-r from-red-600 to-red-800 hover:brightness-110 text-white"
                  }`}
                >
                  {isSame ? (
                    <><Check className="h-3.5 w-3.5" /> Current Plan</>
                  ) : getTierRank(p.name) < getTierRank(currentTier) ? (
                    <>Downgrade Plan ({selectedVar}) <ArrowUpRight className="h-3.5 w-3.5" /></>
                  ) : (
                    <>Upgrade Plan ({selectedVar}) <ArrowUpRight className="h-3.5 w-3.5" /></>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {paymentHistory.length > 0 && (
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              UPI QR Payment Submissions &amp; Verification Status
            </div>
            <div className="space-y-1.5 text-xs">
              {paymentHistory.map((tx: any) => (
                <div key={tx.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#080d18] border border-slate-800">
                  <div>
                    <span className="font-mono font-bold text-white">{tx.orderId}</span>
                    <span className="text-slate-400"> · {tx.planTier} ({tx.billingPeriod}) · </span>
                    <span className="text-emerald-400 font-bold">{tx.amountLabel}</span>
                    <span className="text-slate-400"> · UTR: </span>
                    <span className="font-mono text-slate-200">{tx.utrNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      tx.paymentStatus === "VERIFIED"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : tx.paymentStatus === "REJECTED"
                        ? "bg-red-500/15 text-red-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}>
                      {tx.paymentStatus}
                    </span>
                    {tx.paymentStatus === "REJECTED" && (
                      <button
                        type="button"
                        onClick={() => setQrPayTarget({ tier: tx.planTier, period: tx.billingPeriod || "1 Month (Monthly)", price: tx.amountLabel || "₹4,799" })}
                        className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold"
                      >
                        Resubmit
                      </button>
                    )}
                  </div>
                  {tx.rejectionReason && (
                    <div className="w-full text-[11px] text-red-300">Reason: {tx.rejectionReason}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <UpiQrPaymentModal
        open={Boolean(qrPayTarget)}
        onClose={() => setQrPayTarget(null)}
        planTier={qrPayTarget?.tier || ""}
        billingPeriod={qrPayTarget?.period || "1 Month (Monthly)"}
        amountLabel={qrPayTarget?.price || ""}
        organizationId={orgId}
        onSubmitted={(tx) => {
          setPaymentHistory((prev) => [tx, ...prev]);
          showToast(`Payment submitted (${tx.orderId} · PENDING_VERIFICATION). Plan activates after Super Admin verifies.`);
        }}
      />
    </div>
  );
}
