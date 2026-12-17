"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Users, ShieldAlert, CheckCircle } from "lucide-react";
import OrganizationLogo, { OrganizationName } from "@/components/OrganizationLogo";
import { loadActiveOrgContext } from "@/lib/orgRolesHelper";

const ROLES_MAP: Record<string, string> = {
  "ROLE_CHAIRMAN": "Chairman",
  "ROLE_MD": "Managing Director",
  "ROLE_PROJECT_DIRECTOR": "Project Director",
  "ROLE_BUSINESS_DIRECTOR": "Business Development Director",
  "ROLE_FINANCE_DIRECTOR": "Finance Director",
  "ROLE_CONSTRUCTION_MANAGER": "Construction Manager",
  "ROLE_PROJECT_MANAGER": "Project Manager",
  "ROLE_QUANTITY_SURVEYOR": "Quantity Surveyor",
  "ROLE_PROCUREMENT_MANAGER": "Procurement Manager",
  "ROLE_FINANCE_ACCOUNTS": "Finance & Accounts",
  "ROLE_SITE_MANAGEMENT": "Site Management",
  "ROLE_WORKFORCE_MANAGER": "Workforce Manager",
  "ROLE_SUBCONTRACTOR": "Subcontractor",
  "ROLE_SENIOR_SITE_ENGINEER": "Senior Site Engineer",
  "ROLE_DIGITAL_MARKETING_TL": "Digital Marketing TL",
  "ROLE_DIGITAL_MARKETING_EXECUTIVE": "Digital Marketing Executive",
  "ROLE_SALES_EXECUTIVE": "Sales Executive",
  "ROLE_MARKETING_MANAGER": "Marketing Manager",
  "ROLE_HR_MANAGER": "HR Manager",
  "ROLE_QA_QC_ENGINEER": "QA/QC Engineer",
  "ROLE_STORE_MANAGER": "Store Manager",
  "ROLE_CUSTOMER": "Client Portal",
  "ROLE_VENDOR": "Vendor Portal",
  "ROLE_ORG_ADMIN": "Admin"
};

const LABEL_TO_ROLE_KEY: Record<string, string> = {
  "chairman": "ROLE_CHAIRMAN",
  "managing director": "ROLE_MD",
  "project director": "ROLE_PROJECT_DIRECTOR",
  "business development director": "ROLE_BUSINESS_DIRECTOR",
  "finance director": "ROLE_FINANCE_DIRECTOR",
  "construction manager": "ROLE_CONSTRUCTION_MANAGER",
  "project manager": "ROLE_PROJECT_MANAGER",
  "quantity surveyor": "ROLE_QUANTITY_SURVEYOR",
  "procurement manager": "ROLE_PROCUREMENT_MANAGER",
  "finance & accounts": "ROLE_FINANCE_ACCOUNTS",
  "site management": "ROLE_SITE_MANAGEMENT",
  "workforce manager": "ROLE_WORKFORCE_MANAGER",
  "workforce & labour": "ROLE_WORKFORCE_MANAGER",
  "subcontractor": "ROLE_SUBCONTRACTOR",
  "senior site engineer": "ROLE_SENIOR_SITE_ENGINEER",
  "digital marketing tl": "ROLE_DIGITAL_MARKETING_TL",
  "digital marketing executive": "ROLE_DIGITAL_MARKETING_EXECUTIVE",
  "sales executive": "ROLE_SALES_EXECUTIVE",
  "marketing manager": "ROLE_MARKETING_MANAGER",
  "hr manager": "ROLE_HR_MANAGER",
  "qa/qc engineer": "ROLE_QA_QC_ENGINEER",
  "store manager": "ROLE_STORE_MANAGER",
  "client portal": "ROLE_CUSTOMER",
  "customer / client portal": "ROLE_CUSTOMER",
  "vendor portal": "ROLE_VENDOR",
  "vendor / material supplier": "ROLE_VENDOR",
  "admin": "ROLE_ORG_ADMIN",
};

