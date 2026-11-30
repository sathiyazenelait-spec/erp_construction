"use client";
import React, { useState, useEffect } from "react";
import { Check, Sparkles, ShieldCheck, Crown, ArrowUpRight, Loader2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface OrgDetails {
  id: number;
  name: string;
  domain: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  subscriptionTier: string;
}

export default function SubscriptionPage() {
  const [org, setOrg] = useState<OrgDetails | null>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingTier, setUpdatingTier] = useState<string | null>(null);
  const [error, setError] = useState("");

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    };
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

      const res = await fetch(`http://localhost:8081/api/organizations/${orgId}`, {
        headers: getHeaders()
      });
      if (!res.ok) throw new Error("Failed to load organization subscription info.");
      const data = await res.json();
      setOrg(data);
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    }
  };

  const fetchPackages = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/packages", {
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
    const initData = async () => {
      setLoading(true);
      await Promise.all([fetchOrgDetails(), fetchPackages()]);
      setLoading(false);
    };
    initData();
  }, []);

  const handleUpgrade = async (tierName: string) => {
    if (!org) return;
    try {
      setUpdatingTier(tierName);
      const res = await fetch(`http://localhost:8081/api/organizations/${org.id}/subscription?tier=${tierName}`, {
        method: "PUT",
        headers: getHeaders()
      });
      if (!res.ok) throw new Error("Failed to upgrade plan.");
      
      const updatedOrg = await res.json();
      setOrg(updatedOrg);
      localStorage.setItem("selected_login_tier", tierName);
      
      // Give a tiny timeout for success state, then reload page to update navigation sidebar
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    } catch (err: any) {
      alert(err.message);
      setUpdatingTier(null);
    }
  };

  // plans loaded dynamically from packages API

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
            <Crown className="h-5 w-5 text-amber-500" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Current active plan</div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">{org.name} — <span className="text-blue-600 dark:text-amber-400">{currentTier}</span></div>
            </div>
          </div>
        )}
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => {
          const isCurrent = currentTier.toLowerCase() === p.name.toLowerCase();
          const isUpdating = updatingTier === p.name;
          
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
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span 
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${badgeStyle}`}
                      style={isCurrent ? { color: "#ffffff" } : undefined}
                    >
                      {p.badge}
                    </span>
                    <h3 
                      className={`text-xl font-bold mt-2 ${isCurrent ? "!text-white" : "text-slate-900 dark:text-white"}`}
                      style={isCurrent ? { color: "#ffffff" } : undefined}
                    >
                      {p.name}
                    </h3>
                  </div>
                  {isCurrent && (
                    <span 
                      className="flex items-center gap-1 text-[11px] font-bold !text-white bg-emerald-600/90 px-2.5 py-1 rounded-full border border-emerald-500"
                      style={{ color: "#ffffff" }}
                    >
                      <ShieldCheck className="h-4 w-4 !text-white" />
                      Active
                    </span>
                  )}
                </div>

                <p 
                  className={`text-xs mb-6 min-h-[36px] leading-relaxed ${isCurrent ? "!text-slate-200" : "text-slate-600 dark:text-slate-400"}`}
                  style={isCurrent ? { color: "#e2e8f0" } : undefined}
                >
                  {p.description}
                </p>

                {/* Price */}
                <div className={`mb-6 pb-6 border-b ${isCurrent ? "border-slate-700" : "border-slate-200 dark:border-slate-800"}`}>
                  {p.price.includes("/") ? (
                    <div className="flex items-baseline gap-1">
                      <span 
                        className={`text-3xl font-extrabold tracking-tight ${priceColor}`}
                        style={isCurrent ? { color: "#ffffff" } : undefined}
                      >
                        {p.price.split("/")[0].trim()}
                      </span>
                      <span 
                        className={`text-xs font-medium ${isCurrent ? "!text-slate-300" : "text-slate-500"}`}
                        style={isCurrent ? { color: "#cbd5e1" } : undefined}
                      >
                        / {p.price.split("/")[1].trim()}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span 
                        className={`text-3xl font-extrabold tracking-tight ${priceColor}`}
                        style={isCurrent ? { color: "#ffffff" } : undefined}
                      >
                        {p.price}
                      </span>
                      <span 
                        className={`text-xs font-medium ${isCurrent ? "!text-slate-300" : "text-slate-500"}`}
                        style={isCurrent ? { color: "#cbd5e1" } : undefined}
                      >
                        / month
                      </span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <span 
                    className={`text-[10px] uppercase font-bold tracking-wider block ${isCurrent ? "!text-slate-300" : "text-slate-500 dark:text-slate-400"}`}
                    style={isCurrent ? { color: "#cbd5e1" } : undefined}
                  >
                    Features included:
                  </span>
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
              </div>

              {/* Action Button */}
              <div>
                <button
                  onClick={() => !isCurrent && handleUpgrade(p.name)}
                  disabled={isCurrent || isUpdating}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${btnStyle}`}
                  style={{ color: "#ffffff" }}
                >
                  {isUpdating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin !text-white" />
                      <span style={{ color: "#ffffff" }}>Upgrading plan...</span>
                    </>
                  ) : isCurrent ? (
                    <>
                      <Check className="h-4 w-4 !text-white" />
                      <span style={{ color: "#ffffff" }}>Current Plan</span>
                    </>
                  ) : (
                    <>
                      <span style={{ color: "#ffffff" }}>Upgrade Plan</span>
                      <ArrowUpRight className="h-3.5 w-3.5 !text-white" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Notice / FAQ */}
      <div className="bg-white dark:bg-[#111A2E]/50 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-blue-500" />
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Enterprise billing terms</h3>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          Upgrades take effect immediately. Features corresponding to the upgraded tier will become visible in the navigation sidebar upon automatic workspace refresh. The difference will be added to the next invoice cycle automatically.
        </p>
      </div>

      <AIAssistantBar suggestions={["Compare plan features", "Invoice history", "Payment methods", "Subscription analytics"]} />
    </div>
  );
}
