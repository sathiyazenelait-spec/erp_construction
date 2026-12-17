export interface ActiveOrgContext {
  orgId: number | null;
  orgName: string;
  logoUrl: string | null;
  subscriptionTier: string;
  customRoles: string[] | null;
  customFeatures: string[] | null;
  packageAllowedRoles: string[] | null;
  activeRoleEnums: Set<string>;
  activePortalSlugs: Set<string>;
}

const LABEL_TO_ROLE_META: Record<string, { enumKey: string; slug: string }> = {
  "chairman": { enumKey: "ROLE_CHAIRMAN", slug: "chairman" },
  "managing director": { enumKey: "ROLE_MD", slug: "md" },
  "project director": { enumKey: "ROLE_PROJECT_DIRECTOR", slug: "project-director" },
  "business development director": { enumKey: "ROLE_BUSINESS_DIRECTOR", slug: "business-director" },
  "finance director": { enumKey: "ROLE_FINANCE_DIRECTOR", slug: "finance-director" },
  "construction manager": { enumKey: "ROLE_CONSTRUCTION_MANAGER", slug: "construction-manager" },
  "project manager": { enumKey: "ROLE_PROJECT_MANAGER", slug: "project-manager" },
  "quantity surveyor": { enumKey: "ROLE_QUANTITY_SURVEYOR", slug: "quantity-surveyor" },
  "procurement manager": { enumKey: "ROLE_PROCUREMENT_MANAGER", slug: "procurement-manager" },
  "finance & accounts": { enumKey: "ROLE_FINANCE_ACCOUNTS", slug: "finance-accounts" },
  "site management": { enumKey: "ROLE_SITE_MANAGEMENT", slug: "site-management" },
  "workforce manager": { enumKey: "ROLE_WORKFORCE_MANAGER", slug: "workforce-manager" },
  "workforce & labour": { enumKey: "ROLE_WORKFORCE_MANAGER", slug: "workforce-manager" },
  "subcontractor": { enumKey: "ROLE_SUBCONTRACTOR", slug: "subcontractor" },
  "senior site engineer": { enumKey: "ROLE_SENIOR_SITE_ENGINEER", slug: "senior-site-engineer" },
  "digital marketing tl": { enumKey: "ROLE_DIGITAL_MARKETING_TL", slug: "digital-marketing-tl" },
  "digital marketing executive": { enumKey: "ROLE_DIGITAL_MARKETING_EXECUTIVE", slug: "digital-marketing-executive" },
  "sales executive": { enumKey: "ROLE_SALES_EXECUTIVE", slug: "sales-executive" },
  "marketing manager": { enumKey: "ROLE_MARKETING_MANAGER", slug: "marketing-manager" },
  "hr manager": { enumKey: "ROLE_HR_MANAGER", slug: "hr-manager" },
  "qa/qc engineer": { enumKey: "ROLE_QA_QC_ENGINEER", slug: "qa-qc-engineer" },
  "store manager": { enumKey: "ROLE_STORE_MANAGER", slug: "store-manager" },
  "client portal": { enumKey: "ROLE_CUSTOMER", slug: "client-portal" },
  "customer / client portal": { enumKey: "ROLE_CUSTOMER", slug: "client-portal" },
  "vendor portal": { enumKey: "ROLE_VENDOR", slug: "vendor-portal" },
  "vendor / material supplier": { enumKey: "ROLE_VENDOR", slug: "vendor-portal" },
  "vendor / supplier portal": { enumKey: "ROLE_VENDOR", slug: "vendor-portal" },
  "admin": { enumKey: "ROLE_ORG_ADMIN", slug: "org-admin" },
  "org admin": { enumKey: "ROLE_ORG_ADMIN", slug: "org-admin" },
};

const GROWTH_SLUGS = [
  "chairman",
  "org-admin",
  "project-manager",
  "senior-site-engineer",
  "site-management",
  "construction-manager",
  "subcontractor",
  "workforce-manager",
];