export default function Signup() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("ROLE_CHAIRMAN");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [organizationId, setOrganizationId] = useState<number | null>(null);
  const [tier, setTier] = useState<string>("Enterprise");
  const [orgName, setOrgName] = useState<string>("");
  const [activeRoleEnums, setActiveRoleEnums] = useState<Set<string> | null>(null);

  useEffect(() => {
    loadActiveOrgContext().then((ctx) => {
      if (ctx.orgId) setOrganizationId(ctx.orgId);
      if (ctx.orgName) setOrgName(ctx.orgName);
      if (ctx.subscriptionTier) setTier(ctx.subscriptionTier);
      setActiveRoleEnums(ctx.activeRoleEnums);
    });
  }, []);

  function getFilteredRoles(): Record<string, string> {
    if (activeRoleEnums) {
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(ROLES_MAP)) {
        if (activeRoleEnums.has(k)) out[k] = v;
      }
      return out;
    }
    return ROLES_MAP;
  }

  const availableRoles = getFilteredRoles();
  const availableRoleKeys = Object.keys(availableRoles);

  useEffect(() => {
    if (availableRoleKeys.length > 0 && !availableRoles[role]) {
      setRole(availableRoleKeys[0]);
    }
  }, [activeRoleEnums]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      // Map role name directly to REST endpoint path structure
      let roleSegment = role.replace("ROLE_", "").toLowerCase().replace(/_/g, "-");
      if (roleSegment === "md") {
        roleSegment = "md";
      } else if (roleSegment === "admin-user" || roleSegment === "admin") {
        roleSegment = "admin";
      }

      const endpoint = roleSegment === "org-admin"
        ? "http://localhost:8081/api/org-admin/register"
        : `http://localhost:8081/api/${roleSegment}/signup`;
      const payload = { username, email, password, role, organizationId };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Signup failed. Please try again.");
      }

      setSuccess(true);
      setTimeout(() => {
        if (role === "ROLE_CHAIRMAN") {
          router.push("/login/chairman");
        } else if (role.endsWith("DIRECTOR") || role === "ROLE_MD") {
          router.push("/login/director");
        } else if (role === "ROLE_ADMIN") {
          router.push("/login/super-admin");
        } else {
          router.push("/login/manager");
        }
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Unable to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#0A1120] text-slate-100">
      {/* BRANDING LEFT BAR */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-slate-950 via-blue-950/80 to-slate-900 text-white p-12 border-r border-slate-800">
        <div className="flex items-center gap-3">
          <OrganizationLogo orgId={organizationId} sizeClass="h-10 w-10" roundedClass="rounded-xl" />
          <div>
            <div className="font-bold text-white tracking-wide">
              <OrganizationName orgId={organizationId} fallback={orgName || "Zenelait ERP"} />
            </div>
            <div className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase font-mono">
              {tier} Tier
            </div>
          </div>
        </div>

        <div>
          <Users className="h-8 w-8 text-blue-500 mb-4" />
          <h2 className="text-2xl font-bold mb-3 tracking-wide">Unified Registration</h2>
          <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
            Create an account to join {orgName || "Zenelait ERP"}. Setup your credentials for active organizational roles.
          </p>
        </div>
        <p className="text-xs text-slate-500">© 2026 Zenelait ERP Platform</p>
      </div>

      {/* SIGNUP FORM RIGHT BAR */}
      <div className="flex items-center justify-center p-8 bg-[#0A1120]">
        <div className="w-full max-w-md bg-[#0F182A] border border-slate-800 rounded-2xl p-8 shadow-xl shadow-black/30">
          <h1 className="text-xl font-bold mb-1 tracking-wide text-white">Create Account</h1>
          <p className="text-xs text-slate-400 mb-6">
            Signing up for: <span className="text-yellow-400 font-semibold">{orgName || "Zenelait InfoTech"}</span> ({tier} Tier)
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Organizational Role</label>
              <select 
                className="w-full bg-[#111C30] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none cursor-pointer focus:ring-1 focus:ring-blue-500"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={availableRoleKeys.length === 0}
              >
                {availableRoleKeys.length === 0 ? (
                  <option value="">No active roles enabled for this organization</option>
                ) : (
                  Object.entries(availableRoles).map(([key, val]) => (
                    <option key={key} value={key}>{val}</option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Username</label>
              <input 
                type="text"
                placeholder="e.g. JohnDoe"
                className="w-full bg-[#111C30] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-blue-500" 
                value={username} 
                onChange={(e)=>setUsername(e.target.value)} 
                required 
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Email Address</label>
              <input 
                type="email"
                placeholder="john.doe@buildcon.com"
                className="w-full bg-[#111C30] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-blue-500" 
                value={email} 
                onChange={(e)=>setEmail(e.target.value)} 
                required 
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Password</label>
              <input 
                type="password" 
                placeholder="Minimum 6 characters"
                className="w-full bg-[#111C30] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-blue-500" 
                value={password} 
                onChange={(e)=>setPassword(e.target.value)} 
                required 
              />
            </div>

            {error && (
              <div className="text-xs text-red-400 flex items-center gap-1.5 bg-red-950/20 border border-red-900/40 p-2.5 rounded-lg">
                <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="text-xs text-emerald-400 flex items-center gap-1.5 bg-emerald-950/20 border border-emerald-900/40 p-2.5 rounded-lg">
                <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>User registered successfully! Redirecting to login...</span>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-650 text-white font-bold py-2.5 rounded-xl text-xs hover:brightness-110 transition shadow-md shadow-blue-500/10 disabled:opacity-50"
            >
              {loading ? "Registering Account..." : "Register Account"}
            </button>

            <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
              Already have an account?{" "}
              <Link className="text-blue-500 hover:underline" href="/login/director">
                Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
