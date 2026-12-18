"use client";

export type Role = "chairman" | "md" | "project-director" | "business-director" | "finance-director" | "super-admin" | "admin" | "org-admin" | "construction-manager" | "marketing-manager" | "hr-manager" | "digital-marketing-tl" | "digital-marketing-executive" | "sales-executive" | "project-manager" | "quantity-surveyor" | "procurement-manager" | "finance-accounts" | "site-management" | "workforce-manager" | "subcontractor" | "senior-site-engineer" | "qa-qc-engineer" | "store-manager" | "customer" | "vendor" | "client-portal" | "vendor-portal";

export interface Session { email: string; role: Role; name: string; organizationId?: number; userId?: number; trialExpired?: boolean; }

const KEY = "buildcon_session";
let lastAuthError = "";

export function getLastAuthError(): string {
  return lastAuthError;
}

export async function login(email: string, password: string, allowedRoles: Role[]): Promise<Session | null> {
  lastAuthError = "";
  try {
    const cleanEmail = (email || "").trim();
    const cleanPassword = (password || "").trim();
    if (!cleanEmail || !cleanPassword) return null;

    const isSuperAdminOnly = allowedRoles.length > 0 && allowedRoles.every((r) => r === "super-admin" || r === "admin");
    const rawOrgId = typeof window !== "undefined" ? localStorage.getItem("selected_login_org_id") : null;
    const selectedOrgId = !isSuperAdminOnly && rawOrgId && !Number.isNaN(Number(rawOrgId)) ? Number(rawOrgId) : undefined;

    if (!isSuperAdminOnly && !selectedOrgId) {
      lastAuthError = "Please select and unlock an organization on the home page first.";
      return null;
    }

    let res: Response | null = null;
    try {
      res = await fetch("http://localhost:8081/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cleanEmail,
          password: cleanPassword,
          ...(selectedOrgId ? { organizationId: selectedOrgId } : {})
        })
      });

      // If unauthorized, attempt standard alias password pairing automatically
      if (res && res.status === 401) {
        let altPassword: string | null = null;
        if (cleanPassword === "password123") {
          if (cleanEmail.includes("bd")) altPassword = "bd123";
          else if (cleanEmail.includes("fd")) altPassword = "fd123";
          else if (cleanEmail.includes("md")) altPassword = "md123";
          else if (cleanEmail.includes("pd")) altPassword = "pd123";
        } else if (["bd123", "fd123", "md123", "pd123"].includes(cleanPassword)) {
          altPassword = "password123";
        }

        if (altPassword) {
          const resAlt = await fetch("http://localhost:8081/api/auth/signin", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: cleanEmail,
              password: altPassword,
              ...(selectedOrgId ? { organizationId: selectedOrgId } : {})
            })
          });
          if (resAlt.ok || resAlt.status === 403) {
            res = resAlt;
          }
        }
      }
    } catch {
      res = await fetch("http://localhost:8081/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cleanEmail,
          password: cleanPassword,
          ...(selectedOrgId ? { organizationId: selectedOrgId } : {})
        })
      });
    }
    
    if (res && res.ok) {
      const data = await res.json();
      // Map returned roles (e.g. ROLE_CHAIRMAN) back to local role types
      let matchedRole: Role | null = null;
      const backendRoles = data.roles || [];
      
      for (const r of backendRoles) {
        const cleaned = r.replace("ROLE_", "").toLowerCase().replace(/_/g, "-");
        matchedRole = cleaned as Role;
      }

      // Defense-in-depth: block cross-organization users on the client as well
      if (!isSuperAdminOnly && selectedOrgId && Number(data.organizationId) !== selectedOrgId) {
        lastAuthError = "Access denied. Your account does not belong to the selected organization.";
        return null;
      }
      
      if (matchedRole && allowedRoles.includes(matchedRole)) {
        const s: Session = { 
          email: data.email || email, 
          role: matchedRole, 
          name: data.username,
          organizationId: data.organizationId,
          userId: data.id,
          trialExpired: data.trialExpired
        };
        localStorage.setItem(KEY, JSON.stringify(s));
        localStorage.setItem("buildcon_token", data.token); // Use token property from backend
        return s;
      } else {
        lastAuthError = "Invalid credentials or role mismatch.";
      }
    } else if (res && !res.ok) {
      if (res.status >= 502 && res.status <= 504) {
        lastAuthError = "Backend server down";
      } else {
        const errData = await res.json().catch(() => null);
        if (errData?.message) {
          lastAuthError = String(errData.message).replace(/^Error:\s*/i, "");
        }
      }
    }
  } catch (e) {
    console.error("Backend signin failed", e);
    lastAuthError = "Backend server down";
  }

  return null;
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}

export function logout() { 
  localStorage.removeItem(KEY);
  localStorage.removeItem("buildcon_token");
}

export function homeForRole(role: Role): string {
  switch (role) {
    case "chairman": return "/chairman";
    case "md": return "/md";
    case "project-director": return "/project-director";
    case "business-director": return "/business-director";
    case "finance-director": return "/finance-director";
    case "super-admin":
    case "admin": return "/super-admin";
    case "org-admin": return "/org-admin";
    case "construction-manager": return "/construction-manager";
    case "marketing-manager": return "/marketing-manager";
    case "digital-marketing-tl": return "/digital-marketing-tl";
    case "digital-marketing-executive": return "/digital-marketing-executive";
    case "sales-executive": return "/sales-executive";
    case "project-manager": return "/project-manager";
    case "quantity-surveyor": return "/quantity-surveyor";
    case "procurement-manager": return "/procurement-manager";
    case "finance-accounts": return "/finance-accounts";
    case "site-management": return "/site-management";
    case "workforce-manager": return "/workforce-manager";
    case "subcontractor": return "/subcontractor";
    case "senior-site-engineer": return "/senior-site-engineer";
    case "hr-manager": return "/hr-manager";
    case "qa-qc-engineer": return "/qa-qc-engineer";
    case "store-manager": return "/store-manager";
    case "customer":
    case "client-portal": return "/client-portal";
    case "vendor":
    case "vendor-portal": return "/vendor-portal";
  }
}
