"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Wrench, Building2, Megaphone, Users, User, ShieldAlert, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { login, homeForRole, Role, getLastAuthError } from "@/lib/auth";
import ForgotPasswordModal from "@/components/ForgotPasswordModal";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import OrganizationLogo, { OrganizationName } from "@/components/OrganizationLogo";
import { loadActiveOrgContext } from "@/lib/orgRolesHelper";

interface RoleOption {
  value: Role;
  label: string;
  group: "Post-Sales Operations" | "Sales & Marketing" | "Corporate & HR Support" | "Client & Vendor Portals";
}

const ALL_ROLE_OPTIONS: RoleOption[] = [
  { value: "project-manager", label: "Project Manager", group: "Post-Sales Operations" },
  { value: "senior-site-engineer", label: "Senior Site Engineer", group: "Post-Sales Operations" },
  { value: "site-management", label: "Site Management", group: "Post-Sales Operations" },
  { value: "construction-manager", label: "Construction Manager", group: "Post-Sales Operations" },
  { value: "subcontractor", label: "Subcontractor", group: "Post-Sales Operations" },
  { value: "workforce-manager", label: "Workforce & Labour", group: "Post-Sales Operations" },
  { value: "quantity-surveyor", label: "Quantity Surveyor", group: "Post-Sales Operations" },
  { value: "procurement-manager", label: "Procurement Manager", group: "Post-Sales Operations" },
  { value: "store-manager", label: "Store Manager", group: "Post-Sales Operations" },
  { value: "qa-qc-engineer", label: "QA/QC Engineer", group: "Post-Sales Operations" },
  { value: "finance-accounts", label: "Finance & Accounts", group: "Post-Sales Operations" },
  { value: "digital-marketing-tl", label: "Digital Marketing TL", group: "Sales & Marketing" },
  { value: "digital-marketing-executive", label: "Digital Marketing Executive", group: "Sales & Marketing" },
  { value: "sales-executive", label: "Sales Executive", group: "Sales & Marketing" },
  { value: "marketing-manager", label: "Marketing Manager", group: "Sales & Marketing" },
  { value: "hr-manager", label: "HR Manager", group: "Corporate & HR Support" },
  { value: "org-admin", label: "Admin", group: "Corporate & HR Support" },
  { value: "client-portal", label: "Client Portal", group: "Client & Vendor Portals" },
  { value: "vendor-portal", label: "Vendor Portal", group: "Client & Vendor Portals" }
];