const PREMIUM_SLUGS = [
  "chairman",
  "org-admin",
  "md",
  "project-director",
  "project-manager",
  "construction-manager",
  "quantity-surveyor",
  "procurement-manager",
  "store-manager",
  "qa-qc-engineer",
  "finance-accounts",
  "hr-manager",
  "sales-executive",
  "site-management",
  "subcontractor",
];

function computeActiveSets(
  tier: string,
  customRoles: string[] | null,
  packageAllowedRoles: string[] | null
): { enums: Set<string>; slugs: Set<string> } {
  const enums = new Set<string>();
  const slugs = new Set<string>();
  const t = (tier || "Enterprise").toLowerCase();

  // 1. Customizable org: strictly use customRoles from MySQL
  if (t.includes("custom") && customRoles !== null) {
    for (const lbl of customRoles) {
      const meta = LABEL_TO_ROLE_META[String(lbl || "").trim().toLowerCase()];
      if (meta) {
        enums.add(meta.enumKey);
        slugs.add(meta.slug);
      }
    }
    return { enums, slugs };
  }

  // 2. Standard package with explicit allowedRoles configured in Super Admin
  if (packageAllowedRoles && packageAllowedRoles.length > 0) {
    for (const lbl of packageAllowedRoles) {
      const meta = LABEL_TO_ROLE_META[String(lbl || "").trim().toLowerCase()];
      if (meta) {
        enums.add(meta.enumKey);
        slugs.add(meta.slug);
      }
    }
    return { enums, slugs };
  }

  // 3. Fallback tier defaults
  if (t === "growth") {
    for (const meta of Object.values(LABEL_TO_ROLE_META)) {
      if (GROWTH_SLUGS.includes(meta.slug)) {
        enums.add(meta.enumKey);
        slugs.add(meta.slug);
      }
    }
    return { enums, slugs };
  }
  if (t === "premium") {
    for (const meta of Object.values(LABEL_TO_ROLE_META)) {
      if (PREMIUM_SLUGS.includes(meta.slug)) {
        enums.add(meta.enumKey);
        slugs.add(meta.slug);
      }
    }
    return { enums, slugs };
  }

  // Enterprise / All
  for (const meta of Object.values(LABEL_TO_ROLE_META)) {
    enums.add(meta.enumKey);
    slugs.add(meta.slug);
  }
  return { enums, slugs };
}

