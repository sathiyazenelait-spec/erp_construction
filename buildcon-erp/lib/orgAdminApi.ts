import { getSession } from "@/lib/auth";

export interface PlanVariationPrice {
  duration: string;
  price: string;
  enabled?: boolean;
}

export function getOrgAdminOrgId(): number {
  const s = getSession();
  return s?.organizationId || 1;
}

export function getOrgAdminHeaders(): Record<string, string> {
  const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export function getPlanVariationsList(p: any): PlanVariationPrice[] {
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
    return {
      duration: v,
      price: baseMonthly > 0 ? `₹${(baseMonthly * months).toLocaleString("en-IN")}` : p?.price || "Custom Quote",
    };
  });
}

export function isAdminFeatureAllowed(
  featureName: string,
  minTier: "growth" | "premium" | "enterprise",
  tier: string,
  customFeatures: string[] | null
): boolean {
  const normalizedTier = (tier || "Enterprise").toLowerCase();
  if (normalizedTier.includes("custom") && customFeatures !== null) {
    const adminScoped = customFeatures.filter((f) => f.startsWith("Admin::"));
    if (adminScoped.length > 0) return customFeatures.includes(`Admin::${featureName}`);
    return true;
  }
  if (normalizedTier === "growth" || normalizedTier === "basic" || normalizedTier === "trial") {
    return minTier === "growth";
  }
  if (normalizedTier === "premium") {
    return minTier === "growth" || minTier === "premium";
  }
  return true;
}