export default function CentralizedManagerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>("project-manager");
  const [tier, setTier] = useState<string>("Enterprise");
  const [orgName, setOrgName] = useState<string>("");
  const [orgId, setOrgId] = useState<number | null>(null);
  const [activeSlugs, setActiveSlugs] = useState<Set<string> | null>(null);
  const [err, setErr] = useState("");
  const [showForgotModal, setShowForgotModal] = useState(false);

  useEffect(() => {
    loadActiveOrgContext().then((ctx) => {
      if (ctx.orgId) setOrgId(ctx.orgId);
      if (ctx.orgName) setOrgName(ctx.orgName);
      if (ctx.subscriptionTier) setTier(ctx.subscriptionTier);
      setActiveSlugs(ctx.activePortalSlugs);

      const allowed = ALL_ROLE_OPTIONS.filter((o) => ctx.activePortalSlugs.has(o.value));
      if (allowed.length > 0) {
        setSelectedRole(allowed[0].value);
      }
    });
  }, []);

  function getFilteredOptions(currentTier: string) {
    if (activeSlugs) {
      return ALL_ROLE_OPTIONS.filter((o) => activeSlugs.has(o.value));
    }
    const t = (currentTier || "Enterprise").toLowerCase();
    if (t === "growth") {
      return ALL_ROLE_OPTIONS.filter(o =>
        ["org-admin", "project-manager", "senior-site-engineer", "site-management", "construction-manager", "subcontractor", "workforce-manager"].includes(o.value)
      );
    }
    if (t === "premium") {
      return ALL_ROLE_OPTIONS.filter(o =>
        ["org-admin", "project-manager", "construction-manager", "quantity-surveyor", "procurement-manager", "store-manager", "qa-qc-engineer", "finance-accounts", "hr-manager", "sales-executive", "site-management", "subcontractor"].includes(o.value)
      );
    }
    return ALL_ROLE_OPTIONS;
  }
  function getFilteredSwitch(currentTier: string) {
    const d = (currentTier || "Enterprise").toLowerCase();
    if (d === "enterprise") {
      return (
        <>
          <span className="text-slate-400">Board Member? </span>
          <Link className="text-yellow-500 hover:underline" href="/login/director">Use directors portal</Link>
        </>
      );
    }
    return null;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const allowedRoles = filteredOptions.flatMap((o): Role[] => {
      if (o.value === "client-portal") return ["client-portal", "customer"];
      if (o.value === "vendor-portal") return ["vendor-portal", "vendor"];
      return [o.value];
    });
    const s = await login(email, password, allowedRoles);
    if (!s) { setErr(getLastAuthError() || "Invalid staff credentials or role mismatch."); return; }
    router.push(homeForRole(s.role));
  }

  const filteredOptions = getFilteredOptions(tier);
  const groups = Array.from(new Set(filteredOptions.map(o => o.group)));

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#0A1120] text-slate-100">
      {/* BRANDING LEFT BAR */}
      <div id="login-brand-panel" className="login-brand-panel hidden lg:flex flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/40 text-white p-12 border-r border-slate-800">
        <div className="flex items-center gap-3">
          <OrganizationLogo orgId={orgId} sizeClass="h-10 w-10" roundedClass="rounded-xl" iconClass="text-slate-950 h-5 w-5 font-bold" />
          <div>
            <div className="font-bold text-white tracking-wide">
              <OrganizationName orgId={orgId} fallback={orgName || "Zenelait ERP"} />
            </div>
            <div className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase font-mono">
              {tier} Tier
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-4">
            <Wrench className="h-8 w-8 text-amber-500" />
            <Megaphone className="h-8 w-8 text-purple-500" />
            <Users className="h-8 w-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold mb-3 tracking-wide">Teams & Staff Portal</h2>
          <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
            Centralized portal access for Construction, Marketing, HR managers, and site operations teams. Access timelines, analytics, and quality parameters.
          </p>

          <div className="mt-8 space-y-1 bg-[#111C30]/50 border border-slate-800 rounded-xl p-4 max-h-48 overflow-y-auto pr-2">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-2 font-bold">Standard Credentials</div>
            <ul className="space-y-1.5 text-[11px] text-slate-400 font-mono">
              <li>• pm@buildcon.com / pm123 (Project Manager)</li>
              <li>• sub@buildcon.com / sub123 (Subcontractor)</li>
              <li>• senior-eng@buildcon.com / eng123 (Senior Site Engineer)</li>
              <li>• site@buildcon.com / site123 (Site Management)</li>
              <li>• workforce@buildcon.com / workforce123 (Workforce & Labour)</li>
              <li>• cm@buildcon.com / cm123 (Construction Manager)</li>
              <li>• orgadmin@buildcon.com / password123 (Admin)</li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-slate-500">© 2026 Zenelait ERP Platform</p>
      </div>

      {/* LOGIN VIEW RIGHT BAR */}
      <div className="flex items-center justify-center p-8 bg-[#0A1120]">
        <div className="w-full max-w-sm bg-[#0F182A] border border-slate-800 rounded-2xl p-8 shadow-xl shadow-black/30">
          <div className="mb-4 flex items-center justify-between gap-2">
            <Link href="/" className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <LanguageSwitcher variant="compact" />
          </div>
          <h1 className="text-xl font-bold mb-1 tracking-wide text-white">Teams & Staff Sign in</h1>
          <p className="text-xs text-slate-400 mb-6">
            Logging in to: <span className="text-yellow-400 font-semibold">{orgName || "Zenelait InfoTech"}</span> ({tier} Tier)
          </p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Role Group</label>
              <select
                className="w-full bg-[#111C30] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none cursor-pointer focus:ring-1 focus:ring-yellow-500"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as Role)}
              >
                {groups.map(groupName => (
                  <optgroup key={groupName} label={groupName}>
                    {filteredOptions.filter(o => o.group === groupName).map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Email Username</label>
              <input
                type="email"
                className="w-full bg-[#111C30] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-yellow-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-[#111C30] border border-slate-800 rounded-xl pl-3 pr-10 py-2.5 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-yellow-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {err && (
              <div className="text-xs text-red-400 flex items-center gap-1.5 bg-red-950/20 border border-red-900/40 p-2.5 rounded-lg">
                <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
                <span>{err}</span>
              </div>
            )}

            <button type="submit" className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 text-slate-950 font-bold py-2.5 rounded-xl text-xs hover:brightness-110 transition shadow-md shadow-yellow-500/10">
              Sign in as Staff
            </button>

            <div className="mt-2 text-center">
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-xs text-blue-500 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {getFilteredSwitch(tier) && (
              <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-450">
                {getFilteredSwitch(tier)}
              </div>
            )}
          </form>
          
          <ForgotPasswordModal isOpen={showForgotModal} onClose={() => setShowForgotModal(false)} />
        </div>
      </div>
    </main>
  );
}