export async function loadActiveOrgContext(): Promise<ActiveOrgContext> {
  let orgId: number | null = null;
  let orgName = "";
  let logoUrl: string | null = null;
  let subscriptionTier = "Enterprise";
  let customRoles: string[] | null = null;
  let customFeatures: string[] | null = null;
  let packageAllowedRoles: string[] | null = null;

  if (typeof window !== "undefined") {
    const savedId = localStorage.getItem("selected_login_org_id");
    if (savedId && !Number.isNaN(Number(savedId)) && Number(savedId) > 0) {
      orgId = Number(savedId);
    }
    orgName = localStorage.getItem("selected_login_org") || "";
    subscriptionTier = localStorage.getItem("selected_login_tier") || "Enterprise";

    // If orgId wasn't stored yet, try matching selected_login_org by name or fallback to session
    try {
      if (!orgId && orgName.trim()) {
        const allRes = await fetch("http://localhost:8081/api/organizations", { cache: "no-store" });
        if (allRes.ok) {
          const allOrgs = await allRes.json();
          if (Array.isArray(allOrgs)) {
            const matched = allOrgs.find(
              (o: any) => String(o?.name || "").trim().toLowerCase() === orgName.trim().toLowerCase()
            );
            if (matched?.id) {
              orgId = Number(matched.id);
              localStorage.setItem("selected_login_org_id", String(orgId));
            }
          }
        }
      }
      if (!orgId) {
        const sessRaw = localStorage.getItem("buildcon_session");
        if (sessRaw) {
          const sess = JSON.parse(sessRaw);
          if (sess?.organizationId) orgId = Number(sess.organizationId);
        }
      }
    } catch {}

    try {
      if (orgId) {
        const orgRes = await fetch(`http://localhost:8081/api/organizations/${orgId}`, { cache: "no-store" });
        if (orgRes.ok) {
          const orgData = await orgRes.json();
          if (orgData?.name) {
            orgName = orgData.name;
            localStorage.setItem("selected_login_org", orgName);
          }
          if (typeof orgData?.logoUrl === "string" && orgData.logoUrl.trim()) {
            logoUrl = orgData.logoUrl.trim();
          }
          if (orgData?.subscriptionTier) {
            subscriptionTier = orgData.subscriptionTier;
            localStorage.setItem("selected_login_tier", subscriptionTier);
          }
          if (Array.isArray(orgData?.customRoles)) {
            customRoles = orgData.customRoles;
          }
          if (Array.isArray(orgData?.customFeatures)) {
            customFeatures = orgData.customFeatures;
          }
        }
      }

      const pkgRes = await fetch("http://localhost:8081/api/packages", { cache: "no-store" });
      if (pkgRes.ok) {
        const pkgs = await pkgRes.json();
        if (Array.isArray(pkgs)) {
          const matchedPkg = pkgs.find(
            (p: any) => String(p?.name || "").trim().toLowerCase() === subscriptionTier.trim().toLowerCase()
          );
          if (matchedPkg && Array.isArray(matchedPkg.allowedRoles) && matchedPkg.allowedRoles.length > 0) {
            packageAllowedRoles = matchedPkg.allowedRoles;
          }
        }
      }
    } catch {}
  }

  const { enums, slugs } = computeActiveSets(subscriptionTier, customRoles, packageAllowedRoles);
  return {
    orgId,
    orgName,
    logoUrl,
    subscriptionTier,
    customRoles,
    customFeatures,
    packageAllowedRoles,
    activeRoleEnums: enums,
    activePortalSlugs: slugs,
  };
}

