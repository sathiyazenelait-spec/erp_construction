"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";
import ZenelaitHoverLogo from "@/components/ZenelaitHoverLogo";
import { login, homeForRole, getLastAuthError } from "@/lib/auth";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function SuperAdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const s = await login(email, password, ["super-admin", "admin"]);
    if (!s) { setErr(getLastAuthError() || "Invalid super admin credentials or role mismatch."); return; }
    router.push(homeForRole(s.role));
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <div id="login-brand-panel" className="login-brand-panel hidden lg:flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white p-12">
        <div className="group/brand flex items-center gap-3">
          <ZenelaitHoverLogo
            sizeClass="h-10 w-10"
            hoverSizeClass="group-hover/brand:w-[200px] group-hover/brand:h-[50px] hover:w-[200px] hover:h-[50px]"
            className="border border-white/10 shadow-md"
            alt="Zenelait InfoTech logo"
          />
          <div className="group-hover/brand:hidden"><div className="font-bold">Zenelait <span className="text-orange-500">ERP</span></div><div className="text-xs text-slate-300">Platform Admin</div></div>
        </div>
        <div>
          <ShieldCheck className="h-12 w-12 text-emerald-400 mb-4" />
          <h2 className="text-3xl font-bold mb-3">Super Admin Control</h2>
          <p className="text-slate-300 max-w-md">Full System Access — manage global configurations, organization accounts, active tiers, system health, and global AI models.</p>
        </div>
        <p className="text-xs text-slate-400">© 2026 Zenelait ERP Suite</p>
      </div>

      <div className="flex items-center justify-center p-8">
        <form onSubmit={submit} className="w-full max-w-sm">
          <div className="mb-3 flex justify-end">
            <LanguageSwitcher variant="compact" tone="light" />
          </div>
          <h1 className="text-2xl font-bold mb-1">Super Admin Login</h1>
          <p className="text-sm text-slate-500 mb-6">Enter platform owner credentials.</p>

          <label className="text-xs font-medium text-slate-600">Email</label>
          <input className="input mt-1 mb-4" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label className="text-xs font-medium text-slate-600">Password</label>
          <div className="relative mt-1 mb-4">
            <input
              type={showPassword ? "text" : "password"}
              className="input pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {err && <div className="text-sm text-red-600 mb-3">{err}</div>}
          <button className="btn-primary w-full bg-emerald-600 hover:bg-emerald-700 hover:border-emerald-600">Sign in as Admin</button>


        </form>
      </div>
    </main>
  );
}