const HREF_TO_ROLE_FEATURE: Record<string, { role: string; feature: string }> = {
  // Chairman
  "/chairman": { role: "Chairman", feature: "Executive Summary Dashboard" },
  "/chairman/approvals": { role: "Chairman", feature: "Board Approvals (3D Models & CapEx)" },
  "/chairman/financial": { role: "Chairman", feature: "Financial Command Center" },
  "/chairman/portfolio": { role: "Chairman", feature: "Company Portfolio" },
  "/chairman/sales": { role: "Chairman", feature: "Sales & Opportunities" },
  "/chairman/clients": { role: "Chairman", feature: "Client Directory 360°" },
  "/chairman/workforce": { role: "Chairman", feature: "Workforce Analysis" },
  "/chairman/safety": { role: "Chairman", feature: "Safety Center" },
  "/chairman/strategy": { role: "Chairman", feature: "Strategic Planning (SWOT)" },
  "/chairman/investments": { role: "Chairman", feature: "Investment Tracker" },
  "/chairman/board": { role: "Chairman", feature: "Board Reports" },
  "/chairman/ai": { role: "Chairman", feature: "AI Executive Assistant" },
  "/chairman/settings": { role: "Chairman", feature: "Organization Settings & Logo" },
  "/chairman/forgot-passwords": { role: "Chairman", feature: "Password Reset Approvals" },
  // Managing Director
  "/md": { role: "Managing Director", feature: "MD Executive Command" },
  "/md/projects": { role: "Managing Director", feature: "Projects Overview" },
  "/md/departments": { role: "Managing Director", feature: "Departments & Resources" },
  "/md/resources": { role: "Managing Director", feature: "Departments & Resources" },
  "/md/financial": { role: "Managing Director", feature: "Financial & Sales Oversight" },
  "/md/sales": { role: "Managing Director", feature: "Financial & Sales Oversight" },
  "/md/clients": { role: "Managing Director", feature: "Financial & Sales Oversight" },
  "/md/risk": { role: "Managing Director", feature: "Risk & Safety Audits" },
  "/md/safety": { role: "Managing Director", feature: "Risk & Safety Audits" },
  "/md/procurement": { role: "Managing Director", feature: "Procurement Oversight" },
  // Project Director
  "/project-director": { role: "Project Director", feature: "Portfolio Command" },
  "/project-director/portfolio": { role: "Project Director", feature: "Portfolio Command" },
  "/project-director/budget": { role: "Project Director", feature: "Budget Control" },
  "/project-director/delays": { role: "Project Director", feature: "Delay & Risk Analysis" },
  "/project-director/monitoring": { role: "Project Director", feature: "Site Monitoring" },
  // Business Development Director
  "/business-director": { role: "Business Development Director", feature: "BD Overview" },
  "/business-director/leads": { role: "Business Development Director", feature: "Leads Management" },
  "/business-director/opportunities": { role: "Business Development Director", feature: "Opportunities" },
  "/business-director/crm": { role: "Business Development Director", feature: "Clients & CRM" },
  "/business-director/marketing": { role: "Business Development Director", feature: "Marketing Analytics" },
  "/business-director/pipeline": { role: "Business Development Director", feature: "Sales Pipeline" },
  "/business-director/proposals": { role: "Business Development Director", feature: "Proposals" },
  "/business-director/tenders": { role: "Business Development Director", feature: "Tenders & Procurement" },
  "/business-director/competitor": { role: "Business Development Director", feature: "Competitor Analysis" },
  "/business-director/targets": { role: "Business Development Director", feature: "Targets & Incentives" },
  "/business-director/team": { role: "Business Development Director", feature: "Team Performance" },
  "/business-director/ai": { role: "Business Development Director", feature: "AI Assistant" },
  // Construction Manager
  "/construction-manager": { role: "Construction Manager", feature: "Site Monitoring (Live)" },
  "/construction-manager/site-monitoring": { role: "Construction Manager", feature: "Site Monitoring (Live)" },
  "/construction-manager/daily-site-reports": { role: "Construction Manager", feature: "Daily Site Reports (DSR)" },
  "/construction-manager/delay-management": { role: "Construction Manager", feature: "Delay Management & AI Risk" },
  "/construction-manager/equipment-monitoring": { role: "Construction Manager", feature: "Equipment Monitoring" },
  "/construction-manager/procurement": { role: "Construction Manager", feature: "Procurement & Workforce" },
  "/construction-manager/workforce": { role: "Construction Manager", feature: "Procurement & Workforce" },
};

export function isHrefAllowedForCustomOrg(
  href: string,
  tier: string,
  customFeatures: string[] | null
): boolean {
  if (!tier || !tier.toLowerCase().includes("custom")) return true;
  if (!Array.isArray(customFeatures)) return true;

  // Check if per-role scoped features ("Role::Feature") are configured
  const hasScoped = customFeatures.some((f) => f.includes("::"));
  if (!hasScoped) return true;

  const mapping = HREF_TO_ROLE_FEATURE[href];
  if (!mapping) return true;

  const key = `${mapping.role}::${mapping.feature}`.toLowerCase();
  return customFeatures.some((f) => f.trim().toLowerCase() === key);
}

export async function fetchOrgCustomFeatures(orgId: number): Promise<{
  subscriptionTier: string;
  customFeatures: string[] | null;
}> {
  try {
    const res = await fetch(`http://localhost:8081/api/organizations/${orgId}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      return {
        subscriptionTier: data?.subscriptionTier || "Enterprise",
        customFeatures: Array.isArray(data?.customFeatures) ? data.customFeatures : null,
      };
    }
  } catch {}
  return { subscriptionTier: "Enterprise", customFeatures: null };
}
